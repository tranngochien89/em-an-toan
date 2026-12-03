import {readFile,stat,access,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const out=new URL('../apps/web/out/',import.meta.url);
const root=fileURLToPath(out);
const html=await readFile(new URL('index.html',out),'utf8');
assert.match(html,/Em An Toàn/);assert.match(html,/noindex/);
const base=process.env.EAT_BASE_PATH||'';
assert.ok(!base||/^\/[a-zA-Z0-9_-]+$/.test(base),'Invalid base path');
assert.ok(html.includes(base+'/_next/static/'),'Missing Next.js asset path');
assert.ok((await stat(new URL('.nojekyll',out))).isFile(),'Missing .nojekyll');
const uxHtml=await readFile(new URL('ux02/index.html',out),'utf8');assert.match(uxHtml,/Cuộc phiêu lưu quanh em/);assert.match(uxHtml,/Bản duyệt UX02 dành cho người lớn/);assert.match(uxHtml,/noindex/);assert.ok(html.includes(base+'/ux02/'),'Missing UX02 entry');
const manifest=JSON.parse(await readFile(new URL('manifest.webmanifest',out),'utf8'));
assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');
await readFile(new URL('sw.js',out));
const origin='https://example.invalid';
const baseUrl=origin+base+'/';
const refs=[...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m=>m[1]);
const assetRefs=refs.filter(ref=>ref.includes('/_next/')||ref.endsWith('/manifest.webmanifest'));
assert.ok(assetRefs.length>0,'No exported asset references');
for(const ref of [...new Set(assetRefs),...manifest.icons.map(icon=>icon.src)]){
 const url=new URL(ref,baseUrl);
 assert.equal(url.origin,origin,'Unexpected external asset');
 assert.ok(url.pathname.startsWith(base+'/'),'Asset outside Pages base path: '+ref);
 const path=resolve(root,decodeURIComponent(url.pathname.slice(base.length+1)));
 assert.ok(path.startsWith(root.endsWith(sep)?root:root+sep),'Asset outside export');
 assert.ok((await stat(path)).isFile(),'Missing asset: '+ref);
}
const pack=JSON.parse(await readFile(new URL('../apps/web/src/generated/catalog.json',import.meta.url),'utf8'));
assert.ok(Array.isArray(pack.scenarios)&&pack.scenarios.every(s=>s.status==='published'));
const api=JSON.parse(await readFile(new URL('../apps/api/generated/catalog.json',import.meta.url),'utf8'));
assert.deepEqual(api,pack);
console.log('Static export checks PASS: Pages marker, base path, '+new Set(assetRefs).size+' linked assets, manifest and matching catalogs.');

const {parseScenario}=await import('../packages/content-sdk/src/index.ts');
const {verifyPack}=await import('../apps/web/offline-reader/pack-core.js');
const offlineManifest=JSON.parse(await readFile(new URL('offline/manifest.json',out),'utf8'));
const offline=await verifyPack(await readFile(new URL('offline/catalog.json',out),'utf8'),offlineManifest,parseScenario);
assert.deepEqual(offline.scenarios,pack.scenarios);
assert.equal(offlineManifest.excludedCount,pack.scenarios.length-offline.scenarios.length);
const {gzipSync}=await import('node:zlib');
let initialBytes=gzipSync(html).length;
for(const ref of new Set(assetRefs)){const url=new URL(ref,baseUrl);initialBytes+=gzipSync(await readFile(resolve(root,decodeURIComponent(url.pathname.slice(base.length+1))))).length}
assert.ok(initialBytes<=2*1024*1024,'Initial compressed asset budget exceeded');
let shellBytes=0;
for(const f of ['index.html','reader.css','reader.js','pack-core.js','content-sdk.js','sw.js'])shellBytes+=(await stat(new URL('offline/'+f,out))).size;
assert.ok(shellBytes<=512*1024,'Offline shell budget exceeded');
for(const p of ['content/authoring','content/drafts','.eat-review','docs/UX02','references'])await assert.rejects(access(new URL(p,out)));
const reviewName=/(?:^|\/)(?:review-index\.html|REVIEW-REQUESTS\.json|(?:WATER|FIRE|PERSONAL|ROAD)-\d{3}@\d+\.(?:html|runtime-draft\.json|narration-draft\.json))$/i;
for(const entry of await readdir(out,{recursive:true}))assert.ok(!reviewName.test(entry.replaceAll('\\','/')),'Draft review packet exported: '+entry);
console.log('Offline pack and draft isolation PASS; initial linked gzip bytes '+initialBytes+'; offline shell bytes '+shellBytes+'; pack bytes '+offlineManifest.bytes+'.');

const artManifest=JSON.parse(await readFile(new URL('../docs/UX02/SCENE-ART-MANIFEST.json',import.meta.url),'utf8'));
const {createHash}=await import('node:crypto');
let paintedBytes=0;
for(const asset of artManifest.assets){assert.match(asset.file,/^[a-z]+\.webp$/);const bytes=await readFile(new URL('ux02-art/'+asset.file,out));assert.equal(bytes.length,asset.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);paintedBytes+=bytes.length}
assert.ok(paintedBytes<450*1024,'UX02 scenery budget exceeded');console.log('UX02 painted scenery PASS: '+artManifest.assets.length+' assets, '+paintedBytes+' bytes, exact hashes.');

const characterManifest=JSON.parse(await readFile(new URL('../docs/UX02/CHARACTER-ART-MANIFEST.json',import.meta.url),'utf8'));
assert.deepEqual(characterManifest.assets.map(a=>a.file).sort(),['an.webp','linh.webp','minh.webp','star.webp']);
let characterBytes=0;
for(const asset of characterManifest.assets){const bytes=await readFile(new URL('ux02-art/characters/'+asset.file,out));assert.equal(bytes.length,asset.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256);characterBytes+=bytes.length}
assert.ok(characterBytes<=100*1024,'UX02 character sprite budget exceeded');assert.ok(characterBytes+paintedBytes<=550*1024,'UX02 total image budget exceeded');
const uxRefs=[...new Set([...uxHtml.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(ref=>ref.includes('/_next/')||ref.endsWith('/manifest.webmanifest')))];
let uxInitial=gzipSync(uxHtml).length;
for(const ref of uxRefs){const url=new URL(ref,baseUrl);assert.equal(url.origin,origin);assert.ok(url.pathname.startsWith(base+'/'));const path=resolve(root,decodeURIComponent(url.pathname.slice(base.length+1)));assert.ok(path.startsWith(root.endsWith(sep)?root:root+sep));uxInitial+=gzipSync(await readFile(path)).length}
assert.ok(uxInitial+paintedBytes+characterBytes<=2*1024*1024,'UX02 linked gzip + total image budget exceeded');
console.log('UX02 character sprites PASS: '+characterBytes+' bytes; full imagery '+(characterBytes+paintedBytes)+' bytes; UX02 linked gzip + image budget '+(uxInitial+paintedBytes+characterBytes)+' bytes.');

const ux3Html=await readFile(new URL('ux03/index.html',out),'utf8');
const ux3Show=await readFile(new URL('ux03/showcase/index.html',out),'utf8');
assert.match(ux3Html,/Bản duyệt UX03 dành cho người lớn/);assert.match(ux3Html,/noindex/);assert.match(ux3Show,/Game Asset Library/);assert.match(ux3Show,/noindex/);assert.ok(html.includes(base+'/ux03/'));
const ux3Registry=JSON.parse(await readFile(new URL('../apps/web/src/lib/ux03-assets.json',import.meta.url),'utf8'));
assert.equal(ux3Registry.assets.length,9);assert.equal(new Set(ux3Registry.assets.map(a=>a.id)).size,9);assert.equal(ux3Registry.vectorObjects.length,12);
let ux3ArtBytes=0;
for(const a of ux3Registry.assets){assert.match(a.path,/^ux0[23]-art\/(?:characters\/)?[a-z-]+\.webp$/);const bytes=await readFile(new URL(a.path,out));assert.equal(bytes.length,a.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),a.sha256);assert.equal(a.rightsReview,'pending');ux3ArtBytes+=bytes.length}
const ux3Refs=[...new Set([...ux3Html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(ref=>ref.includes('/_next/')||ref.endsWith('/manifest.webmanifest')))];let ux3Initial=gzipSync(ux3Html).length;
for(const ref of ux3Refs){const url=new URL(ref,baseUrl);assert.equal(url.origin,origin);assert.ok(url.pathname.startsWith(base+'/'));const path=resolve(root,decodeURIComponent(url.pathname.slice(base.length+1)));assert.ok(path.startsWith(root.endsWith(sep)?root:root+sep));ux3Initial+=gzipSync(await readFile(path)).length}
assert.ok(ux3ArtBytes<=700*1024,'UX03 artwork budget exceeded');assert.ok(ux3Initial+ux3ArtBytes<=2*1024*1024,'UX03 initial linked gzip plus all art budget exceeded');await assert.rejects(access(new URL('docs/UX03',out)));
console.log('UX03 asset registry and boundary PASS: '+ux3Registry.assets.length+' WebP, '+ux3Registry.vectorObjects.length+' SVG object kinds; '+ux3ArtBytes+' bytes artwork; '+(ux3Initial+ux3ArtBytes)+' bytes linked gzip + art.');
