import {access,writeFile,readFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import ts from 'typescript';
import {parseScenario} from '../packages/content-sdk/src/index.ts';
import {MAX_PACK_BYTES,PACK_TTL,verifyPack} from '../apps/web/offline-reader/pack-core.js';
const out=new URL('../apps/web/out/',import.meta.url);
await access(new URL('index.html',out));await writeFile(new URL('.nojekyll',out),'');
const source=new URL('../apps/web/offline-reader/',import.meta.url),dest=new URL('offline/',out);
await mkdir(dest,{recursive:true});
const hash=createHash('sha256');
for(const file of ['index.html','reader.css','reader.js','pack-core.js']){
 const bytes=await readFile(new URL(file,source));hash.update(file).update(bytes);await writeFile(new URL(file,dest),bytes);
}
const sdk=await readFile(new URL('../packages/content-sdk/src/index.ts',import.meta.url),'utf8');
const js=ts.transpileModule(sdk,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext},reportDiagnostics:true});
if(js.diagnostics?.some(d=>d.category===ts.DiagnosticCategory.Error))throw new Error('Offline SDK transpile failed');
hash.update('content-sdk.js').update(js.outputText);await writeFile(new URL('content-sdk.js',dest),js.outputText);
const worker=await readFile(new URL('sw.js',source),'utf8');hash.update(worker);
await writeFile(new URL('sw.js',dest),worker.replace('__SHELL_HASH__',hash.digest('hex')));
const catalog=JSON.parse(await readFile(new URL('../apps/web/src/generated/catalog.json',import.meta.url),'utf8'));
const all=catalog.scenarios.map(parseScenario);
if(all.some(s=>s.status!=='published'))throw new Error('Draft in generated catalog');
const scenarios=all.filter(s=>s.gameKind==='G01'),text=JSON.stringify({schemaVersion:1,scenarios},null,2)+'\n',bytes=Buffer.byteLength(text);
if(bytes>MAX_PACK_BYTES)throw new Error('Offline pack budget exceeded');
const now=Date.now(),manifest={schemaVersion:1,issuedAt:new Date(now).toISOString(),expiresAt:new Date(now+PACK_TTL).toISOString(),sha256:createHash('sha256').update(text).digest('hex'),bytes,scenarioCount:scenarios.length,excludedCount:all.length-scenarios.length};
await verifyPack(text,manifest,parseScenario,now);
await writeFile(new URL('catalog.json',dest),text);await writeFile(new URL('manifest.json',dest),JSON.stringify(manifest,null,2)+'\n');
console.log('Prepared Pages export and isolated offline reader: '+scenarios.length+' approved-by-register G01 lesson(s); '+bytes+' bytes; no draft content.');
