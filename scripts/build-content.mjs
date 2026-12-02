import { readFile, readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseScenario, verifyReleaseEntry } from '../packages/content-sdk/src/index.ts';
const root = fileURLToPath(new URL('..',import.meta.url));
const json = async file=>JSON.parse(await readFile(resolve(root,file),'utf8'));
const uniqueStrings=(value,label)=>{
  if(!Array.isArray(value)||value.some(x=>typeof x!=='string'||!x.trim())||new Set(value).size!==value.length)throw new Error('Invalid '+label);
  return new Set(value);
};
const outputs=['apps/web/src/generated/catalog.json','apps/api/generated/catalog.json'];
// Fail closed: a rejected rebuild must not leave a previously generated catalog usable.
for(const path of outputs)await rm(resolve(root,path),{force:true});
try {
const allow = await json('content/release/allowlist.json');
const denied = uniqueStrings(await json('content/release/denylist.json'),'denylist');
const sourceIds = uniqueStrings(await json('content/release/verified-sources.json'),'verified sources');
if(!Array.isArray(allow))throw new Error('Invalid allowlist');
const entries=new Map();
for(const entry of allow){if(!entry||typeof entry.id!=='string'||!Number.isSafeInteger(entry.revision))throw new Error('Invalid entry');const key=entry.id+'@'+entry.revision;if(entries.has(key))throw new Error('Duplicate allowlist entry');entries.set(key,entry);}
const directory=resolve(root,'content/published');
const pack=[]; const used=new Set(); const seenIds=new Set();
for(const file of (await readdir(directory,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  if(file.name==='README.md'&&file.isFile())continue;
  if(!file.isFile()||!file.name.endsWith('.json'))throw new Error('Unexpected published file: '+file.name);
  const bytes=await readFile(resolve(directory,file.name));
  const scenario=parseScenario(JSON.parse(bytes.toString('utf8')));
  const key=scenario.id+'@'+scenario.revision;
  if(file.name!==key+'.json'||used.has(key)||seenIds.has(scenario.id)||!entries.has(key))throw new Error('Unlisted, duplicate or incorrectly named content: '+file.name);
  verifyReleaseEntry(entries.get(key),scenario,createHash('sha256').update(bytes).digest('hex'),denied,sourceIds);
  used.add(key);seenIds.add(scenario.id);pack.push(scenario);
}
if(used.size!==entries.size)throw new Error('Allowlist references missing content');
const output=JSON.stringify({schemaVersion:1,scenarios:pack},null,2)+'\n';
for(const path of outputs){
 const dest=resolve(root,path);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,output,'utf8');
}
console.log('Content gate PASS: '+pack.length+' approved-by-register scenario(s); human review evidence still required.');
}catch(error){
 for(const path of outputs)await rm(resolve(root,path),{force:true});
 throw error;
}
