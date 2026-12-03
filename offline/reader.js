import {parseScenario,evaluateRichActivity,richRouteNext} from './content-sdk.js';
import {validateManifest,verifyPack,sameManifest,MAX_PACK_BYTES} from './pack-core.js';
const el=id=>document.getElementById(id);
const KEY='eat-offline-pack-v1',scope=new URL('./',location.href).href,prefix='eat-offline-shell-'+encodeURIComponent(scope)+'-';
let epoch=0,active=null,lesson=null,nodeId='',busy=false;
const status=s=>{el('status').textContent=s};
const disable=value=>{busy=value;for(const id of ['download','refresh','clear'])el(id).disabled=value};
function erasePack(){try{localStorage.removeItem(KEY)}catch{/* storage unavailable */}}
function stop(){lesson=null;nodeId='';el('player').hidden=true;el('options').replaceChildren();el('feedback').textContent=''}
function hidePack(){active=null;stop();el('catalog').replaceChildren();el('summary').textContent='Chưa có gói hợp lệ.'}
function fresh(){
 if(!active)return false;
 try{validateManifest(active.manifest);if(Date.now()+300000<active.lastSeen)throw new Error('Clock rollback');return true}
 catch{erasePack();hidePack();status('Gói hết hạn hoặc thời gian thiết bị không hợp lệ. Hãy tải lại khi có mạng.');return false}
}
async function getText(path,limit){
 const r=await fetch(new URL(path,scope),{cache:'no-store',redirect:'error',credentials:'same-origin',signal:AbortSignal.timeout(10000)});
 if(!r.ok||r.redirected)throw new Error('Không truy cập được nguồn gói');
 const length=Number(r.headers.get('content-length'));if(length>limit)throw new Error('Gói quá lớn');
 const text=await r.text();if(new TextEncoder().encode(text).length>limit)throw new Error('Gói quá lớn');return text;
}
async function getManifest(){return validateManifest(JSON.parse(await getText('manifest.json',16384)))}
function show(catalog,manifest,lastSeen){
 active={catalog,manifest,lastSeen};stop();el('catalog').replaceChildren();
 el('summary').textContent='Gói hợp lệ: '+catalog.scenarios.length+' bài. '+(manifest.excludedCount?'Chưa hỗ trợ ngoại tuyến '+manifest.excludedCount+' bài thuộc cơ chế khác. ':'')+'Hạn đến '+new Date(manifest.expiresAt).toLocaleString('vi-VN');
 for(const s of catalog.scenarios){const b=document.createElement('button');b.textContent=s.title;b.addEventListener('click',()=>{if(!fresh())return;lesson=s;nodeId=s.start;el('player').hidden=false;el('lesson-title').textContent=s.title;renderNode();el('stop').focus()});el('catalog').append(b)}
}
function richNode(node,respond){
 const a=node.activity,container=el('options');let selected=[],order=a.items.map(i=>i.id),pairs={},choice='',path=a.kind==='G05'?[a.start]:[],seen=false,revealed=false;
 const label=id=>a.items.find(i=>i.id===id)?.label||id;
 const draw=(focusLabel)=>{
  container.replaceChildren();
  const btn=(text,fn,disabled=false,pressed)=>{const b=document.createElement('button');b.textContent=text;b.disabled=disabled;if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));b.addEventListener('click',()=>{if(!fresh())return;fn()});container.append(b);return b};
  if(a.kind==='G02')for(const i of a.items)btn(i.label,()=>{selected=selected.includes(i.id)?selected.filter(x=>x!==i.id):[...selected,i.id];draw(i.label)},false,selected.includes(i.id));
  if(a.kind==='G03')for(const i of a.items){const l=document.createElement('label');l.textContent=i.label;const s=document.createElement('select');s.setAttribute('aria-label','Ghép '+i.label);const empty=document.createElement('option');empty.value='';empty.textContent='Chọn cặp';s.append(empty);for(const t of a.targets){const o=document.createElement('option');o.value=t.id;o.textContent=t.label;s.append(o)}s.value=pairs[i.id]||'';s.addEventListener('change',()=>{if(fresh())pairs[i.id]=s.value});l.append(s);container.append(l)}
  if(a.kind==='G04')order.forEach((id,index)=>{const p=document.createElement('p');p.textContent=(index+1)+'. '+label(id);container.append(p);for(const [delta,word] of [[-1,'lên'],[1,'xuống']])btn('Đưa '+label(id)+' '+word,()=>{const target=index+delta;if(target>=0&&target<order.length){[order[index],order[target]]=[order[target],order[index]];draw('Đưa '+label(id)+' '+word)}},index+delta<0||index+delta>=order.length)});
  if(a.kind==='G05'){const p=document.createElement('p');p.textContent='Tuyến: '+path.map(label).join(' → ');container.append(p);for(const id of richRouteNext(a,path))btn(label(id),()=>{path=[...path,id];draw('')});btn('Lùi một điểm',()=>{path=path.slice(0,-1);draw('')},path.length<2)}
  if(a.kind==='G06'){btn(revealed?'Úp thẻ':'Lật thẻ',()=>{seen=true;revealed=!revealed;draw(revealed?'Úp thẻ':'Lật thẻ')});if(revealed){const p=document.createElement('p');p.textContent=a.reveal;container.append(p)}for(const i of a.items)btn(i.label,()=>{choice=i.id;draw(i.label)},!seen||revealed,choice===i.id)}
  btn('Kiểm tra nhiệm vụ',()=>{const response=a.kind==='G02'?selected:a.kind==='G03'?pairs:a.kind==='G04'?order:a.kind==='G05'?path:choice;const correct=evaluateRichActivity(a,response);respond(node.options.find(o=>o.correct===correct));},a.kind==='G06'&&(!seen||revealed));
  if(focusLabel!==undefined){const available=[...container.querySelectorAll('button:not(:disabled),select:not(:disabled)')];(available.find(b=>b.textContent===focusLabel)||available[0])?.focus()}
 };
 draw();
}

