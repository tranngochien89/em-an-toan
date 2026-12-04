import {test} from 'node:test';
import assert from 'node:assert/strict';
import {UX03SceneManager} from '../apps/web/src/lib/ux03-scene-manager.ts';

test('UX03 scene registry transitions deterministically and cleans the prior scene before entry',()=>{
 const manager=new UX03SceneManager<{screen:string}>(),events:string[]=[];
 manager.register('S01',{enter:c=>{events.push(`enter:${c.screen}`);return()=>events.push(`cleanup:${c.screen}`)},exit:c=>events.push(`exit:${c.screen}`)});
 manager.register('S04',{enter:c=>{events.push(`enter:${c.screen}`);return()=>events.push(`cleanup:${c.screen}`)},exit:c=>events.push(`exit:${c.screen}`)});
 assert.equal(manager.transition('S01',{screen:'S01'}),true);
 assert.equal(manager.currentId,'S01');
 assert.equal(manager.transition('S01',{screen:'S01'}),false);
 assert.equal(manager.transition('S04',{screen:'S04'}),true);
 assert.equal(manager.currentId,'S04');
 assert.deepEqual(events,['enter:S01','cleanup:S01','exit:S01','enter:S04']);
 manager.destroy();
 assert.deepEqual(events,['enter:S01','cleanup:S01','exit:S01','enter:S04','cleanup:S04','exit:S04']);
});

test('UX03 scene registry rejects invalid registration and unknown transitions without losing the active scene',()=>{
 const manager=new UX03SceneManager<void>();manager.register('map',{enter:()=>{}});
 assert.throws(()=>manager.register('map',{enter:()=>{}}),/already registered/);
 assert.throws(()=>manager.register(' ',{enter:()=>{}}),/must not be empty/);
 manager.transition('map',undefined);
 assert.throws(()=>manager.transition('missing',undefined),/Unknown scene/);
 assert.equal(manager.currentId,'map');
});

test('UX03 failed scene entry rolls back and disposal is idempotent',()=>{
 const events:string[]=[],manager=new UX03SceneManager<void>();
 manager.register('map',{enter:()=>{events.push('map:enter');return()=>events.push('map:cleanup')},exit:()=>events.push('map:exit')});
 manager.register('broken',{enter:()=>{events.push('broken:enter');throw Error('load failed')},exit:()=>events.push('broken:rollback')});
 manager.transition('map',undefined);
 assert.throws(()=>manager.transition('broken',undefined),/load failed/);
 assert.equal(manager.currentId,null);
 assert.deepEqual(events,['map:enter','map:cleanup','map:exit','broken:enter','broken:rollback']);
 manager.destroy();manager.destroy();
 assert.throws(()=>manager.transition('map',undefined),/after destroy/);
});

test('UX03 cleanup failures still run scene exit and leave the manager inactive',()=>{
 const events:string[]=[],manager=new UX03SceneManager<void>();
 manager.register('scene',{enter:()=>()=>{events.push('cleanup');throw Error('cleanup failed')},exit:()=>events.push('exit')});
 manager.transition('scene',undefined);
 assert.throws(()=>manager.destroy(),/cleanup failed/);
 assert.deepEqual(events,['cleanup','exit']);
 assert.equal(manager.currentId,null);
});
