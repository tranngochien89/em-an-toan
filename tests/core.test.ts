import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseScenario} from '../packages/content-sdk/src/index.ts';
import {start,answer} from '../packages/scenario-engine/src/index.ts';
import {sameSet,sameOrder,move,matchPairs,toggle} from '../packages/game-engine/src/index.ts';
export const fixture = {
 schemaVersion:1,id:'DEMO-001',revision:1,locale:'vi-VN',topic:'water-safety',grade:'primary-early',title:'Hình học — mẫu kỹ thuật',objective:'Nhận dạng hình',gameKind:'G01',status:'draft',start:'n1',sources:[],
 nodes:[{id:'n1',prompt:'Chọn hình tròn.',options:[{id:'a',label:'Vuông',feedback:'Thử lại.',correct:false,next:null},{id:'b',label:'Tròn',feedback:'Đúng.',correct:true,next:'n2'}]},{id:'n2',prompt:'Chọn hình vuông.',options:[{id:'a',label:'Vuông',feedback:'Hoàn thành.',correct:true,next:null},{id:'b',label:'Tròn',feedback:'Thử lại.',correct:false,next:null}]}]
};
test('scenario: retry, correct branch and completion',()=>{const s=parseScenario(fixture);const initial=start(s);const bad=answer(s,initial,'a');assert.equal(bad.session.nodeId,'n1');assert.equal(bad.session.complete,false);const good=answer(s,bad.session,'b');assert.equal(good.session.nodeId,'n2');const end=answer(s,good.session,'a');assert.equal(end.session.complete,true);assert.equal(end.session.attempts,3);assert.throws(()=>answer(s,end.session,'a'));});
test('scenario: invalid option and revision mismatch',()=>{const s=parseScenario(fixture);assert.throws(()=>answer(s,start(s),'z'));assert.throws(()=>answer({...s,revision:2},start(s),'a'));});
test('schema: broken links, cycle and unreachable nodes rejected',()=>{for(const target of ['missing','n1',null]){const bad=structuredClone(fixture);bad.nodes[0]!.options[1]!.next=target;assert.throws(()=>parseScenario(bad));}});
test('schema: draft cannot advance on incorrect answer',()=>{const bad=structuredClone(fixture);bad.nodes[0]!.options[0]!.next='n2';assert.throws(()=>parseScenario(bad));});
test('set, order, move and match semantics',()=>{assert.equal(sameSet(['a','b'],['b','a']),true);assert.equal(sameSet(['a','b'],['a','a']),false);assert.equal(sameOrder(['a','b'],['b','a']),false);assert.deepEqual(move(['a','b'],1,-1),['b','a']);assert.deepEqual(move(['a','b'],0,-1),['a','b']);assert.deepEqual(toggle(['a'],'a'),[]);assert.equal(matchPairs({a:'b'},{a:'b'}),true);assert.equal(matchPairs({a:'b'},{a:'b',c:'d'}),false);});
