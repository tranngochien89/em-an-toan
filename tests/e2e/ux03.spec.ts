import {test,expect} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
test('UX03 real landscape adventure and accessible discovery, journal, collection',async({page},info)=>{
 test.setTimeout(60000);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 const transitions:string[]=[];const evidenceDir='docs/UX03/design-review/HF03.01/evidence';
 await page.goto('./ux03/');const check=async(id:string)=>{await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen',id);await expect(page.locator('main.u3')).toHaveAttribute('data-scene-manager',id);transitions.push(id);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-ux03-'+id+'.png'),fullPage:true,animations:'disabled'});if(process.env.EAT_HF03_EVIDENCE==='1'&&id==='S04'){await mkdir(evidenceDir,{recursive:true});await page.screenshot({path:path.join(evidenceDir,'scene-manager-map-runtime.png'),fullPage:true,animations:'disabled'})}};
 await check('S01');await page.getByRole('button',{name:'Bắt đầu hành trình →'}).click();await check('S02');await page.getByRole('button',{name:/Minh.*Chọn bạn/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await check('S03');await page.getByRole('button',{name:/Lớp 6–9/}).click();await page.getByRole('button',{name:'Mở bản đồ'}).click();
 await expect(page.locator('[data-scene-asset=world-map]')).toHaveAttribute('data-renderer','phaser',{timeout:15000});await check('S04');
 for(const [label,id] of [['Làng ven sông','S05'],['Ngôi nhà của em','S06'],['Khu phố thân thiện','S07']]){await page.getByRole('button',{name:label,exact:true}).click();await check(id);await page.getByRole('button',{name:'Bản đồ',exact:true}).click()}
 await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await check('S08');await page.getByRole('button',{name:'Mở câu chuyện'}).click();await check('S09');await page.getByRole('button',{name:'Tiếp câu chuyện'}).click();await page.getByRole('button',{name:'Vào khám phá'}).click();await check('S10');
 const bag=page.getByRole('button',{name:await page.evaluate(()=>innerWidth<560)?'Cặp sách':'Khám phá Cặp sách',exact:true});await bag.focus();await page.keyboard.press('Enter');await expect(bag).toHaveAttribute('aria-pressed','true');await expect(page.getByRole('status')).toContainText('chiếc cặp');await page.getByRole('button',{name:'Mở nhật ký'}).click();await check('S14');await expect(page.getByText('1/4 đồ vật: Cặp sách')).toBeVisible();await page.getByRole('button',{name:'Bộ sưu tập',exact:true}).click();await check('S13');await expect(page.locator('.u3-collection article[data-seen=true]')).toHaveCount(1);
 await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await page.getByRole('button',{name:'Lối đi tưởng tượng'}).click();await check('S12');for(const n of ['Vườn B','Cây D','Đích E'])await page.getByRole('button',{name:n,exact:true}).click();await page.getByRole('button',{name:'Kiểm tra lựa chọn'}).click();await expect(page.getByRole('status')).toContainText('Đã ghé đủ');await page.getByRole('button',{name:'Ghi vào nhật ký'}).click();await expect(page.getByText('✓ Đã hoàn thành puzzle hai điểm.')).toBeVisible();
 await page.getByRole('button',{name:'Về bản đồ',exact:true}).click();await page.getByRole('button',{name:'Xưởng trò chơi',exact:true}).click();await check('S11');await expect(page.getByRole('group',{name:'Chọn nhiệm vụ'}).getByRole('button')).toHaveCount(6);await expect(page.getByRole('button',{name:/^G03 ·/})).toHaveAttribute('aria-pressed','true');
 await page.getByRole('button',{name:'Góc người lớn',exact:true}).click();await check('S15');await expect(page.getByText('Học liệu qua cổng kỹ thuật: 0.',{exact:false})).toBeVisible();await page.getByRole('button',{name:'Xóa tiến độ',exact:true}).click();await page.getByRole('button',{name:'Xác nhận',exact:true}).click();await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen','S01');await expect(page.locator('main.u3')).toHaveAttribute('data-scene-manager','S01');expect(errors).toEqual([]);
 if(process.env.EAT_HF03_EVIDENCE==='1'){await mkdir(evidenceDir,{recursive:true});await writeFile(path.join(evidenceDir,'browser-transition-check.json'),JSON.stringify({status:'PASS',runtime:'UX03 adult technical preview',transitions,reset:'S15→S01',sceneManagerMatchedEveryTransition:true,pageErrors:errors,screenshot:'scene-manager-map-runtime.png'},null,2)+'\n')}
});
test('UX03 asset showcase uses all fifteen native contracts and DOM fallback',async({page},info)=>{
 test.setTimeout(60000);await page.goto('./ux03/showcase/');await expect(page.getByRole('navigation',{name:'15 hợp đồng màn hình'}).getByRole('button')).toHaveCount(15);await expect(page.locator('.u3-asset-grid article')).toHaveCount(21);
 await page.getByRole('button',{name:'S15 · Góc người lớn'}).click();await page.getByRole('checkbox',{name:'Hiển thị lớp bản đồ'}).uncheck();await page.getByRole('button',{name:'Bản đồ',exact:true}).click();await expect(page.locator('[data-scene-asset=world-map]')).toHaveAttribute('data-renderer','dom');await page.getByRole('button',{name:'Làng ven sông',exact:true}).click();await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen','S05');
 if(process.env.EAT_TEST_EXPORT==='1')await page.screenshot({path:info.outputPath('visual-ux03-showcase.png'),fullPage:true,animations:'disabled'});
});
test('UX03 narration is opt-in, captioned and cancelled when leaving its scene',async({page})=>{
 test.setTimeout(60000);
 await page.addInitScript(()=>{
  const w=window as Window&{__audioSpeakCount?:number;__audioCancelCount?:number};
  const api=window.speechSynthesis;
  const originalSpeak=api.speak.bind(api),originalCancel=api.cancel.bind(api);
  Object.defineProperty(api,'speak',{configurable:true,value:(utterance:SpeechSynthesisUtterance)=>{w.__audioSpeakCount=(w.__audioSpeakCount||0)+1;originalSpeak(utterance)}});
  Object.defineProperty(api,'cancel',{configurable:true,value:()=>{w.__audioCancelCount=(w.__audioCancelCount||0)+1;originalCancel()}});
 });
 await page.goto('./ux03/');await page.getByRole('button',{name:'Bắt đầu hành trình →'}).click();await page.getByRole('button',{name:/Minh.*Chọn bạn/}).click();await page.getByRole('button',{name:'Tiếp tục',exact:true}).click();await page.getByRole('button',{name:/Lớp 6–9/}).click();await page.getByRole('button',{name:'Mở bản đồ'}).click();await page.getByRole('button',{name:'Đường đến trường',exact:true}).click();await page.getByRole('button',{name:'Mở câu chuyện'}).click();
 await expect(page.getByText('Một buổi sáng bình yên',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>((window as Window&{__audioSpeakCount?:number}).__audioSpeakCount||0))).toBe(0);
 const voiceStatus=page.locator('main.u3 p[role="status"]');await page.getByRole('button',{name:'Đọc lời kể'}).click();await expect(voiceStatus).not.toBeEmpty();
 const status=await voiceStatus.innerText();expect(status).toMatch(/Đang đọc bằng giọng Việt cục bộ|Chưa có giọng Việt cục bộ|Thiết bị không hỗ trợ đọc/);
 if(process.env.EAT_HF03_AUDIO_EVIDENCE==='1'){const dir='docs/UX03/design-review/HF03.12/evidence';await mkdir(dir,{recursive:true});await page.screenshot({path:path.join(dir,'audio-manager-caption-status.png'),fullPage:true,animations:'disabled'})}
 const started=await page.evaluate(()=>((window as Window&{__audioSpeakCount?:number}).__audioSpeakCount||0));expect(started).toBeLessThanOrEqual(1);
 const before=await page.evaluate(()=>((window as Window&{__audioCancelCount?:number}).__audioCancelCount||0));
 await page.getByRole('button',{name:'Tiếp câu chuyện'}).click();await page.getByRole('button',{name:'Vào khám phá'}).click();
 await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen','S10');
 expect(await page.evaluate(()=>((window as Window&{__audioCancelCount?:number}).__audioCancelCount||0))).toBeGreaterThan(before);
});
