/* Opt-in cache of same-scope static assets only, never HTML/catalog or scripts. */
const STATIC_PREFIX=new URL('_next/static/',self.registration.scope).pathname;
const PREFIX='eat-r03-static-'+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+'v2';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if((name.startsWith(PREFIX)&&name!==CACHE)||name==='eat-r03-static-v1')await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 const destination=event.request.destination;
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(STATIC_PREFIX)||!['style','font','image'].includes(destination))return;
 event.respondWith((async()=>{
  let cache;
  try{cache=await caches.open(CACHE)}catch{/* unavailable storage must not block network */}
  try{
   const response=await fetch(event.request);
   const type=(response.headers.get('Content-Type')||'').toLowerCase();
   const valid=destination==='style'?type.startsWith('text/css'):destination==='image'?type.startsWith('image/'):type.startsWith('font/')||/^application\/(font-|x-font-|vnd\.ms-fontobject)/.test(type);
   if(cache&&response.ok&&!response.redirected&&valid){try{await cache.put(event.request,response.clone())}catch{/* quota or cache write failure must not break network response */}}
   return response;
  }catch{try{return (await cache?.match(event.request))||Response.error()}catch{return Response.error()}}
 })());
});
