import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=dirname(fileURLToPath(import.meta.url));
const browser=await chromium.launch({headless:true});
const evidence={testedAt:new Date().toISOString(),browser:'Playwright Chromium',offline:true,viewports:[],packages:[],externalRequests:[],screenshots:[]};
try{
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  page.on('request',req=>{if(!req.url().startsWith('file:')&&!req.url().startsWith('data:'))evidence.externalRequests.push(req.url());});
  const showcase=resolve(root,'showcase.html');
  await page.goto(`file:///${showcase.replaceAll('\\','/')}`);
  await page.locator('article.card').first().waitFor();
  const cardCount=await page.locator('article.card').count();
  if(cardCount!==12)throw new Error(`expected 12 cards; got ${cardCount}`);
  const imageResults=await page.locator('article.card img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,complete:i.complete,naturalWidth:i.naturalWidth,src:i.getAttribute('src')})));
  if(imageResults.some(i=>!i.alt||!i.complete||i.naturalWidth<512))throw new Error(`missing alt or image failed: ${JSON.stringify(imageResults.filter(i=>!i.alt||!i.complete||i.naturalWidth<512))}`);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:1000}); await page.waitForTimeout(50);
    const layout=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth,cols:getComputedStyle(document.querySelector('.grid')).gridTemplateColumns}));
    if(layout.scroll>layout.viewport)throw new Error(`horizontal overflow at ${width}px: ${JSON.stringify(layout)}`);
    evidence.viewports.push({width,...layout});
  }
  await page.setViewportSize({width:1440,height:1000});
  const shot=resolve(root,'evidence/hf02-02-character-showcase.png');
  await mkdir(dirname(shot),{recursive:true});
  await page.screenshot({path:shot,fullPage:true}); evidence.screenshots.push('evidence/hf02-02-character-showcase.png');
  evidence.packages.push({name:'showcase',cards:cardCount,images:imageResults.length,allImagesLoaded:true});
  for(const [name,count] of [['group-a-learners',4],['group-b-learners',4],['group-c-supporters',4],['complete-set',12]]){
    const pkg=resolve(root,`review-only-packages/${name}/index.html`);
    await page.goto(`file:///${pkg.replaceAll('\\','/')}`);
    const cards=await page.locator('article.card').count();
    const imgs=await page.locator('article.card img').evaluateAll(items=>items.map(i=>({alt:i.alt,complete:i.complete,naturalWidth:i.naturalWidth})));
    if(cards!==count||imgs.some(i=>!i.alt||!i.complete||i.naturalWidth<512))throw new Error(`${name} offline package failed; cards=${cards}`);
    evidence.packages.push({name,cards,images:imgs.length,allImagesLoaded:true});
  }
  if(evidence.externalRequests.length)throw new Error(`external request detected: ${evidence.externalRequests.join(', ')}`);
  await writeFile(resolve(root,'evidence/showcase-browser-check.json'),`${JSON.stringify(evidence,null,2)}\n`);
  console.log(JSON.stringify({status:'PASS',cards:cardCount,viewports:evidence.viewports.map(v=>v.width),offlinePackages:evidence.packages.length,screenshot:evidence.screenshots[0],externalRequests:0}));
}finally{await browser.close();}
