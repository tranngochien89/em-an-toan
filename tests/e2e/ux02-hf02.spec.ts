import {test,expect} from '@playwright/test';
test('HF02 sprites, continuous map, actual journal stamps and vector fallback',async({page},info)=>{
 test.setTimeout(60000);
 const errors:string[]=[],external:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)&&!['127.0.0.1','localhost'].includes(u.hostname))external.push(r.url())});
 const screenshot=async(name:string)=>{expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-hf02-'+name+'.png'),fullPage:true,animations:'disabled'})};
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('./ux02/');
 await expect.poll(()=>page.locator('img[data-character=star]').first().evaluate((el:HTMLImageElement)=>el.complete&&el.naturalWidth===216&&el.naturalHeight===240)).toBe(true);
 const child=await page.locator('.ux-welcome-minh').boundingBox(),star=await page.locator('.ux-welcome-star').boundingBox();expect(child).not.toBeNull();expect(star).not.toBeNull();expect(star!.x).toBeGreaterThanOrEqual(child!.x+child!.width-1);
 await screenshot('welcome');await page.getByRole('button',{name:'Bắt đầu khám phá'}).click();
 for(const [id,w] of [['an',153],['minh',151],['linh',120]] as const)await expect.poll(()=>page.locator('img[data-character='+id+']').evaluate((el:HTMLImageElement,width)=>el.complete&&el.naturalWidth===width&&el.naturalHeight===360,w)).toBe(true);
 await screenshot('grade');await page.getByRole('button',{name:/Lớp 1–2/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();
 await expect(page.locator('.ux-world-map-art')).toBeVisible();await expect(page.locator('.ux-sign')).toHaveCount(4);await expect(page.locator('.ux-sign[data-visited=true]')).toHaveCount(0);await screenshot('map');
 await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await page.getByRole('button',{name:'Khám phá cảnh',exact:true}).click();await page.getByRole('button',{name:'Vào chơi',exact:true}).click();await expect(page.locator('.ux-scene-child[data-character=an]')).toBeVisible();await screenshot('school');
 await page.getByRole('button',{name:'Khám phá Cặp sách',exact:true}).click();await page.getByRole('button',{name:'Mở nhật ký'}).click();
 await expect(page.locator('.ux-book-memory')).toHaveCount(4);await expect(page.locator('.ux-book-memory[data-visited=true]')).toHaveCount(1);await expect(page.getByText('1/4 đồ vật: Cặp sách')).toBeVisible();await expect(page.getByText('Chưa có ghi chép',{exact:true})).toHaveCount(3);
 await page.locator('.ux-notebook').scrollIntoViewIfNeeded();await expect.poll(()=>page.locator('.ux-photo img').evaluateAll(imgs=>imgs.every(el=>(el as HTMLImageElement).complete&&(el as HTMLImageElement).naturalWidth===800))).toBe(true);await screenshot('journal');
 await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();await expect(page.getByRole('button',{name:'Đường đến trường',exact:true})).toHaveAttribute('data-visited','true');
 await screenshot('map-visited');
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
test('HF02 character fallback if local sprite request fails',async({page})=>{
 await page.route('**/ux02-art/characters/*.webp',r=>r.abort());await page.goto('./ux02/');
 await expect(page.locator('.ux-brand svg')).toBeVisible();await expect(page.locator('svg.ux-welcome-an')).toBeVisible();
 await page.getByRole('button',{name:'Bắt đầu khám phá'}).click();await page.getByRole('button',{name:/Lớp 6–9/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await expect(page.locator('.ux-world-map-art')).toBeVisible();
});
test('HF02 storybook presentation completes all six shared adapters, no classic dashboard or fake progress',async({page},info)=>{
 test.setTimeout(90000);await page.goto('./ux02/');await page.getByRole('button',{name:'Bắt đầu khám phá'}).click();await page.getByRole('button',{name:/Lớp 1–2/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await page.getByRole('button',{name:'Thử sáu mini-game'}).click();
 const games=page.locator('.game-preview');await expect(games).toHaveAttribute('data-presentation','storybook');await expect(games.locator('.mission-companion')).toHaveCount(0);
 const nav=page.getByRole('group',{name:'Chọn nhiệm vụ'}),choose=(id:string)=>nav.getByRole('button',{name:new RegExp('^'+id+' ·')}).click(),check=()=>page.getByRole('button',{name:'Kiểm tra lựa chọn',exact:true}).click();
 const snap=async(id:string)=>{expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-hf02-game-'+id+'.png'),fullPage:true,animations:'disabled'})};
 await snap('G01');await page.getByRole('button',{name:'Hỏi cô thủ thư',exact:true}).click();await page.getByRole('button',{name:'Tiếp tục câu chuyện →'}).click();await page.getByRole('button',{name:'Cây xanh quanh em',exact:true}).click();await page.getByRole('button',{name:'Hoàn thành nhiệm vụ'}).click();
 await choose('G02');await expect(page.locator('.hunt-scene')).toHaveAttribute('data-storybook','true');await expect(page.locator('.canvas-tools')).toHaveCount(0);await snap('G02');await page.getByRole('button',{name:'Cuốn sách',exact:true}).focus();await page.keyboard.press('Enter');await page.getByRole('button',{name:'Đèn đọc sách',exact:true}).click();await check();
 await choose('G03');await snap('G03');for(const name of ['Lá cây','Bông hoa','Quả cam']){await page.getByRole('button',{name:'Chọn hình '+name,exact:true}).click();await page.getByRole('button',{name:'Ghép với '+name,exact:true}).click()}await check();
 await choose('G04');await snap('G04');await page.getByRole('button',{name:'Đưa Mở cuốn sách lên',exact:true}).click();await page.getByRole('button',{name:'Đưa Mở cuốn sách lên',exact:true}).click();await page.getByRole('button',{name:'Đưa Đọc các trang lên',exact:true}).click();await check();
 await choose('G05');await snap('G05');const map=page.getByRole('group',{name:'Bản đồ tưởng tượng'});await map.getByRole('button',{name:'Đài phun nước',exact:true}).click();await map.getByRole('button',{name:'Ngôi sao',exact:true}).click();await check();await expect(page.getByRole('status')).toContainText('chưa đi qua vườn hoa');await page.getByRole('button',{name:'Về cổng',exact:true}).click();await map.getByRole('button',{name:'Vườn hoa',exact:true}).click();await map.getByRole('button',{name:'Ngôi sao',exact:true}).click();await check();
 await choose('G06');await snap('G06');await page.getByRole('button',{name:'Lật thẻ',exact:true}).click();await page.getByRole('button',{name:'Úp thẻ',exact:true}).click();await page.getByRole('button',{name:'Hoa hướng dương',exact:true}).click();await check();await expect(page.getByText('6/6 nhiệm vụ thử')).toBeVisible();
 await page.getByRole('button',{name:'← Trở về hành trình',exact:true}).click();await page.getByRole('button',{name:'Nhật ký',exact:true}).click();await expect(page.getByText('Trò chơi đã thử xong')).toBeVisible();await expect(page.locator('.ux-book-memory[data-visited=true]')).toHaveCount(0);await page.getByRole('button',{name:'Góc người lớn',exact:true}).click();await expect(page.getByText('Revision đã luyện: 0.',{exact:false})).toBeVisible();
});
