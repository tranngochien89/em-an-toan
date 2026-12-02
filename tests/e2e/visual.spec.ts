import {test,expect} from '@playwright/test';

test('three grade visual contracts, focus and original map artwork',async({page},testInfo)=>{
 await page.goto('./');
 const capture=async(name:string)=>{if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:testInfo.outputPath('visual-'+name+'.png'),fullPage:true,animations:'disabled'})};
 const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth);
 await expect(page.locator('.mascot-art')).toBeVisible();
 expect(await fits()).toBe(true);await capture('home');
 await page.keyboard.press('Tab');
 await expect(page.getByRole('link',{name:'Bỏ qua điều hướng'})).toBeFocused();
 await page.getByRole('button',{name:/Bắt đầu phiêu lưu/}).click();
 await expect(page.getByRole('heading',{name:'Chọn nhóm lớp'})).toBeFocused();
 const cases=[['primary-early','Lớp 1–2'],['primary-late','Lớp 3–5'],['lower-secondary','Lớp 6–9']] as const;
 for(const [grade,label] of cases){
  await page.getByRole('button',{name:new RegExp(label)}).click();
  await page.getByRole('button',{name:/Khám phá bản đồ/}).click();
  await expect(page.getByRole('heading',{name:'Bản đồ phiêu lưu'})).toBeFocused();
  await expect(page.locator('.shell')).toHaveAttribute('data-grade',grade);
  await expect(page.locator('.grade-label')).toHaveText(label);
  await expect(page.locator('.world-grid .world-art')).toHaveCount(4);
  await expect(page.getByRole('button',{name:/Sông nước an toàn/})).toBeVisible();
  expect(await fits()).toBe(true);await capture(grade+'-map');
  await page.getByRole('button',{name:/Sông nước an toàn/}).click();
  await expect(page.getByRole('heading',{name:'Sông nước an toàn'})).toBeFocused();
  await expect(page.locator('.world-banner .world-art')).toBeVisible();
  await expect(page.getByText('Chưa có bài đã qua cổng phát hành',{exact:false})).toBeVisible();
  expect(await fits()).toBe(true);
  if(grade==='primary-early')await capture('world');
  await page.getByRole('button',{name:'← Bản đồ',exact:true}).click();
  await page.getByRole('button',{name:'← Đổi nhóm lớp',exact:true}).click();
 }
});
