import { test, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const viewports = [[1280,720],[1366,768],[1440,810],[1440,900],[1920,1080],[1024,768],[844,390],[320,640],[390,844]] as const;
const screenIds = Array.from({length:15},(_,i)=>`S${String(i+1).padStart(2,'0')}`);

test('UX03 contracts render at required landscape viewports with real controls', async ({ page }) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  const output = path.resolve('.eat-review/ux03-layout');
  await mkdir(path.join(output,'screenshots'),{recursive:true});
  const report: {viewport:[number,number];screen:string;overflow:boolean;minTarget:[number,number]|null;smallTargets:number;badHitTests:number;brokenImages:number}[] = [];
  for (const viewport of viewports) {
    await page.setViewportSize({width:viewport[0],height:viewport[1]});
    await page.goto('./ux03/showcase/');
    await expect(page.getByRole('heading',{name:/UX03 · Game design showcase/})).toBeVisible();
    for (const id of screenIds) {
      await page.locator('.u3-contract-nav button').filter({hasText:id}).first().click();
      await expect(page.locator('.u3-contract-nav button[aria-pressed="true"]')).toContainText(id);
      await page.locator('img').evaluateAll(images=>images.forEach(image=>{image.loading='eager'}));
      await page.waitForFunction(()=>[...document.images].every(image=>image.complete&&image.naturalWidth>0),null,{timeout:10000});
      const metrics = await page.evaluate(() => {
        const elements = [...document.querySelectorAll<HTMLElement>('button,a[href],[role="button"],summary')].filter(e => {
          const r=e.getBoundingClientRect(),s=getComputedStyle(e);
          return !e.classList.contains('u3-skip')&&r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none';
        });
        const sizes=elements.map(e=>{const r=e.getBoundingClientRect();return [r.width,r.height] as [number,number]});
        let badHitTests=0; const badHitDetails:string[]=[];
        const hitElements=elements.filter(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight});
        for (const e of hitElements) {
          const r=e.getBoundingClientRect(),dx=Math.min(8,r.width/4),dy=Math.min(8,r.height/4);
          for (const [x,y] of [[r.left+r.width/2,r.top+r.height/2],[r.left+dx,r.top+dy],[r.right-dx,r.bottom-dy]]) {
            const hit=document.elementFromPoint(x,y);
            if (!(hit===e||e.contains(hit))&&!hit?.closest('nextjs-portal')) { badHitTests++; if(badHitDetails.length<12)badHitDetails.push(`${e.tagName}.${e.className}:${x.toFixed(0)},${y.toFixed(0)} -> ${hit?.tagName}.${(hit as HTMLElement|null)?.className}`); }
          }
        }
        return {overflow:document.documentElement.scrollWidth>innerWidth+1,minTarget:sizes.length?[Math.min(...sizes.map(x=>x[0])),Math.min(...sizes.map(x=>x[1]))] as [number,number]:null,smallTargets:sizes.filter(x=>x[0]<44||x[1]<44).length,smallDetails:elements.filter(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44}).map(e=>`${e.tagName}.${e.className}:${e.getBoundingClientRect().width.toFixed(0)}x${e.getBoundingClientRect().height.toFixed(0)}`),badHitTests,badHitDetails,brokenImages:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).length};
      });
      report.push({viewport:[...viewport],screen:id,...metrics});
      if (viewport[0]===1440&&viewport[1]===810) await page.screenshot({path:path.join(output,'screenshots',`${id}.png`),fullPage:true});
    }
  }
  expect(errors,`page errors: ${errors.join('; ')}`).toEqual([]);
  expect(report.filter(x=>x.overflow), 'document horizontal overflow cases').toEqual([]);
  expect(report.filter(x=>x.smallTargets), 'controls below 44 CSS px').toEqual([]);
  expect(report.filter(x=>x.badHitTests), 'blocked target hit tests').toEqual([]);
  expect(report.filter(x=>x.brokenImages), 'broken images').toEqual([]);
  await writeFile(path.join(output,'geometry-report.json'),JSON.stringify({status:'PASS',schemaVersion:1,viewports,screenCount:screenIds.length,checks:report,pageErrors:errors},null,2)+'\n');
  expect(report).toHaveLength(viewports.length*screenIds.length);
});

