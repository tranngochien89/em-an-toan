import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scenes,inspectObject,discoveryCount,journalEntries,validateScene} from '../apps/web/src/lib/ux02-scenes.ts';
import {ux02Initial,ux02Transition,type UxEvent} from '../apps/web/src/lib/ux02-flow.ts';
test('four valid bounded scenes, actual inspections and unique session journal',()=>{
 let state={};for(const scene of Object.values(scenes)){validateScene(scene);const object=scene.objects[0]!;state=inspectObject(state,scene,object.id);assert.equal(discoveryCount(state,scene),1);assert.equal(inspectObject(state,scene,object.id),state);assert.equal(inspectObject(state,scene,'unknown'),state);assert.throws(()=>validateScene({...scene,objects:[{...object,x:101}]}))}
 assert.equal(journalEntries(state).length,4);assert.ok(journalEntries(state).every(e=>e.count===1&&e.total===4));assert.deepEqual(journalEntries({}),[]);
});
test('home and neighborhood enter actual observation through briefing',()=>{
 const map=([{type:'START'},{type:'CHOOSE_GRADE',grade:'primary-early'},{type:'CONTINUE'}] as UxEvent[]).reduce(ux02Transition,ux02Initial());
 for(const region of ['fire-safety','personal-safety'] as const){const s=ux02Transition(map,{type:'REGION',region}),brief=ux02Transition(s,{type:'MISSION',mission:scenes[region].mission});assert.equal(brief.screen,'S05');assert.equal(ux02Transition(brief,{type:'BEGIN'}).screen,'S06')}
});
