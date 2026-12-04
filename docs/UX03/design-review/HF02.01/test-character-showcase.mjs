import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here=dirname(fileURLToPath(import.meta.url));
const reportDir=join(here,'evidence');
await mkdir(reportDir,{recursive:true});
const browser=await chromium.launch({headless:true});
const checks=[];
function check(name,ok,detail=''){checks.push({name,result:ok?'PASS':'FAIL',detail});if(!ok)throw new Error(`${name}: ${detail}`)}
try{
  const page=await browser.newPage({deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const file='file:///'+join(here,'showcase.html').replaceAll('\\','/');
  await page.goto(file,{waitUntil:'load'});
  check('review title',await page.title()==='HF02.01 · Character Bible · Review nội bộ',await page.title());
  check('four roster cards',await page.locator('article.card').count()===4,String(await page.locator('article.card').count()));
  const imageState=await page.locator('article.card img').evaluateAll(xs=>xs.map(x=>({alt:x.alt,loaded:x.complete&&x.naturalWidth===1540&&x.naturalHeight===800,w:x.naturalWidth,h:x.naturalHeight})));
  check('all four SVGs load at authored dimensions',imageState.length===4&&imageState.every(x=>x.loaded),JSON.stringify(imageState));
  check('every art image has a useful text alternative',imageState.every(x=>x.alt.length>35),imageState.map(x=>x.alt).join(' | '));
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    const metrics=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,cards:document.querySelectorAll('article.card').length,visible:[...document.querySelectorAll('article.card')].every(x=>x.getBoundingClientRect().width>0)}));
    check(`responsive layout ${width}px`,metrics.scroll<=metrics.width&&metrics.cards===4&&metrics.visible,JSON.stringify(metrics));
    if(width===360)await page.screenshot({path:join(reportDir,'showcase-mobile-360.png'),fullPage:true});
    if(width===1440)await page.screenshot({path:join(reportDir,'showcase-desktop-1440.png'),fullPage:true});
  }
  check('no browser page errors',errors.length===0,errors.join('; '));
  const browserVersion=browser.version();
  const manifest=JSON.parse(await (await import('node:fs/promises')).readFile(join(here,'character-asset-manifest.json'),'utf8'));
  const report={taskId:'EAT-UX03-HF02.01',reviewOnly:true,browser:'Chromium '+browserVersion,viewportWidths:[360,390,768,1440],checks,passed:checks.filter(c=>c.result==='PASS').length,failed:checks.filter(c=>c.result==='FAIL').length,assetsSha256:Object.fromEntries(manifest.newAssets.map(a=>[a.id,a.sha256])),screenshots:['showcase-mobile-360.png','showcase-desktop-1440.png']};
  await writeFile(join(reportDir,'showcase-browser-check.json'),JSON.stringify(report,null,2)+'\n');
  console.log(`Character showcase PASS — ${report.passed}/${checks.length} checks; ${report.screenshots.join(', ')}`);
}finally{await browser.close()}
