import { createServer } from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import { stat, realpath, readFile } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(fileURLToPath(new URL('../apps/web/out/', import.meta.url)));
const user = process.env.EAT_STAGING_USER || '';
const password = process.env.EAT_STAGING_PASSWORD || '';
const enabled = process.env.EAT_STAGING_ENABLED === 'true' && user.length > 0 && !user.includes(':') && password.length >= 24;
const digest = value => createHash('sha256').update(value).digest();
const expected = digest('Basic ' + Buffer.from(user + ':' + password).toString('base64'));
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.txt':'text/plain; charset=utf-8','.wasm':'application/wasm'};

const reviewPrefix='/review/hf02-01/';
const reviewRoot=new URL('../staging-packages/ux03-hf02-01-showcase-review-only/',import.meta.url);
// Pins from RECON02 exact candidate cd586e092e99795a9c41540b71f980ec27af04fb.
const reviewPins={
 'index.html':'138a5187ea42eadbe6bebd2b4e681a8cc8cbb9a7605114dc1abaa305c632fb18',
 'README.md':'d345f680db6b57b26c220c0a5cdf60f94897453e58897526356132cc09645ba9',
 'art/ch-an-turnaround.svg':'d265a4f04cf292909105a16d457c32b742a39f8eab1059c084b19bf15b712925',
 'art/ch-linh-turnaround.svg':'dde358a1d27741df9738e986a6b52ca3535b94f98e6cb905e91f779852a5e8d0',
 'art/ch-minh-turnaround.svg':'f92e1e6a53530dd539ea9bde8f335decdded058815ded1baf1d1fe7ac588c4b9',
 'art/ch-sao-turnaround.svg':'c84a8607ebb0e97e06212f536c6ee4434c630dbd77d751c808803a4343dfcf3f'
};
const reviewManifest=JSON.parse(await readFile(new URL('package-manifest.json',reviewRoot),'utf8'));
if(reviewManifest.access!=='AUTHENTICATED_STAGING_REQUIRED'||reviewManifest.publicRelease!==false||reviewManifest.childFacing!==false||reviewManifest.containsDraftLessons!==false||reviewManifest.containsProjectDocumentation!==false||reviewManifest.files.length!==Object.keys(reviewPins).length||new Set(reviewManifest.files.map(f=>f.path)).size!==Object.keys(reviewPins).length) throw new Error('Review-only boundary validation failed');
const reviewFiles=new Map();
for(const [name,hash] of Object.entries(reviewPins)){
 const entry=reviewManifest.files.find(f=>f.path===name);
 const bytes=await readFile(new URL(name,reviewRoot));
 if(!entry||entry.sha256!==hash||entry.bytes!==bytes.length||createHash('sha256').update(bytes).digest('hex')!==hash) throw new Error('Review package integrity failure: '+name);
 if(name==='index.html'||name.endsWith('.svg')) reviewFiles.set(name,bytes);
}
console.log('HF02.01 package integrity PASS; five exact review-only files allowlisted');

const server = createServer(async (req,res) => {
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  res.setHeader('Vary','Authorization');
  res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Frame-Options','DENY');
  const reply = (status, message) => { res.writeHead(status, {'Content-Type':'text/plain; charset=utf-8'}); res.end(req.method==='HEAD'?'':message); };
  if (!enabled) return reply(503,'Staging locked');
  if (!timingSafeEqual(digest(req.headers.authorization || ''),expected)) {
    res.setHeader('WWW-Authenticate','Basic realm="Em An Toan adult staging", charset="UTF-8"');
    return reply(401,'Authorized adult reviewers only');
  }
  if (!['GET','HEAD'].includes(req.method)) return reply(405,'Method not allowed');
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(s=>s.startsWith('.'))) return reply(404,'Not found');
    if(pathname===reviewPrefix.slice(0,-1)){res.writeHead(302,{Location:reviewPrefix});return res.end();}
    if(pathname.startsWith(reviewPrefix)){
      const name=pathname.slice(reviewPrefix.length)||'index.html';
      const bytes=reviewFiles.get(name);
      if(!bytes) return reply(404,'Not found');
      res.setHeader('Content-Security-Policy',"default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
      res.writeHead(200,{'Content-Type':mime[extname(name)],'Content-Length':bytes.length});
      return res.end(req.method==='HEAD'?'':bytes);
    }
    // Disable offline caching on private staging, even for authenticated reviewers.
    if (/(^|\/)sw\.js$/.test(pathname)) {
      res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});
      return res.end(req.method==='HEAD'?'':"self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));");
    }
    if (pathname === '/') { res.writeHead(302,{Location:'/ux03/'}); return res.end(); }
    let target = resolve(root,'.'+pathname);
    if (!target.startsWith(root+sep)) return reply(404,'Not found');
    if ((await stat(target)).isDirectory()) target=resolve(target,'index.html');
    target=await realpath(target);
    if (!target.startsWith(root+sep)) return reply(404,'Not found');
    const info=await stat(target);
    if (!info.isFile()) return reply(404,'Not found');
    res.setHeader('Content-Type',mime[extname(target)] || 'application/octet-stream');
    res.setHeader('Content-Length',info.size);
    res.writeHead(200);
    if(req.method==='HEAD') return res.end();
    const stream=createReadStream(target);stream.on('error',()=>res.destroy());stream.pipe(res);
  } catch { if(!res.headersSent) reply(404,'Not found'); else res.destroy(); }
});
server.listen(Number(process.env.PORT || 3000),'0.0.0.0',async()=>{
  try{
    const origin='http://127.0.0.1:'+server.address().port;
    const auth='Basic '+Buffer.from(user+':'+password).toString('base64');
    const request=async(path,status,authorized=false)=>{
      const response=await fetch(origin+path,{redirect:'manual',headers:authorized?{Authorization:auth}:{}});
      if(response.status!==status||!response.headers.get('cache-control')?.includes('no-store'))throw new Error('Staging startup smoke failed: '+path+' expected '+status+' got '+response.status);
      return response;
    };
    for(const path of [reviewPrefix,reviewPrefix+'art/ch-an-turnaround.svg','/ux03/']) await (await request(path,enabled?401:503)).arrayBuffer();
    if(enabled){
      for(const [name,bytes] of reviewFiles){
        const response=await request(reviewPrefix+name,200,true);
        const actual=Buffer.from(await response.arrayBuffer());
        if(!actual.equals(bytes)||!response.headers.get('content-security-policy'))throw new Error('Review asset smoke mismatch: '+name);
      }
      for(const path of [reviewPrefix+'README.md',reviewPrefix+'package-manifest.json','/staging-packages/ux03-hf02-01-showcase-review-only/index.html','/docs/UX03/'])await (await request(path,404,true)).arrayBuffer();
      await (await request('/ux03/',200,true)).arrayBuffer();
    }
    console.log('Private staging access and review package startup smoke PASS; enabled='+enabled);
  }catch(error){console.error(error.message);server.close();process.exitCode=1;}
});
