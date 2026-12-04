import { createServer } from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import { stat, realpath } from 'node:fs/promises';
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
server.listen(Number(process.env.PORT || 3000),'0.0.0.0',()=>console.log('Private staging server listening; enabled='+enabled));
