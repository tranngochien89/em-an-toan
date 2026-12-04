import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'staging-packages/ux03-hf02-01-showcase-review-only');
const expected = ['index.html', 'package-manifest.json', 'README.md', 'art/ch-an-turnaround.svg', 'art/ch-linh-turnaround.svg', 'art/ch-minh-turnaround.svg', 'art/ch-sao-turnaround.svg'];
const manifest = JSON.parse(await readFile(join(root, 'package-manifest.json'), 'utf8'));
const html = await readFile(join(root, 'index.html'), 'utf8');
const checks=[];
function check(name, ok, detail='') { checks.push({name,result:ok?'PASS':'FAIL',detail}); if(!ok) throw new Error(`${name}: ${detail}`); }
check('review-only authenticated staging flags', manifest.access==='AUTHENTICATED_STAGING_REQUIRED' && manifest.publicRelease===false && manifest.childFacing===false, JSON.stringify({access:manifest.access,publicRelease:manifest.publicRelease,childFacing:manifest.childFacing}));
check('no lesson or project documents in package manifest', manifest.containsDraftLessons===false && manifest.containsProjectDocumentation===false && manifest.files.length===6, JSON.stringify({draftLessons:manifest.containsDraftLessons,projectDocs:manifest.containsProjectDocumentation,fileCount:manifest.files.length}));
const diskFiles=[];
async function walk(dir, rel='') { for(const ent of await readdir(dir,{withFileTypes:true})){const name=rel?`${rel}/${ent.name}`:ent.name; if(ent.isDirectory()) await walk(join(dir,ent.name),name); else diskFiles.push(name);} }
await walk(root);
const allowlisted=[...expected,...(diskFiles.includes('verification-report.json')?['verification-report.json']:[])];
check('package contains only allowlisted files', allowlisted.slice().sort().join('|')===diskFiles.slice().sort().join('|'), diskFiles.join(', '));
for(const f of manifest.files){const bytes=await readFile(join(root,f.path)); const sha=createHash('sha256').update(bytes).digest('hex'); check(`sha256 ${f.path}`,sha===f.sha256,sha); check(`byte count ${f.path}`,bytes.length===f.bytes,String(bytes.length));}
check('showcase is marked review-only and noindex',html.includes('REVIEW-ONLY') && html.includes('noindex,nofollow'), 'review label and robots directive present');
check('showcase uses relative local artwork only',!/(?:src|href)=["']https?:\/\//i.test(html) && (html.match(/<img\b/g)||[]).length===4, '4 local images; no remote src/href');
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:360,height:900}}); const errors=[],network=[];
 page.on('pageerror',e=>errors.push(e.message)); page.on('request',r=>{if(new URL(r.url()).protocol!=='file:') network.push(r.url());});
 await page.goto(`file:///${join(root,'index.html').replaceAll('\\','/')}`,{waitUntil:'load'});
 check('offline showcase title', (await page.title()).includes('Character Bible'), await page.title());
 const images=await page.locator('article.card img').evaluateAll(xs=>xs.map(x=>({loaded:x.complete&&x.naturalWidth===1540&&x.naturalHeight===800,alt:x.alt}))); check('all four packaged SVGs render offline',images.length===4&&images.every(x=>x.loaded&&x.alt.length>30),JSON.stringify(images));
 for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900}); const m=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,cards:document.querySelectorAll('article.card').length}));check(`offline responsive ${width}px`,m.width===width&&m.scroll<=width&&m.cards===4,JSON.stringify(m));}
 check('no external network requests or page errors',network.length===0&&errors.length===0,JSON.stringify({network,errors}));
} finally { await browser.close(); }
const report={packageId:manifest.packageId,reviewOnly:true,checks,passed:checks.filter(x=>x.result==='PASS').length,failed:checks.filter(x=>x.result==='FAIL').length,browser:'Chromium '+browser.version(),offline:true};
await writeFile(join(root,'../../docs/UX03/design-review/HF02.01/evidence/showcase-package-check.json'),JSON.stringify(report,null,2)+'\n');
console.log(`Review-only showcase package PASS — ${report.passed}/${checks.length} checks.`);
