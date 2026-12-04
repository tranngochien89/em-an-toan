import {test} from 'node:test';
import assert from 'node:assert/strict';
import {TypedEventBus,type GameEngineEvents} from '../packages/game-engine/src/event-bus.ts';

test('typed engine events deliver only the declared in-memory payload to subscribers',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),received:GameEngineEvents['scene:will-enter'][]=[];
 const unsubscribe=bus.on('scene:will-enter',event=>received.push(event));
 bus.emit('scene:will-enter',{from:null,to:'S01'});
 assert.deepEqual(received,[{from:null,to:'S01'}]);
 assert.equal(bus.listenerCount('scene:will-enter'),1);
 unsubscribe();
 assert.equal(bus.listenerCount(),0);
});

test('scoped subscriptions dispose together and scope IDs may be reused after disposal',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),events:string[]=[],scope=bus.createScope('screen:S01');
 scope.on('scene:entered',event=>events.push(event.id));
 scope.on('asset:ready',event=>events.push(event.id));
 assert.throws(()=>bus.createScope('screen:S01'),/already active/);
 bus.emit('scene:entered',{id:'S01'});
 scope.dispose();scope.dispose();
 assert.equal(bus.listenerCount(),0);
 assert.throws(()=>scope.on('scene:entered',()=>{}),/disposed/);
 const next=bus.createScope('screen:S01');next.on('scene:entered',event=>events.push(event.id));
 bus.emit('scene:entered',{id:'S02'});
 assert.deepEqual(events,['S01','S02']);
});

test('unsubscribe is idempotent and duplicate listeners in one scope are registered only once',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),scope=bus.createScope('engine:map'),events:string[]=[];
 const listener=(event:GameEngineEvents['scene:entered'])=>events.push(event.id);
 const first=scope.on('scene:entered',listener),duplicate=scope.on('scene:entered',listener);
 assert.equal(first,duplicate);
 assert.equal(bus.listenerCount('scene:entered'),1);
 bus.emit('scene:entered',{id:'S04'});
 first();duplicate();
 bus.emit('scene:entered',{id:'S05'});
 assert.deepEqual(events,['S04']);
 assert.equal(bus.listenerCount(),0);
});

test('same handler may subscribe in separate scopes and disposal isolates scope lifetime',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),events:string[]=[],left=bus.createScope('left'),right=bus.createScope('right');
 const listener=(event:GameEngineEvents['scene:exited'])=>events.push(event.id);
 left.on('scene:exited',listener);right.on('scene:exited',listener);
 assert.equal(bus.listenerCount('scene:exited'),2);
 left.dispose();bus.emit('scene:exited',{id:'S01'});
 assert.deepEqual(events,['S01']);
 right.dispose();assert.equal(bus.listenerCount(),0);
});

test('emission uses a stable snapshot, skips unsubscribed callbacks and reports failures after delivery',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),events:string[]=[],scope=bus.createScope('dispatch');
 let removeLate=()=>{};
 scope.on('asset:ready',()=>{events.push('first');removeLate()});
 removeLate=scope.on('asset:ready',()=>events.push('removed'));
 scope.on('asset:ready',()=>{events.push('throws');throw Error('subscriber fault')});
 scope.on('asset:ready',()=>events.push('last'));
 assert.throws(()=>bus.emit('asset:ready',{id:'asset-1'}),/subscriber fault/);
 assert.deepEqual(events,['first','throws','last']);
});

test('clear removes global and scoped listeners without retaining event history',()=>{
 const bus=new TypedEventBus<GameEngineEvents>(),scope=bus.createScope('temporary'),events:string[]=[];
 bus.on('scene:entered',event=>events.push(event.id));scope.on('scene:entered',event=>events.push(event.id));
 bus.emit('scene:entered',{id:'S01'});bus.clear();bus.emit('scene:entered',{id:'S02'});
 assert.deepEqual(events,['S01','S01']);assert.equal(bus.listenerCount(),0);
});
