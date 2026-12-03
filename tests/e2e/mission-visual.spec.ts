import {test,expect} from '@playwright/test';
test('mission studio grade variants, scene art, route and synchronized Phaser fallback',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('./');await page.getByRole('button',{name:'Trải nghiệm 6 mini-game',exact:true}).click();
 const grades=page.getByRole('group',{name:'Nhóm lớp chơi thử'}),nav=page.getByRole('group',{name:'Chọn nhiệm vụ'});
 const capture=async(name:string)=>{expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-mission-'+name+'.png'),fullPage:true,animations:'disabled'})};
 for(const [label,id] of [['Lớp 1–2','primary-early'],['Lớp 3–5','primary-late'],['Lớp 6–9','lower-secondary']]){
  await grades.getByRole('button',{name:label,exact:true}).click();await expect(page.locator('.shell')).toHaveAttribute('data-grade',id);
  await nav.getByRole('button',{name:/^G01 ·/}).click();await expect(page.locator('.story-scene .library-backdrop')).toBeVisible();await capture(id+'-story');
 }
 await grades.getByRole('button',{name:'Lớp 1–2',exact:true}).click();
 for(const id of ['G02','G03','G04','G05','G06']){
  await nav.getByRole('button',{name:new RegExp('^'+id+' ·')}).click();
  if(id==='G03')expect(await page.locator('.pair-indicator').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize))).toBeLessThanOrEqual(14);
  if(id==='G04'){const cards=await page.locator('.activity-order .object-art').evaluateAll(els=>els.map(el=>el.innerHTML));expect(new Set(cards).size).toBe(3)}
  await capture(id)
 }
 await nav.getByRole('button',{name:/^G02 ·/}).click();const book=page.getByRole('button',{name:'Cuốn sách',exact:true});await book.click();await expect(book).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Mở cảnh Phaser 2D'}).click();const canvas=page.locator('.preview-canvas canvas');await expect(canvas).toBeVisible({timeout:15000});
 const b=await canvas.boundingBox();if(!b)throw Error('Canvas bounds absent');
 await expect(page.getByText('Đã mở cảnh tương tác 2D.',{exact:true})).toBeVisible();await canvas.click({position:{x:b.width*.25,y:b.height*(67/245)}});await expect(book).toHaveAttribute('aria-pressed','false');
 await page.getByRole('button',{name:'Đóng cảnh Phaser 2D'}).click();await expect(canvas).toHaveCount(0);
 await book.focus();await page.keyboard.press('Enter');await expect(book).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Đèn đọc sách',exact:true}).click();await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();await expect(page.getByText('✓ Hoàn thành nhiệm vụ thử')).toBeVisible();
 expect(errors).toEqual([]);
});
