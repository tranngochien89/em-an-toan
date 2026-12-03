import {test,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
const viewports=[[320,640],[390,844],[412,915],[430,932],[768,1024]] as const;
const screens=Array.from({length:15},(_,i)=>`S${String(i+1).padStart(2,'0')}`);
test('UX03 portrait layout contracts at five viewports (75 screen/viewport cases)',async({page})=>{
 test.setTimeout(300_000);const report=[] as object[];
 for(const viewport of viewports){await page.setViewportSize({width:viewport[0],height:viewport[1]});await page.goto('./ux03/showcase/');
  for(const id of screens){await page.locator('.u3-contract-nav button').filter({hasText:id}).click();await expect(page.locator(`[data-ux03-screen="${id}"]`)).toBeVisible();
   const result=await page.evaluate(()=>{const targets=[...document.querySelectorAll<HTMLElement>('.u3-content button,.u3-content a[href],.u3-content summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0}).map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)] as [number,number]});return {overflow:document.documentElement.scrollWidth>innerWidth+1,bodyWidth:document.documentElement.scrollWidth,viewport:innerWidth,screen:document.querySelector('[data-ux03-screen]')?.getAttribute('data-ux03-screen'),missingImages:[...document.querySelectorAll<HTMLImageElement>('.u3-content img')].filter(i=>i.complete&&i.naturalWidth===0).length,smallTargets:targets.filter(([w,h])=>w<44||h<44),targets}});
   report.push({viewport:[...viewport],id,...result});expect(result.overflow,`${id} overflows at ${viewport}`).toBe(false);expect(result.screen).toBe(id);expect(result.missingImages).toBe(0);expect(result.smallTargets,`${id} has a target below 44px at ${viewport}`).toEqual([]);
  }
 }
 expect(report).toHaveLength(75);const out=path.resolve('docs/UX03/design-review/HF01.04/portrait-layout-test-report.json');await mkdir(path.dirname(out),{recursive:true});await writeFile(out,JSON.stringify({status:'PASS',viewportCount:viewports.length,screenCount:screens.length,caseCount:report.length,checks:report},null,2)+'\n');
});
test('UX03 dialogue has working replay, skip, continue and focusable controls',async({page})=>{
 test.setTimeout(120_000);
 await page.setViewportSize({width:390,height:844});await page.goto('./ux03/');await page.getByRole('button',{name:/Bắt đầu hành trình/}).click();await page.locator('.u3-character-card').first().click();await page.getByRole('button',{name:'Tiếp tục'}).click();await page.locator('.u3-grade-select .u3-character-card').nth(1).click();await page.getByRole('button',{name:'Mở bản đồ'}).click();await page.locator('.u3-sign').first().click();await page.getByRole('button',{name:'Mở câu chuyện'}).click();
 await page.getByRole('button',{name:'Tiếp câu chuyện'}).click();await expect(page.getByText('Trang 2/2')).toBeVisible();await page.getByRole('button',{name:'Đọc lại từ đầu'}).click();await expect(page.getByText('Trang 1/2')).toBeVisible();await page.getByRole('button',{name:'Bỏ qua câu chuyện'}).click();await expect(page.locator('[data-ux03-screen="S10"]')).toBeVisible();
});
test('development-only component gallery renders 44 unique exports and works by keyboard',async({page})=>{
 test.skip(process.env.EAT_TEST_EXPORT==='1','component gallery intentionally exists only in development');
 await page.setViewportSize({width:1280,height:900});await page.goto('./ux03/showcase/');const toggle=page.getByRole('button',{name:'Mở thư viện component review'});await expect(toggle).toHaveAttribute('aria-expanded','false');await toggle.focus();await page.keyboard.press('Enter');await expect(toggle).toHaveAttribute('aria-expanded','true');const cards=page.locator('.ux03-component-grid > article');await expect(cards).toHaveCount(44);await expect(page.locator('[data-component="ActionButton"]')).toBeVisible();const choice=page.locator('[data-component="ChoiceTile"] button');await choice.click();await expect(choice).toHaveAttribute('aria-pressed','false');await choice.click();await expect(choice).toHaveAttribute('aria-pressed','true');await page.locator('.ux03-component-gallery').scrollIntoViewIfNeeded();await page.screenshot({path:'docs/UX03/design-review/HF01.09/component-gallery.png'});
});
test('portrait narrow zoom and short-height content remain scroll reachable',async({page})=>{
 await page.setViewportSize({width:195,height:422});await page.goto('./ux03/showcase/');await page.locator('.u3-contract-nav button').filter({hasText:'S03'}).click();const narrow=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,clientHeight:document.documentElement.clientHeight,overflowing:[...document.querySelectorAll<HTMLElement>('body *')].map(e=>({tag:e.tagName,className:String(e.className),right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width)})).filter(e=>e.right>innerWidth+1).slice(0,10)}));expect(narrow.scrollWidth,JSON.stringify(narrow.overflowing)).toBeLessThanOrEqual(narrow.width);expect(narrow.scrollHeight).toBeGreaterThan(narrow.clientHeight);
 await page.locator('.u3-footer').scrollIntoViewIfNeeded();await expect(page.locator('.u3-footer')).toBeInViewport();await page.setViewportSize({width:390,height:480});await page.locator('.u3-contract-nav button').filter({hasText:'S15'}).click();await page.locator('.u3-footer').scrollIntoViewIfNeeded();await expect(page.locator('.u3-footer')).toBeInViewport();
});
