import {test,expect} from '@playwright/test';

test('responsive shell and safe catalog across all regions',async({page})=>{
 const errors:string[]=[];const failed:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('response',response=>{if(response.status()>=400&&response.url().startsWith('http://127.0.0.1:'))failed.push(response.status()+' '+response.url())});
 await page.goto('./');
 const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth);
 await expect(page.getByRole('heading',{name:/Chơi để học/})).toBeVisible();
 expect(await fits()).toBe(true);
 await page.getByRole('button',{name:/Bắt đầu phiêu lưu/}).click();
 await page.getByRole('button',{name:/Lớp 6–9/}).click();
 await page.getByRole('button',{name:/Khám phá bản đồ/}).click();
 for(const name of ['Sông nước an toàn','Biệt đội thoát hiểm','Lá chắn bản thân','Thành phố an toàn']){
  expect(await fits()).toBe(true);
  await page.getByRole('button',{name:new RegExp(name)}).click();
  await expect(page.getByText('Chưa có bài đã qua cổng phát hành',{exact:false})).toBeVisible();
  await page.getByRole('button',{name:'← Bản đồ',exact:true}).click();
 }
 expect(errors).toEqual([]);expect(failed).toEqual([]);
});

test('all six geometry lab mechanisms and keyboard alternative',async({page})=>{
 await page.goto('./');await page.getByRole('button',{name:'Góc người lớn'}).click();
 const lab=page.locator('section.panel').filter({has:page.getByRole('heading',{name:'Phòng thử nghiệm 6 cơ chế game'})});
 const status=lab.getByRole('status',{name:'Phản hồi game mẫu'});
 const tab=(name:string)=>lab.getByRole('button',{name:new RegExp('^'+name+' ·')}).click();
 const success=async()=>{await expect(status).toContainText('Đã hoàn thành mẫu kỹ thuật!')};
 await lab.getByRole('button',{name:/Hình tam giác/}).click();await lab.getByRole('button',{name:/Hình vuông/}).click();await success();
 await tab('G02');await lab.getByRole('button',{name:/Hình vuông/}).click();await lab.getByRole('button',{name:/Hình tam giác/}).click();await lab.getByRole('button',{name:'Kiểm tra'}).click();await success();
 await tab('G03');await lab.getByRole('combobox',{name:'Ghép ●'}).selectOption('circle');await lab.getByRole('combobox',{name:'Ghép ■'}).selectOption('square');await lab.getByRole('button',{name:'Kiểm tra'}).click();await success();
 await tab('G04');await lab.getByRole('button',{name:'Đưa 1 lên'}).click();await lab.getByRole('button',{name:'Đưa 2 lên'}).click();await lab.getByRole('button',{name:'Kiểm tra'}).click();await success();
 await tab('G05');await lab.getByRole('button',{name:'Tuyến B'}).click();await expect(status).toContainText('Chưa khớp');await lab.getByRole('button',{name:'Tuyến A'}).click();await success();
 await tab('G06');await lab.getByRole('button',{name:'Lật thẻ'}).click();await expect(lab.getByText('▲ Hình tam giác.',{exact:true})).toBeVisible();await lab.getByRole('button',{name:'Ẩn đáp án'}).click();await expect(lab.getByText('▲ Hình tam giác.',{exact:true})).toBeHidden();
 const fallback=page.getByRole('button',{name:'Chọn hình tròn bằng bàn phím / nút'});await fallback.focus();await page.keyboard.press('Enter');await expect(page.getByText('Chưa mở · 1 lượt thử')).toBeVisible();
 await expect(page.getByText('Tiến độ: 0 revision.',{exact:false})).toBeVisible();
});
