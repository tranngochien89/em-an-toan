import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const source=await readFile(new URL('../apps/web/public/sw.js',import.meta.url),'utf8');
function harness({brokenCache=false,networkFailure=false,type='text/css',redirected=false}={}){
 const handlers=new Map(),writes=[];const cached=new Response('cached',{headers:{'Content-Type':'text/css'}});
 const response=new Response('network',{headers:{'Content-Type':type}});
 if(redirected)Object.defineProperty(response,'redirected',{value:true});
 const cache={put:async(req)=>writes.push(req.url),match:async()=>cached};
 const self={registration:{scope:'https://example.invalid/em-an-toan/'},location:{origin:'https://example.invalid'},addEventListener:(name,fn)=>handlers.set(name,fn)};
 runInNewContext(source,{self,URL,encodeURIComponent,Response,caches:{open:async()=>{if(brokenCache)throw Error('quota');return cache}},fetch:async()=>{if(networkFailure)throw Error('offline');return response}});
 const request=(path,destination='style',method='GET')=>{let result;handlers.get('fetch')({request:{url:new URL(path,self.location.origin).href,destination,method},respondWith:p=>{result=p}});return result};
 return {request,writes};
}
test('SW bypasses documents, scripts, catalog, other scopes, cross origin and POST',()=>{
 const h=harness();
 for(const [p,d,m] of [['/em-an-toan/','document','GET'],['/em-an-toan/_next/static/a.js','script','GET'],['/em-an-toan/catalog.json','','GET'],['/other/_next/static/a.css','style','GET'],['https://other.invalid/em-an-toan/_next/static/a.css','style','GET'],['/em-an-toan/_next/static/a.css','style','POST']])assert.equal(h.request(p,d,m),undefined);
});
test('SW caches valid static styles, not redirects or incorrect MIME',async()=>{
 const a=harness();assert.equal(await (await a.request('/em-an-toan/_next/static/a.css')).text(),'network');assert.equal(a.writes.length,1);
 for(const opts of [{type:'text/html'},{redirected:true}]){const h=harness(opts);await h.request('/em-an-toan/_next/static/a.css');assert.equal(h.writes.length,0)}
});
test('SW falls back safely with network/cache failures',async()=>{
 const a=harness({brokenCache:true});assert.equal(await (await a.request('/em-an-toan/_next/static/a.css')).text(),'network');
 const b=harness({networkFailure:true});assert.equal(await (await b.request('/em-an-toan/_next/static/a.css')).text(),'cached');
 const c=harness({brokenCache:true,networkFailure:true});assert.equal((await c.request('/em-an-toan/_next/static/a.css')).type,'error');
});