function renderNode(){
 if(!fresh()||!lesson)return;
 const node=lesson.nodes.find(n=>n.id===nodeId);
 if(!node){stop();return}
 el('prompt').textContent=node.prompt;el('options').replaceChildren();el('feedback').textContent='';
 function respond(option){
  if(!option||!fresh()||!lesson)return;
  el('feedback').textContent=option.feedback;
  if(option.correct){
   for(const child of el('options').querySelectorAll('button,select'))child.disabled=true;
   if(option.next===null){el('prompt').textContent='Đã hoàn thành bài luyện tập.';return}
   const next=document.createElement('button');next.textContent='Tiếp tục';next.addEventListener('click',()=>{if(!fresh())return;nodeId=option.next;renderNode()});el('options').append(next);next.focus();
  }
 }
 if(node.activity){richNode(node,respond);return}
 for(const option of node.options){const b=document.createElement('button');b.textContent=option.label;b.addEventListener('click',()=>respond(option));el('options').append(b)}
}
async function refresh(){
 if(busy)return;
 const token=++epoch;hidePack();status('Đang kiểm tra gói…');
 let saved;
 try{
  saved=JSON.parse(localStorage.getItem(KEY)||'null');
  if(!saved){status('Chưa tải gói.');return}
  if(!Number.isFinite(saved.lastSeen)||Date.now()+300000<saved.lastSeen)throw new Error('Invalid clock');
  const catalog=await verifyPack(saved.text,saved.manifest,parseScenario);
  if(token!==epoch)return;
  if(navigator.onLine){
   let online;
   try{online=await getManifest()}catch{if(token===epoch)status('Chưa xác nhận được phiên bản mới khi có mạng. Gói tạm ẩn; hãy thử lại.');return}
   if(token!==epoch)return;
   if(!sameManifest(saved.manifest,online)){erasePack();status('Có phiên bản mới hoặc gói đã thay đổi. Hãy tải lại.');return}
  }
  const now=Math.max(Date.now(),saved.lastSeen);
  localStorage.setItem(KEY,JSON.stringify({...saved,lastSeen:now}));
  show(catalog,saved.manifest,now);status('Gói hợp lệ: '+catalog.scenarios.length+' bài. '+(navigator.onLine?'Đã đối chiếu manifest.':'Đang dùng ngoại tuyến; chưa nhận được cập nhật mới.'));
 }catch{if(token===epoch){erasePack();hidePack();status('Gói không hợp lệ, đã hết hạn hoặc bộ nhớ không khả dụng. Hãy tải lại.')}}
}
async function installShell(){
 if(!('serviceWorker' in navigator)||!window.isSecureContext)throw new Error('Service worker unavailable');
 await navigator.serviceWorker.register(new URL('sw.js',scope),{scope});
 let timer;
 try{
  const ready=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Timeout')),10000)})]);
  if(ready.scope!==scope)throw new Error('Wrong scope');
 }finally{clearTimeout(timer)}
}
async function download(){
 if(busy)return;
 const token=++epoch;disable(true);hidePack();erasePack();status('Đang tải gói…');
 try{
  const manifest=await getManifest(),text=await getText('catalog.json',MAX_PACK_BYTES),catalog=await verifyPack(text,manifest,parseScenario);
  if(token!==epoch)return;
  const lastSeen=Date.now();localStorage.setItem(KEY,JSON.stringify({manifest,text,lastSeen}));
  show(catalog,manifest,lastSeen);
  try{await installShell();if(token===epoch)status('Gói hợp lệ: '+catalog.scenarios.length+' bài. Đã chuẩn bị trang ngoại tuyến.')}
  catch{if(token===epoch)status('Gói hợp lệ: '+catalog.scenarios.length+' bài. Chưa xác nhận cache trang; không bảo đảm tải lại khi mất mạng.')}
 }catch{if(token===epoch){erasePack();hidePack();status('Không tải được gói hợp lệ. Kiểm tra kết nối và thử lại.')}}
 finally{if(token===epoch)disable(false)}
}
async function clear(){
 if(busy)return;++epoch;disable(true);hidePack();erasePack();
 try{
  if('serviceWorker' in navigator){const reg=await navigator.serviceWorker.getRegistration(scope);if(reg?.scope===scope)await reg.unregister()}
  if('caches' in window)for(const name of await caches.keys())if(name.startsWith(prefix))await caches.delete(name);
  status('Đã xóa gói và cache riêng của trang ngoại tuyến.');
 }catch{status('Đã xóa dữ liệu gói nếu bộ nhớ khả dụng; chưa xác nhận xóa cache.')}
 finally{disable(false)}
}
el('download').addEventListener('click',()=>void download());el('refresh').addEventListener('click',()=>void refresh());el('clear').addEventListener('click',()=>void clear());el('stop').addEventListener('click',stop);
window.addEventListener('online',()=>void refresh());window.addEventListener('offline',()=>void refresh());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!busy)void refresh()});
setInterval(()=>{if(active)fresh()},10000);
void refresh();
