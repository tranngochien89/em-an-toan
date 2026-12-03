import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseScenario,parseRichActivity,evaluateRichActivity,richRouteNext,verifyReleaseEntry,type RichActivity} from '../packages/content-sdk/src/index.ts';
import {start,answer} from '../packages/scenario-engine/src/index.ts';
const items=[{id:'a',label:'A'},{id:'b',label:'B'},{id:'c',label:'C'}];
const cases:{activity:RichActivity;correct:unknown;wrong:unknown}[]=[
 {activity:{kind:'G02',items,answer:['a','c']},correct:['c','a'],wrong:['a','a']},
 {activity:{kind:'G03',items,targets:items,answer:{a:'b',b:'c',c:'a'}},correct:{a:'b',b:'c',c:'a'},wrong:{a:'b'}},
 {activity:{kind:'G04',items,answer:['c','b','a']},correct:['c','b','a'],wrong:['a','b','c']},
 {activity:{kind:'G05',items,start:'a',goal:'c',edges:[['a','b'],['b','c'],['a','c']],checkpoints:['b'],answer:['a','b','c']},correct:['a','b','c'],wrong:['a','c']},
 {activity:{kind:'G06',items,answer:'b',reveal:'B'},correct:'b',wrong:'a'}
];
function fixture(activity:RichActivity){return {schemaVersion:2,id:'QA-002',revision:1,locale:'vi-VN',topic:'road-safety',grade:'primary-early',title:'Neutral fixture',objective:'QA',gameKind:activity.kind,status:'published',start:'n',sources:[{id:'SRC-QA',locator:'synthetic'}],nodes:[{id:'n',prompt:'Fixture',activity,options:[{id:'yes',label:'yes',feedback:'ok',correct:true,next:null},{id:'no',label:'no',feedback:'retry',correct:false,next:null}]}]}}
test('rich schema v2 and adapter results use shared validated data',()=>{
 for(const {activity,correct,wrong} of cases){const s=parseScenario(fixture(activity));assert.equal(s.schemaVersion,2);assert.equal(evaluateRichActivity(s.nodes[0]!.activity,correct),true);assert.equal(evaluateRichActivity(activity,wrong),false);assert.equal(answer(s,start(s),'no').session.complete,false);assert.equal(answer(s,start(s),'yes').session.complete,true)}
 assert.deepEqual(richRouteNext(cases[3]!.activity,['a']),['b','c']);assert.deepEqual(richRouteNext(cases[3]!.activity,['a','c']),[]);
});
test('published legacy rich metadata is rejected; v2 requires matching bounded payload',()=>{
 const raw=fixture(cases[0]!.activity),legacy={...raw,schemaVersion:1,nodes:raw.nodes.map(n=>({id:n.id,prompt:n.prompt,options:n.options}))};
 assert.throws(()=>parseScenario(legacy));assert.doesNotThrow(()=>parseScenario({...legacy,gameKind:'G01'}));
 for(const bad of [{...raw,gameKind:'G03'},{...raw,nodes:legacy.nodes},{...raw,gameKind:'G01'},{...raw,nodes:[{...raw.nodes[0],activity:{...cases[0]!.activity,html:'<script>'}}]},{...raw,nodes:[{...raw.nodes[0],options:[...raw.nodes[0]!.options,{id:'extra',label:'x',feedback:'x',correct:true,next:null}]}]}])assert.throws(()=>parseScenario(bad));
 assert.throws(()=>parseRichActivity({...cases[3]!.activity,answer:['a','c']}));
 assert.throws(()=>parseRichActivity({...cases[0]!.activity,items:[{id:'__proto__',label:'bad'},items[0]]}));
});
test('rich payload still requires hash, source and distinct reviews; no implicit promotion',()=>{
 const s=fixture(cases[0]!.activity),sha='a'.repeat(64),entry={id:s.id,revision:1,sha256:sha,reviews:['expert','pedagogy','rights'].map((role,i)=>({role,reviewerId:'qa-'+i,evidence:'synthetic only',revision:1,sha256:sha}))};
 const src=new Set(['SRC-QA']);assert.doesNotThrow(()=>verifyReleaseEntry(entry,s,sha,new Set(),src));assert.throws(()=>verifyReleaseEntry(entry,{...s,status:'draft'},sha,new Set(),src));assert.throws(()=>verifyReleaseEntry(entry,s,sha,new Set([s.id]),src));assert.throws(()=>verifyReleaseEntry(entry,s,'b'.repeat(64),new Set(),src));
});
