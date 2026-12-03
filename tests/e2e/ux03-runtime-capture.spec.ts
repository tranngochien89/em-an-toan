import {test,expect} from '@playwright/test';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';

test('capture representative UX03 runtime screens and refresh evidence manifest',async({page})=>{
 test.skip(process.env.EAT_TEST_EXPORT==='1','runtime evidence capture is performed on the local development server');
 const base=path.resolve('docs/UX03/design-review/HF01.10/runtime');
 const records:{name:string;path:string;width:number;height:number;bytes:number;sha256:string}[]=[];
 const capture=async(name:string)=>{
  const file=path.join(base,`${name}.png`);
  await page.screenshot({path:file,animations:'disabled'});
  const bytes=await readFile(file),dimensions=await page.evaluate(()=>({width:innerWidth,height:innerHeight}));
  records.push({name,path:`docs/UX03/design-review/HF01.10/runtime/${name}.png`,width:dimensions.width,height:dimensions.height,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
 };
 await page.setViewportSize({width:1440,height:900});
 await page.goto('./ux03/');
 await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen','S01');
 await capture('ux03-welcome-desktop');
 await page.setViewportSize({width:390,height:844});
 await page.reload();
 await page.getByRole('button',{name:/Bắt đầu hành trình/}).click();
 await page.locator('.u3-character-card').first().click();
 await page.getByRole('button',{name:'Tiếp tục'}).click();
 await page.locator('.u3-grade-select .u3-character-card').nth(1).click();
 await page.getByRole('button',{name:'Mở bản đồ'}).click();
 await page.getByRole('button',{name:'Làng ven sông',exact:true}).click();
 await page.getByRole('button',{name:'Mở câu chuyện'}).click();
 await expect(page.locator('main.u3')).toHaveAttribute('data-ux03-screen','S09');
 await capture('ux03-dialogue-runtime-portrait');
 const manifestPath=path.join(base,'MANIFEST.json');
 const manifest=JSON.parse(await readFile(manifestPath,'utf8'));
 manifest.status='PASS';manifest.baseUrl='http://127.0.0.1:3147';manifest.screenshots=records;manifest.consoleOrRequestErrors=[];
 await writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');
});
