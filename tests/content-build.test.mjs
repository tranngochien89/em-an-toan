import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,copyFile,rm,access} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const out=['apps/web/src/generated/catalog.json','apps/api/generated/catalog.json'];
const scenario={schemaVersion:1,id:'QA-001',revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:'Synthetic geometry only',objective:'fixture',gameKind:'G01',status:'published',start:'a',sources:[{id:'SRC-QA',locator:'fixture only'}],nodes:[{id:'a',prompt:'Test',options:[{id:'ok',label:'A',feedback:'A',correct:true,next:null},{id:'bad',label:'B',feedback:'B',correct:false,next:null}]}]};
const make=async(t)=>{
 const root=await mkdtemp(join(tmpdir(),'eat-content-qa-'));t.after(()=>rm(root,{recursive:true,force:true}));
 const put=async(path,data)=>{const dest=join(root,path);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,typeof data==='string'?data:JSON.stringify(data)+'\n')};
 for(const path of ['scripts/build-content.mjs','packages/content-sdk/src/index.ts']){const dest=join(root,path);await mkdir(dirname(dest),{recursive:true});await copyFile(new URL('../'+path,import.meta.url),dest)}
 await put('package.json',{type:'module'});await put('content/published/README.md','Fixture directory');await put('content/drafts/DRAFT.json','NOT JSON: draft must not be read');
 const bytes=JSON.stringify(scenario)+'\n';const hash=createHash('sha256').update(bytes).digest('hex');
 const entry={id:scenario.id,revision:1,sha256:hash,reviews:['expert','pedagogy','rights'].map((role,i)=>({role,reviewerId:'qa-'+i,evidence:'synthetic',revision:1,sha256:hash}))};
 await put('content/published/QA-001@1.json',bytes);await put('content/release/allowlist.json',[entry]);await put('content/release/denylist.json',[]);await put('content/release/verified-sources.json',['SRC-QA']);
 const run=()=>spawnSync(process.execPath,[join(root,'scripts/build-content.mjs')],{encoding:'utf8',timeout:15000});
 const rejected=async()=>{const r=run();assert.notEqual(r.status,0,r.stdout);assert.equal(r.error,undefined);for(const p of out)await assert.rejects(access(join(root,p)))};
 return {root,put,run,rejected,entry};
};
test('content build emits identical catalogs, ignores drafts and removes stale output on revocation',async t=>{
 const f=await make(t);const r=f.run();assert.equal(r.status,0,r.stderr);
 const a=await readFile(join(f.root,out[0]),'utf8'),b=await readFile(join(f.root,out[1]),'utf8');
 assert.equal(a,b);assert.deepEqual(JSON.parse(a),{schemaVersion:1,scenarios:[scenario]});
 await f.put('content/release/denylist.json',['QA-001@1']);await f.rejected();
});
test('content build rejects missing allowlist, tampering, missing source and unlisted file',async t=>{
 const f=await make(t);
 await f.put('content/release/allowlist.json',[]);await f.rejected();
 await f.put('content/release/allowlist.json',[f.entry]);
 await f.put('content/published/QA-001@1.json',{...scenario,title:'tampered'});await f.rejected();
 await f.put('content/published/QA-001@1.json',JSON.stringify(scenario)+'\n');
 await f.put('content/release/verified-sources.json',[]);await f.rejected();
 await f.put('content/release/verified-sources.json',['SRC-QA']);
 await f.put('content/published/QA-999@1.json',scenario);await f.rejected();
});
test('content build rejects allowlist references to missing file',async t=>{
 const f=await make(t);await rm(join(f.root,'content/published/QA-001@1.json'));await f.rejected();
});
