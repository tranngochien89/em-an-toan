import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {assessRelease} from '../scripts/release-preflight-core.mjs';
const b=JSON.parse(await readFile(new URL('../content/authoring/scenarios.json',import.meta.url),'utf8')),expectedIds=b.scenarios.map(s=>s.id);
test('empty catalog, draft catalog and pending evidence cannot release',()=>{
 for(const scenarios of [[],b.scenarios,b.scenarios.map(s=>({...s,status:'published'}))]){
  const report=assessRelease({catalog:{schemaVersion:1,scenarios},expectedIds,evidence:null,licenseFiles:[{path:'LICENSE',present:false}]});
  assert.equal(report.status,'HOLD');assert.equal(report.automaticDeployAllowed,false);
 }
});
test('metadata never authorizes automatic deployment, even on synthetic complete pointers',async()=>{
 const evidence=JSON.parse(await readFile(new URL('../docs/release/RELEASE-EVIDENCE-TEMPLATE.json',import.meta.url),'utf8'));
 for(const k of Object.keys(evidence))if(k.endsWith('Ref'))evidence[k]='SYNTHETIC-TEST-ONLY';
 evidence.status='reviewed';evidence.technicalCommit='a'.repeat(40);
 const r=assessRelease({catalog:{schemaVersion:1,scenarios:expectedIds.map(id=>({id,status:'published'}))},expectedIds,evidence,licenseFiles:[{path:'LICENSE',present:true}]});
 assert.equal(r.status,'READY_FOR_MANUAL_REVIEW');assert.equal(r.automaticDeployAllowed,false);
});
