/* Opt-in asset-only cache. Never cache HTML or content catalogs; revocation must not be bypassed. */
const CACHE='eat-r03-static-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('eat-r03-static-')&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.includes('/_next/static/')||!['style','font','image'].includes(event.request.destination))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(event.request);if(response.ok)await cache.put(event.request,response.clone());return response}catch{return (await cache.match(event.request))||Response.error()}})());
});
