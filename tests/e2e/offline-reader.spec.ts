import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';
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

test('nonempty synthetic v1/v2 pack works offline, reconnect withdraws outdated pack',async({page,context})=>{
 test.setTimeout(60000);
 test.skip(process.env.EAT_TEST_EXPORT!=='1','Requires exact static export');
 const item=(id:string,label:string)=>({id,label}),items=[item('a','A'),item('b','B'),item('c','C')];
 const activities=[
  {kind:'G02',items,answer:['a','c']},
  {kind:'G03',items,targets:items,answer:{a:'a',b:'b',c:'c'}},
  {kind:'G04',items,answer:['b','a','c']},
  {kind:'G05',items,start:'a',goal:'c',edges:[['a','b'],['b','c']],checkpoints:['b'],answer:['a','b','c']},
  {kind:'G06',items,answer:'b',reveal:'B'}
 ];
 const common={revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',objective:'Synthetic only',status:'published',start:'n',sources:[{id:'SRC-QA',locator:'synthetic'}]};
 const options=[{id:'yes',label:'Chọn đúng',feedback:'Fixture hoàn thành',correct:true,next:null},{id:'no',label:'Chọn sai',feedback:'Fixture thử lại',correct:false,next:null}];
 const scenarios=[{...common,schemaVersion:1,id:'QA-001',title:'Fixture G01',gameKind:'G01',nodes:[{id:'n',prompt:'Fixture G01',options}]},...activities.map((a,i)=>({...common,schemaVersion:2,id:'QA-00'+(i+2),title:'Fixture '+a.kind,gameKind:a.kind,nodes:[{id:'n',prompt:'Fixture '+a.kind,activity:a,options}]}))];
 const make=(scenarios:unknown[])=>{const text=JSON.stringify({schemaVersion:1,scenarios}),now=Date.now();return {text,manifest:{schemaVersion:1,issuedAt:new Date(now).toISOString(),expiresAt:new Date(now+3600000).toISOString(),sha256:createHash('sha256').update(text).digest('hex'),bytes:Buffer.byteLength(text),scenarioCount:scenarios.length,excludedCount:0}}};
 let pack=make(scenarios);
 await page.route('**/offline/manifest.json',r=>r.fulfill({json:pack.manifest}));
 await page.route('**/offline/catalog.json',r=>r.fulfill({body:pack.text,contentType:'application/json'}));
 await page.goto('./offline/index.html');await expect(page.getByRole('status')).toContainText('Chưa tải gói.');
 await page.getByRole('button',{name:'Tải gói học ngoại tuyến'}).click();await expect(page.getByRole('status')).toContainText('Đã chuẩn bị trang ngoại tuyến.',{timeout:20000});
 await expect.poll(()=>page.evaluate(()=>Boolean(navigator.serviceWorker.controller)),{timeout:15000}).toBe(true);
 await context.setOffline(true);
 try{
  await page.reload();await expect(page.getByRole('status')).toContainText('Đang dùng ngoại tuyến');await expect(page.locator('#summary')).toContainText('Gói hợp lệ: 6 bài.');
  const choose=(kind:string)=>page.getByRole('button',{name:'Fixture '+kind,exact:true}).click();
  const player=page.locator('#player'),check=()=>player.getByRole('button',{name:'Kiểm tra nhiệm vụ'}).click();
  const complete=async()=>{await expect(player.locator('#feedback')).toHaveText('Fixture hoàn thành');await expect(player.locator('#prompt')).toHaveText('Đã hoàn thành bài luyện tập.');await player.getByRole('button',{name:'← Dừng bài'}).click()};
  await choose('G01');await player.getByRole('button',{name:'Chọn sai'}).click();await expect(player.locator('#feedback')).toHaveText('Fixture thử lại');await player.getByRole('button',{name:'Chọn đúng'}).click();await complete();
  await choose('G02');await player.getByRole('button',{name:'A',exact:true}).click();await player.getByRole('button',{name:'C',exact:true}).click();await check();await complete();
  await choose('G03');for(const id of ['a','b','c'])await player.getByLabel('Ghép '+id.toUpperCase(),{exact:true}).selectOption(id);await check();await complete();
  await choose('G04');await player.getByRole('button',{name:'Đưa B lên',exact:true}).click();await check();await complete();
  await choose('G05');await player.getByRole('button',{name:'B',exact:true}).click();await player.getByRole('button',{name:'C',exact:true}).click();await check();await complete();
  await choose('G06');await player.getByRole('button',{name:'Lật thẻ'}).click();await player.getByRole('button',{name:'Úp thẻ'}).click();await player.getByRole('button',{name:'B',exact:true}).click();await check();await complete();
  pack=make([]);
 }finally{await context.setOffline(false)}
 await expect(page.getByRole('status')).toContainText('Có phiên bản mới hoặc gói đã thay đổi',{timeout:15000});
 await expect(page.locator('#catalog button')).toHaveCount(0);await expect.poll(()=>page.evaluate(()=>localStorage.getItem('eat-offline-pack-v1'))).toBeNull();
});
