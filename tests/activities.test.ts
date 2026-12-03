import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseActivity,evaluateActivity} from '../packages/game-engine/src/index.ts';
const items=[{id:'a',label:'A',icon:'A'},{id:'b',label:'B',icon:'B'}],base={id:'qa',title:'Neutral fixture',prompt:'Pick',explanation:'Fixture only',items};
test('six data-driven adapter mechanisms',()=>{
 const cases=[
  [{...base,kind:'G01',answer:'a'},'a','b'],
  [{...base,kind:'G02',answer:['a','b']},['b','a'],['a','a']],
  [{...base,kind:'G03',targets:items,answer:{a:'b',b:'a'}},{a:'b',b:'a'},{a:'b'}],
  [{...base,kind:'G04',answer:['b','a']},['b','a'],['a','b']],
  [{...base,kind:'G05',answer:'b'},'b','a'],
  [{...base,kind:'G06',answer:'a',reveal:'A'},'a','b']
 ] as const;
 for(const [activity,right,wrong] of cases){assert.doesNotThrow(()=>parseActivity(activity));assert.equal(evaluateActivity(activity,right),true);assert.equal(evaluateActivity(activity,wrong),false)}
});
test('malformed adapters fail closed',()=>{
 for(const a of [{...base,kind:'G02',answer:['a','a']},{...base,kind:'G04',answer:['a']},{...base,kind:'G01',answer:'missing'},{...base,kind:'G03',targets:items,answer:{a:'b'}},{...base,kind:'G06',answer:'a'},{...base,kind:'G05',answer:'a',html:'<script>'},{...base,kind:'G01',items:[items[0],items[0]],answer:'a'}])assert.throws(()=>parseActivity(a));
});
