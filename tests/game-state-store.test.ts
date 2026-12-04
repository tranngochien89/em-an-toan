import {test} from 'node:test';
import assert from 'node:assert/strict';
import {GameStateStore} from '../packages/game-engine/src/index.ts';

type State=Readonly<{screen:string;count:number;items:readonly string[]}>;
type Action={type:'advance'}|{type:'reset'}|{type:'noop'};
const initial=():State=>({screen:'home',count:0,items:[]});
const reducer=(state:State,action:Action):State=>{
 if(action.type==='advance')return {...state,screen:'map',count:state.count+1,items:[...state.items,'visited']};
 if(action.type==='reset')return initial();
 return state;
};

test('state store delegates transitions to the supplied reducer and publishes only changed snapshots',()=>{
 const store=new GameStateStore(initial,reducer),updates:number[]=[];
 const unsubscribe=store.subscribe(()=>updates.push(store.getSnapshot().count));
 const first=store.getSnapshot();
 const next=store.dispatch({type:'advance'});
 assert.notEqual(next,first);assert.equal(next.screen,'map');assert.equal(next.count,1);
 assert.equal(store.dispatch({type:'noop'}),next);
 assert.deepEqual(updates,[1]);
 unsubscribe();unsubscribe();store.dispatch({type:'advance'});
 assert.deepEqual(updates,[1]);
});

test('initial and subsequent snapshots are deeply immutable plain data',()=>{
 const store=new GameStateStore(initial,reducer),initialSnapshot=store.getSnapshot();
 assert.equal(Object.isFrozen(initialSnapshot),true);assert.equal(Object.isFrozen(initialSnapshot.items),true);
 assert.throws(()=>{(initialSnapshot as {screen:string}).screen='tampered'},TypeError);
 const next=store.dispatch({type:'advance'});
 assert.equal(Object.isFrozen(next),true);assert.equal(Object.isFrozen(next.items),true);
 assert.throws(()=>{(next.items as string[]).push('tampered')},TypeError);
 assert.deepEqual(store.getSnapshot().items,['visited']);
});

test('safe reset delegates to the authoritative reducer and notifies once',()=>{
 const store=new GameStateStore(initial,reducer),seen:State[]=[];
 store.subscribe(()=>seen.push(store.getSnapshot()));store.dispatch({type:'advance'});
 const reset=store.reset({type:'reset'});
 assert.deepEqual(reset,initial());assert.equal(Object.isFrozen(reset),true);
 assert.deepEqual(seen.map(s=>s.screen),['map','home']);
});

test('invalid state object types are rejected instead of exposing mutable class instances',()=>{
 assert.throws(()=>new GameStateStore(()=>({now:new Date()}),()=>({now:new Date()})),/plain objects and arrays/);
});

test('subscriber failures are reported after remaining listeners receive the snapshot',()=>{
 const store=new GameStateStore(initial,reducer),calls:string[]=[];
 store.subscribe(()=>{calls.push('first');throw Error('observer fault')});
 store.subscribe(()=>calls.push('last'));
 assert.throws(()=>store.dispatch({type:'advance'}),/observer fault/);
 assert.equal(store.getSnapshot().count,1);
 assert.deepEqual(calls,['first','last']);
});

test('mutation attempts inside a reducer cannot alter the frozen prior snapshot',()=>{
 const bad=new GameStateStore(initial,(state:State)=>{(state as {count:number}).count=9;return state});
 assert.throws(()=>bad.dispatch({type:'advance'}),TypeError);
 assert.equal(bad.getSnapshot().count,0);
});
