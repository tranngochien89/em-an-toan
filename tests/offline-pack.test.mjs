import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parseScenario} from '../packages/content-sdk/src/index.ts';
import {PACK_TTL,validateManifest,verifyPack,sameManifest} from '../apps/web/offline-reader/pack-core.js';
const now=Date.parse('2026-12-03T00:00:00.000Z');
const s={schemaVersion:1,id:'QA-001',revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:'Synthetic only',objective:'Fixture',gameKind:'G01',status:'published',start:'a',sources:[{id:'SRC-QA',locator:'fixture'}],nodes:[{id:'a',prompt:'Pick',options:[{id:'a',label:'A',feedback:'A',correct:true,next:null},{id:'b',label:'B',feedback:'B',correct:false,next:null}]}]};
function make(scenarios){const text=JSON.stringify({schemaVersion:1,scenarios});return {text,manifest:{schemaVersion:1,issuedAt:new Date(now).toISOString(),expiresAt:new Date(now+PACK_TTL).toISOString(),sha256:createHash('sha256').update(text).digest('hex'),bytes:Buffer.byteLength(text),scenarioCount:scenarios.length,excludedCount:0}}}
test('offline integrity, empty and synthetic approved-only G01 pack',async()=>{
 for(const items of [[],[s]]){const {text,manifest}=make(items);assert.deepEqual(await verifyPack(text,manifest,parseScenario,now),{schemaVersion:1,scenarios:items});assert.equal(sameManifest(manifest,{...manifest}),true)}
 const {text,manifest}=make([s]);
 await assert.rejects(verifyPack(text.replace('Synthetic','Modified!'),manifest,parseScenario,now));
 assert.equal(sameManifest(manifest,{...manifest,sha256:'b'.repeat(64)}),false);
 assert.throws(()=>validateManifest(manifest,now+PACK_TTL));
 assert.throws(()=>validateManifest({...manifest,expiresAt:new Date(now+PACK_TTL+1).toISOString()},now));
 assert.throws(()=>validateManifest(manifest,now-3600000));
});
test('offline pack rejects drafts, unsupported adapters, duplicate IDs and bad manifests',async()=>{
 for(const rows of [[{...s,status:'draft'}],[{...s,gameKind:'G02'}],[s,s]]){const {text,manifest}=make(rows);await assert.rejects(verifyPack(text,manifest,parseScenario,now))}
 const {text,manifest}=make([s]);await assert.rejects(verifyPack(text,{...manifest,scenarioCount:0},parseScenario,now));assert.throws(()=>validateManifest({...manifest,bytes:3000000},now));
});
