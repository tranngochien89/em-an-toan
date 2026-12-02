import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseScenario,verifyReleaseEntry} from '../packages/content-sdk/src/index.ts';
import {start,answer} from '../packages/scenario-engine/src/index.ts';
import {move,sameSet,matchPairs} from '../packages/game-engine/src/index.ts';
const raw={schemaVersion:1,id:'QA-001',revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:'Hình học fixture',objective:'Chỉ thử kỹ thuật',gameKind:'G01',status:'published',start:'a',sources:[{id:'SRC-TEST',locator:'fixture'}],nodes:[{id:'a',prompt:'Test',options:[{id:'ok',label:'A',feedback:'A',correct:true,next:null},{id:'bad',label:'B',feedback:'B',correct:false,next:null}]}]};
const hash='a'.repeat(64);
const entry={id:raw.id,revision:1,sha256:hash,reviews:['expert','pedagogy','rights'].map((role,i)=>({role,reviewerId:'reviewer-'+i,evidence:'synthetic only',revision:1,sha256:hash}))};
test('DB and content identity bounds agree',()=>{
 for(const revision of [0,-1,1.5,4294967296,Number.MAX_SAFE_INTEGER])assert.throws(()=>parseScenario({...raw,revision}));
 assert.doesNotThrow(()=>parseScenario({...raw,revision:4294967295}));
 assert.throws(()=>parseScenario({...raw,id:'A'.repeat(77)+'-001'}));
 assert.doesNotThrow(()=>parseScenario({...raw,id:'A'.repeat(76)+'-001'}));
});
test('direct release verification rejects malformed sources and case-only reviewer duplicates',()=>{
 const verified=new Set(['SRC-TEST']);const denied=new Set<string>();
 assert.throws(()=>verifyReleaseEntry(entry,{...raw,sources:[]},hash,denied,verified));
 const duplicate=structuredClone(entry);duplicate.reviews[0]!.reviewerId='Reviewer';duplicate.reviews[1]!.reviewerId='reviewer';
 assert.throws(()=>verifyReleaseEntry(duplicate,raw,hash,denied,verified));
 assert.throws(()=>verifyReleaseEntry({...entry,extra:true},raw,hash,denied,verified));
});
test('schema rejects malformed options, duplicate IDs and unsafe graph',()=>{
 for(const bad of [
  {...raw,unknown:true},
  {...raw,sources:[raw.sources[0],raw.sources[0]]},
  {...raw,nodes:[{...raw.nodes[0],options:[raw.nodes[0]!.options[0],raw.nodes[0]!.options[0]]}]},
  {...raw,nodes:[{...raw.nodes[0],options:[{...raw.nodes[0]!.options[0],correct:false},raw.nodes[0]!.options[1]]}]}
 ])assert.throws(()=>parseScenario(bad));
});
test('scenario attempts are bounded and wrong choices never progress',()=>{
 const s=parseScenario(raw),initial=start(s);
 for(const attempts of [-1,1.5,Number.MAX_SAFE_INTEGER,Infinity])assert.throws(()=>answer(s,{...initial,attempts},'ok'));
 const wrong=answer(s,initial,'bad');assert.equal(wrong.session.complete,false);assert.equal(wrong.session.nodeId,initial.nodeId);
 const right=answer(s,wrong.session,'ok');assert.equal(right.session.attempts,2);assert.equal(right.session.complete,true);
});
test('game helpers reject invalid motion and duplicate set values',()=>{
 const a=['a','b'];assert.deepEqual(move(a,0,0 as 1),a);assert.deepEqual(move(a,0,2 as 1),a);assert.deepEqual(move(a,0,1),['b','a']);assert.deepEqual(a,['a','b']);
 assert.equal(sameSet(['a','a'],['a','a']),false);assert.equal(matchPairs({a:'b'},Object.create({a:'b'})),false);
});
