export async function registerOffline():Promise<string>{
 if(!('serviceWorker' in navigator)||!window.isSecureContext)return 'Thiết bị hoặc ngữ cảnh không hỗ trợ service worker.';
 const base=process.env.NEXT_PUBLIC_EAT_BASE_PATH||'';
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{
  const timeout=new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('Service worker timeout')),10000)});
  await Promise.race([(async()=>{
   await navigator.serviceWorker.register(base+'/sw.js',{scope:base+'/'});
   const ready=await navigator.serviceWorker.ready;
   if(ready.scope!==new URL(base+'/',window.location.origin).href)throw new Error('Unexpected service worker scope');
  })(),timeout]);
  return 'Đã đăng ký service worker. Chỉ cache tài nguyên tĩnh đã tải; chưa phải gói học ngoại tuyến hoàn chỉnh.';
 }catch{return 'Không xác nhận được service worker đang hoạt động. Hãy kiểm tra kết nối và thử lại.'}
 finally{if(timer!==undefined)clearTimeout(timer)}
}
