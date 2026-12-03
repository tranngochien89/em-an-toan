import {parseScenario} from './content-sdk.js';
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
function renderNode(){
 if(!fresh()||!lesson)return;
 const node=lesson.nodes.find(n=>n.id===nodeId);
 if(!node){stop();return}
 el('prompt').textContent=node.prompt;el('options').replaceChildren();el('feedback').textContent='';
 for(const option of node.options){const b=document.createElement('button');b.textContent=option.label;b.addEventListener('click',()=>{
  if(!fresh()||!lesson)return;
  el('feedback').textContent=option.feedback;
  if(option.correct){
   for(const child of el('options').children)child.disabled=true;
   if(option.next===null){el('prompt').textContent='Đã hoàn thành bài luyện tập.';return}
   const next=document.createElement('button');next.textContent='Tiếp tục';next.addEventListener('click',()=>{if(!fresh())return;nodeId=option.next;renderNode()});el('options').append(next);next.focus();
  }
 });el('options').append(b)}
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
