import {test,expect} from '@playwright/test';
test('adult-only geometry canvas lifecycle and keyboard fallback',async({page})=>{
 await page.goto('./');await page.getByRole('button',{name:'Góc người lớn'}).click();
 await page.getByRole('button',{name:'Mở Phaser lab'}).click();
 await expect(page.locator('.canvas-lab canvas')).toBeVisible({timeout:20000});
 await expect(page.getByText(/Canvas đã tạo/)).toBeVisible();
 const button=page.getByRole('button',{name:'Chọn hình tròn bằng bàn phím / nút'});await button.focus();await page.keyboard.press('Enter');
 await expect(page.getByText(/1 lượt thử/)).toBeVisible();
 await page.getByRole('button',{name:'Đóng Phaser lab'}).click();await expect(page.locator('.canvas-lab canvas')).toHaveCount(0);
 await page.getByRole('button',{name:'Mở Phaser lab'}).click();await expect(page.locator('.canvas-lab canvas')).toHaveCount(1,{timeout:20000});
 await expect(page.getByText('Tiến độ: 0 revision.',{exact:false})).toBeVisible();
});
test('Pages opt-in service worker isolates static assets, no external data transfer',async({page,context})=>{
 test.skip(process.env.EAT_TEST_EXPORT!=='1','Requires exact static export');
 const external:string[]=[],writes:string[]=[];
 page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:3002/')&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url());if(!['GET','HEAD'].includes(r.method()))writes.push(r.method()+' '+r.url())});
 await page.goto('./');await page.getByRole('button',{name:'Góc người lớn'}).click();
 expect(await page.evaluate(async()=>Boolean(await navigator.serviceWorker.getRegistration()))).toBe(false);
 await page.getByRole('button',{name:'Thử bật hỗ trợ offline'}).click();
 await expect(page.getByText(/Đã đăng ký service worker/)).toBeVisible({timeout:15000});
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller)),{timeout:15000}).toBe(true);
 expect(await page.evaluate(async()=>(await navigator.serviceWorker.ready).scope)).toBe(new URL('./',page.url()).href);
 await page.reload();await expect(page.getByRole('heading',{name:/Chơi để học/})).toBeVisible();
 const cacheKeys=()=>page.evaluate(async()=>{const names=(await caches.keys()).filter(n=>n.startsWith('eat-r03-static-'));return (await Promise.all(names.map(async n=>(await (await caches.open(n)).keys()).map(r=>r.url)))).flat()});
 await expect.poll(async()=>(await cacheKeys()).length,{timeout:10000}).toBeGreaterThan(0);
 const keys=await cacheKeys();for(const url of keys){expect(new URL(url).pathname).toContain('/_next/static/');expect(url).not.toMatch(/\.js(\?|$)|\.html(\?|$)|catalog/i)}
 await context.setOffline(true);
 try{expect(await page.evaluate(async()=>{try{await fetch(location.href,{cache:'no-store'});return true}catch{return false}})).toBe(false)}finally{await context.setOffline(false)}
 expect(external).toEqual([]);expect(writes).toEqual([]);
});
