import {test,expect} from '@playwright/test';
test('UX02 real scene exploration, journal, four regions, grade and route',async({page},info)=>{
 test.setTimeout(60000);
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 const external:string[]=[];page.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)&&!['127.0.0.1','localhost'].includes(u.hostname))external.push(r.url())});
 await page.goto('./');await page.waitForLoadState('networkidle');await page.getByRole('link',{name:'Khám phá giao diện UX02 mới →'}).click();await page.waitForLoadState('networkidle');
 const check=async(id:string)=>{await expect(page.locator('main.ux02')).toHaveAttribute('data-ux-screen',id);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);const painted=page.locator('.ux-stage[data-painted=true]');if(await painted.count())await expect.poll(()=>painted.locator('.ux-painted-art').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===800&&el.naturalHeight===540)).toBe(true);if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-ux02-'+id+'.png'),fullPage:true,animations:'disabled'})};
 await check('S01');await page.getByRole('button',{name:'Bắt đầu khám phá',exact:true}).click();await check('S03');await page.getByRole('button',{name:/Lớp 1–2/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await check('S02');
 await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await check('S04');await page.getByRole('button',{name:'Khám phá cảnh',exact:true}).click();await check('S05');await page.getByRole('button',{name:'Vào chơi',exact:true}).click();await check('S06');
 const bag=page.getByRole('button',{name:'Khám phá Cặp sách',exact:true});await bag.click();await expect(bag).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('status')).toContainText('chiếc cặp');await bag.click();await expect(page.getByText('Đã quan sát 1/4 vật', {exact:false})).toBeVisible();await page.getByRole('button',{name:'Mở nhật ký'}).click();await check('S09');await expect(page.getByText('1/4 đồ vật: Cặp sách')).toBeVisible();
 await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();await page.getByRole('button',{name:'Làng ven sông',exact:true}).click();await page.getByRole('button',{name:'Khám phá cảnh',exact:true}).click();await check('S07');await page.getByRole('button',{name:'Khám phá Ghế nghỉ',exact:true}).focus();await page.keyboard.press('Enter');await expect(page.getByRole('button',{name:'Khám phá Ghế nghỉ',exact:true})).toHaveAttribute('aria-pressed','true');await page.getByRole('button',{name:'Mở nhật ký'}).click();await expect(page.getByText('1/4 đồ vật: Ghế nghỉ')).toBeVisible();await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();
 for(const [place,object] of [['Ngôi nhà của em','Quyển sách'],['Khu phố thân thiện','Quả bóng']]){await page.getByRole('button',{name:place,exact:true}).click();await page.getByRole('button',{name:'Khám phá cảnh',exact:true}).click();await page.getByRole('button',{name:'Vào chơi',exact:true}).click();await page.getByRole('button',{name:'Khám phá '+object,exact:true}).click();await page.getByRole('button',{name:'Mở nhật ký'}).click();await expect(page.getByText('1/4 đồ vật: '+object)).toBeVisible();await page.getByRole('button',{name:'Về bản đồ',exact:true}).click()}
 await page.getByRole('button',{name:'Đổi nhóm lớp'}).click();await page.getByRole('button',{name:/Lớp 6–9/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await page.getByRole('button',{name:'Thử bản đồ tưởng tượng'}).click();await check('S08');await page.getByRole('button',{name:'Nhà C',exact:true}).click();await page.getByRole('button',{name:'Đích E',exact:true}).click();await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();await expect(page.getByRole('status')).toContainText('Chưa đủ');await page.getByRole('button',{name:'Bắt đầu lại'}).click();for(const label of ['Vườn B','Cây D','Đích E'])await page.getByRole('button',{name:label,exact:true}).click();await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();await expect(page.getByRole('status')).toContainText('đủ hai điểm');await page.getByRole('button',{name:'Mở nhật ký'}).click();await expect(page.getByText('Đã hoàn thành puzzle hai điểm.')).toBeVisible();
 await page.getByRole('button',{name:'Góc người lớn',exact:true}).click();await check('S10');await expect(page.getByText('Học liệu qua cổng kỹ thuật: 0.',{exact:false})).toBeVisible();await expect(page.getByText('Chưa kiểm tra trên thiết bị')).toBeVisible();await page.getByRole('button',{name:'Xóa tiến độ',exact:true}).click();await page.getByRole('button',{name:'Hủy',exact:true}).click();await expect(page.getByRole('group',{name:'Xác nhận xóa'})).toHaveCount(0);await page.getByRole('button',{name:'Xóa tiến độ',exact:true}).click();await page.getByRole('button',{name:'Xác nhận xóa',exact:true}).click();await check('S01');
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
test('UX02 embeds existing six adapters, completion callback reaches real journal',async({page})=>{
 await page.goto('./ux02/');await page.getByRole('button',{name:'Bắt đầu khám phá'}).click();await page.getByRole('button',{name:/Lớp 1–2/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await page.getByRole('button',{name:'Thử sáu mini-game'}).click();
 await expect(page.getByRole('group',{name:'Chọn nhiệm vụ'}).getByRole('button')).toHaveCount(6);
 await page.getByRole('button',{name:/^G02 ·/}).click();await page.getByRole('button',{name:'Cuốn sách',exact:true}).click();await page.getByRole('button',{name:'Đèn đọc sách',exact:true}).click();await page.getByRole('button',{name:'Kiểm tra lựa chọn',exact:true}).click();await expect(page.getByText('✓ Hoàn thành nhiệm vụ thử')).toBeVisible();
 await page.getByRole('button',{name:'← Trở về hành trình',exact:true}).click();await page.getByRole('button',{name:'Nhật ký',exact:true}).click();await expect(page.getByText('Trò chơi đã thử xong')).toBeVisible();
});

test('UX02 narrow, tablet and wide scene geometry with loaded art and keyboard',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Viewport matrix uses desktop Chromium browser context');
 test.setTimeout(90000);
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [320,768,1440]){
  await page.setViewportSize({width,height:width===320?760:width===768?1024:900});
  await page.goto('./ux02/');
  await page.getByRole('button',{name:'Bắt đầu khám phá',exact:true}).click();
  await page.getByRole('button',{name:/Lớp 3–5/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();
  const stage=page.locator('.ux-stage');
  const check=async(name:string,selector:string)=>{
   await expect(stage).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   const geometry=await stage.evaluate((el,selector)=>{const b=el.getBoundingClientRect();return [...el.querySelectorAll(selector)].map(x=>{const r=x.getBoundingClientRect();return {w:r.width,h:r.height,inside:r.left>=b.left-1&&r.right<=b.right+1&&r.top>=b.top-1&&r.bottom<=b.bottom+1}})},selector);
   expect(geometry.length).toBeGreaterThan(0);expect(geometry.every(g=>g.w>=44&&g.h>=44&&g.inside)).toBe(true);
   if(await stage.locator('.ux-painted-art').count())await expect.poll(()=>stage.locator('.ux-painted-art').evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===800)).toBe(true);
   if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-ux02-'+width+'-'+name+'.png'),fullPage:true,animations:'disabled'});
  };
  await check('map','.ux-sign');
  for(const [place,object,key] of [['Ngôi nhà của em','Quyển sách','home'],['Khu phố thân thiện','Quả bóng','community'],['Làng ven sông','Ghế nghỉ','park'],['Đường đến trường','Cặp sách','school']]){
   await page.getByRole('button',{name:place,exact:true}).click();await page.getByRole('button',{name:'Khám phá cảnh',exact:true}).click();if(key!=='park')await page.getByRole('button',{name:'Vào chơi',exact:true}).click();
   await check(key,'.ux-hotspot');const target=page.getByRole('button',{name:'Khám phá '+object,exact:true});await target.focus();await page.keyboard.press('Enter');await expect(target).toHaveAttribute('aria-pressed','true');
   await page.getByRole('button',{name:'Mở nhật ký',exact:true}).click();await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();
  }
 }
});
