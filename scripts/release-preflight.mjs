import {readFile,stat} from 'node:fs/promises';
import {assessRelease} from './release-preflight-core.mjs';
const root=new URL('../',import.meta.url);
const json=async path=>JSON.parse(await readFile(new URL(path,root),'utf8'));
const catalog=await json('apps/web/src/generated/catalog.json');
const bundle=await json('content/authoring/scenarios.json');
let evidence=null;
try{evidence=await json('docs/release/RELEASE-EVIDENCE.json')}catch(e){if(e.code!=='ENOENT')throw e}
const licenseFiles=await Promise.all(['LICENSE','content/LICENSE','docs/release/ATTRIBUTION.md'].map(async path=>{try{return {path,present:(await stat(new URL(path,root))).isFile()}}catch(e){if(e.code!=='ENOENT')throw e;return {path,present:false}}}));
const report=assessRelease({catalog,expectedIds:bundle.scenarios.map(s=>s.id),evidence,licenseFiles});
console.log(JSON.stringify(report,null,2));
if(report.status==='HOLD')process.exitCode=1;
