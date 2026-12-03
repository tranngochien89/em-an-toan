import {test,expect} from '@playwright/test';
test('schema v2 fixtures use official reader path without persisting preview progress',async({page})=>{
 await page.goto('./');const adult=()=>page.getByRole('button',{name:'Góc người lớn',exact:true}).click();
 await adult();
 const check=()=>page.getByRole('button',{name:'Kiểm tra nhiệm vụ'}).click();
 const finish=async()=>{await expect(page.getByRole('status')).toContainText('Hoàn thành mẫu kỹ thuật');await page.getByRole('button',{name:'Tiếp tục →'}).click();await expect(page.getByRole('heading',{name:'Đã hoàn thành!'})).toBeVisible();await adult()};
 await page.getByRole('button',{name:'G02 · Chọn hình tròn',exact:true}).click();
 await page.getByRole('button',{name:'Vuông xanh',exact:true}).click();await check();await expect(page.getByRole('status')).toContainText('Chưa khớp');
 await page.getByRole('button',{name:/Vuông xanh/}).click();await page.getByRole('button',{name:'Tròn đỏ',exact:true}).click();await page.getByRole('button',{name:'Tròn vàng',exact:true}).click();await check();await finish();
 await page.getByRole('button',{name:'G03 · Ghép màu',exact:true}).click();await page.getByLabel('Ghép Quả táo đỏ',{exact:true}).selectOption('red');await page.getByLabel('Ghép Lá xanh',{exact:true}).selectOption('green');await check();await finish();
 await page.getByRole('button',{name:'G04 · Xếp số',exact:true}).click();await page.getByRole('button',{name:'Đưa 1 lên',exact:true}).click();await check();await finish();
 await page.getByRole('button',{name:'G05 · Bản đồ chữ',exact:true}).click();await page.getByRole('button',{name:'B',exact:true}).click();await page.getByRole('button',{name:'D',exact:true}).click();await check();await finish();
 await page.getByRole('button',{name:'G06 · Nhớ thẻ',exact:true}).click();await page.getByRole('button',{name:'Lật thẻ',exact:true}).click();await page.getByRole('button',{name:'Úp thẻ',exact:true}).click();await page.getByRole('button',{name:'Mặt trời',exact:true}).click();await check();await finish();
 await expect(page.getByText('Tiến độ: 0 revision.',{exact:false})).toBeVisible();
});