test('UX03 region, game, route, journal and adult states use canonical runtime actions', async ({page}) => {
  test.setTimeout(240_000);
  const covered:string[]=[];
  async function openScene(place:string){
    await page.goto('./ux03/');
    await page.getByRole('button',{name:/Bắt đầu hành trình/}).click();
    await page.locator('.u3-character-card').first().click();
    await page.getByRole('button',{name:'Tiếp tục'}).click();
    await page.locator('.u3-grade-select .u3-character-card').nth(2).click();
    await page.getByRole('button',{name:'Mở bản đồ'}).click();
    await page.locator('.u3-sign').filter({hasText:place}).click();
    await page.getByRole('button',{name:'Mở câu chuyện'}).click();
    await page.getByRole('button',{name:'Tiếp câu chuyện'}).click();
    await page.getByRole('button',{name:'Vào khám phá'}).click();
    if((await page.evaluate(()=>innerWidth))<560){
      await expect(page.locator('.u3-hotspot:visible')).toHaveCount(0);
      await expect(page.locator('.u3-alt')).toHaveAttribute('open','');
      await expect(page.locator('.u3-alt button')).toHaveCount(4);
      covered.push(`S10:${place}:native list fallback`);
    }else{
      await expect(page.locator('.u3-hotspot')).toHaveCount(4);
      const overlap=await page.locator('.u3-hotspot').evaluateAll(nodes=>nodes.some((a,i)=>nodes.slice(i+1).some(b=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return x.left<y.right&&x.right>y.left&&x.top<y.bottom&&x.bottom>y.top})));
      expect(overlap,`overlapping scene hotspots for ${place}`).toBe(false);
      covered.push(`S10:${place}:4 hotspots, no overlaps`);
    }
  }
  for(const place of ['Làng ven sông','Ngôi nhà của em','Khu phố thân thiện','Đường đến trường']) await openScene(place);

  await page.goto('./ux03/showcase/');
  await page.locator('.u3-contract-nav button').filter({hasText:'S11'}).click();
  const games=page.locator('.mission-nav button');
  await expect(games).toHaveCount(6);
  for(let i=0;i<6;i++){await games.nth(i).click();await expect(games.nth(i)).toHaveAttribute('aria-pressed','true');}
  covered.push('S11:G01-G06 selectors');

  await openScene('Đường đến trường');
  await page.locator('.u3-hud nav button').first().click();
  await page.locator('.u3-hud nav button').first().click();
  await page.getByRole('button',{name:'Lối đi tưởng tượng'}).click();
  await page.getByRole('button',{name:'Nhà C'}).click();
  await page.getByRole('button',{name:'Cây D'}).click();
  await page.getByRole('button',{name:'Đích E'}).click();
  await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();
  await expect(page.getByText('Chưa đủ hai điểm theo thứ tự.')).toBeVisible();
  await page.getByRole('button',{name:'Lùi một điểm'}).click();
  await expect(page.locator('.u3-trail')).toContainText('Cổng A → Nhà C → Cây D');
  await page.getByRole('button',{name:'Lùi một điểm'}).click();
  await page.getByRole('button',{name:'Lùi một điểm'}).click();
  await page.getByRole('button',{name:'Vườn B'}).click();
  await page.getByRole('button',{name:'Cây D'}).click();
  await page.getByRole('button',{name:'Đích E'}).click();
  await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();
  await expect(page.getByText('Đã ghé đủ hai điểm theo thứ tự.')).toBeVisible();
  covered.push('S12:invalid-checkpoint-route, backtrack, valid-route');

  await openScene('Làng ven sông');
  if((await page.evaluate(()=>innerWidth))<560)await page.locator('.u3-alt button').first().click();
  else await page.locator('.u3-hotspot').first().click();
  await page.getByRole('button',{name:'Mở nhật ký'}).click();
  await expect(page.getByText(/1 vật đã quan sát trong phiên/)).toBeVisible();
  covered.push('S14:actual session discovery represented');

  await page.goto('./ux03/showcase/');
  await page.locator('.u3-contract-nav button').filter({hasText:'S13'}).click();
  await expect(page.getByText('Chưa ghi vào sổ').first()).toBeVisible();
  await page.locator('.u3-contract-nav button').filter({hasText:'S14'}).click();
  await expect(page.getByText('0 vật đã quan sát trong phiên hiện tại.')).toBeVisible();
  covered.push('S13-S14:empty review fixture');

  await page.locator('.u3-contract-nav button').filter({hasText:'S15'}).click();
  const resetButton=page.getByRole('button',{name:'Xóa tiến độ'});
  await resetButton.click();
  await expect(page.getByRole('dialog',{name:'Xác nhận xóa tiến độ?'})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog',{name:'Xác nhận xóa tiến độ?'})).toBeHidden();
  await expect(resetButton).toBeFocused();
  await resetButton.click();
  await page.getByRole('button',{name:'Xác nhận'}).click();
  await expect(page.locator('[data-ux03-screen="S01"]')).toBeVisible();
  await expect(page.getByRole('heading',{name:'Một thế giới ngay quanh em'})).toBeFocused();
  covered.push('S15:reset confirmation cancel and confirm');
  expect(covered).toHaveLength(11);
});
