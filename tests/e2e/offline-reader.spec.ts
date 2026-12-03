import {test,expect} from '@playwright/test';
test('explicit offline pack opt-in, isolated shell reload and deletion',async({page,context})=>{
 test.skip(process.env.EAT_TEST_EXPORT!=='1','Requires exact static export');
 await page.goto('./offline/index.html');await expect(page.getByRole('heading',{name:'Gói học ngoại tuyến'})).toBeVisible();
 await expect(page.getByRole('status')).toContainText('Chưa tải gói.');
 await page.getByRole('button',{name:'Tải gói học ngoại tuyến'}).click();
 await expect(page.getByRole('status')).toContainText('Đã chuẩn bị trang ngoại tuyến.',{timeout:20000});
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller)),{timeout:15000}).toBe(true);
 await expect(page.locator('#summary')).toContainText('Gói hợp lệ: 0 bài.');
 const keys=await page.evaluate(async()=>{const names=(await caches.keys()).filter(n=>n.startsWith('eat-offline-shell-'));return (await Promise.all(names.map(async n=>(await (await caches.open(n)).keys()).map(r=>r.url)))).flat()});
 expect(keys.length).toBe(5);expect(keys.every(u=>new URL(u).pathname.includes('/offline/'))).toBe(true);expect(keys.some(u=>/catalog\.json|manifest\.json/.test(u))).toBe(false);
 await context.setOffline(true);
 try{await page.reload();await expect(page.getByRole('status')).toContainText('Đang dùng ngoại tuyến',{timeout:10000});await expect(page.locator('#summary')).toContainText('Gói hợp lệ: 0 bài.');
 await page.getByRole('button',{name:'Xóa gói và cache ngoại tuyến'}).click();await expect(page.getByRole('status')).toContainText('Đã xóa gói và cache riêng');
 expect(await page.evaluate(()=>localStorage.getItem('eat-offline-pack-v1'))).toBeNull();
 }finally{await context.setOffline(false)}
});
