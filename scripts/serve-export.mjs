// Loopback-only test server for the exact static export; not a production host.
import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../apps/web/out/',import.meta.url));
const base=process.env.EAT_BASE_PATH||'';
if(base&&!/^\/[a-zA-Z0-9_-]+$/.test(base))throw new Error('Invalid base path');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.png':'image/png','.woff2':'font/woff2','.woff':'font/woff'};
const port=Number(process.env.EAT_EXPORT_PORT||'3002');
if(!Number.isInteger(port)||port<1||port>65535)throw new Error('Invalid port');
await stat(resolve(root,'index.html'));
createServer(async(req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method||'')){res.writeHead(405);res.end();return;}
  const url=new URL(req.url||'/','http://127.0.0.1');
  if(url.pathname===base&&base){res.writeHead(308,{Location:base+'/'});res.end();return;}
  if(!url.pathname.startsWith(base+'/')){res.writeHead(404);res.end();return;}
  const relative=decodeURIComponent(url.pathname.slice(base.length+1));
  if(relative.includes('\\')||relative.includes('\0')||relative.split('/').includes('..')){res.writeHead(400);res.end();return;}
  let file=resolve(root,relative||'index.html');
  const prefix=root.endsWith(sep)?root:root+sep;
  if(file!==root&&!file.startsWith(prefix)){res.writeHead(403);res.end();return;}
  if((await stat(file)).isDirectory())file=resolve(file,'index.html');
  if(!(await stat(file)).isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
  if(req.method==='HEAD'){res.end();return;}
  const stream=createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
}).listen(port,'127.0.0.1',()=>console.log('Static candidate: http://127.0.0.1:'+port+base+'/'));
