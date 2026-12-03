/* The offline reader caches ONLY its content-free shell. */
const scope=self.registration.scope,prefix='eat-offline-shell-'+encodeURIComponent(scope)+'-',name=prefix+'f998416996007b847c625407f7e7c4b3207cf21de131cbcf848ec6b17aed732a';
const shell=['index.html','reader.css','reader.js','pack-core.js','content-sdk.js'].map(p=>new URL(p,scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name);
 try{for(const url of shell){const r=await fetch(url,{cache:'no-store',redirect:'error',credentials:'same-origin'});if(!r.ok||r.redirected)throw new Error('Shell fetch failed');await cache.put(url,r)}await self.skipWaiting()}
 catch(error){await caches.delete(name);throw error}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=event.request.url,target=url===scope?shell[0]:url;
 if(!shell.includes(target))return;
 event.respondWith((async()=>{try{const cache=await caches.open(name);const response=await cache.match(target);if(response)return response}catch{/* storage failure: network fallback */}return fetch(event.request)})());
});
