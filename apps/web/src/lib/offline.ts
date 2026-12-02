export async function registerOffline():Promise<string>{
 if(!('serviceWorker' in navigator)||!window.isSecureContext)return 'Thiết bị hoặc ngữ cảnh không hỗ trợ service worker.';
 const base=process.env.NEXT_PUBLIC_EAT_BASE_PATH||'';
 try{await navigator.serviceWorker.register(base+'/sw.js',{scope:base+'/'});await navigator.serviceWorker.ready;return 'Đã đăng ký service worker. Chỉ cache tài nguyên tĩnh đã tải; chưa phải gói học ngoại tuyến hoàn chỉnh.'}catch{return 'Không đăng ký được service worker.'}
}
