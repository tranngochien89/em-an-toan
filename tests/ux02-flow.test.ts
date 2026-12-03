import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ux02Initial,ux02Transition,type UxEvent,type UxFlow} from '../apps/web/src/lib/ux02-flow.ts';
const apply=(s:UxFlow,...events:UxEvent[])=>events.reduce(ux02Transition,s);
test('welcome, age, map, school briefing, scene, journal and adult navigation',()=>{
 let s=ux02Initial();assert.equal(s.screen,'S01');
 s=apply(s,{type:'START'});assert.equal(s.screen,'S03');assert.equal(ux02Transition(s,{type:'CONTINUE'}),s);
 s=apply(s,{type:'CHOOSE_GRADE',grade:'primary-early'},{type:'CONTINUE'});assert.equal(s.screen,'S02');
 s=apply(s,{type:'REGION',region:'road-safety'});assert.equal(s.screen,'S04');
 s=apply(s,{type:'MISSION',mission:'school-observe'});assert.equal(s.screen,'S05');
 s=apply(s,{type:'BEGIN'});assert.equal(s.screen,'S06');
 s=apply(s,{type:'JOURNAL'});assert.equal(s.screen,'S09');
 s=apply(s,{type:'MAP'},{type:'ADULT'});assert.equal(s.screen,'S10');
 assert.equal(ux02Transition(s,{type:'BACK'}).screen,'S02');
 assert.deepEqual(ux02Transition(s,{type:'RESET'}),ux02Initial());
});
test('all regions reachable; neutral discovery and grade-appropriate fictional puzzle only',()=>{
 const map=apply(ux02Initial(),{type:'START'},{type:'CHOOSE_GRADE',grade:'primary-early'},{type:'CONTINUE'});
 for(const region of ['water-safety','fire-safety','personal-safety','road-safety'] as const)assert.equal(ux02Transition(map,{type:'REGION',region}).screen,'S04');
 const river=apply(map,{type:'REGION',region:'water-safety'},{type:'MISSION',mission:'park-discover'});assert.equal(river.screen,'S07');
 const road=apply(map,{type:'REGION',region:'road-safety'});assert.equal(ux02Transition(road,{type:'MISSION',mission:'fictional-route'}),road);
 const older=apply(map,{type:'CHANGE_GRADE'},{type:'CHOOSE_GRADE',grade:'lower-secondary'},{type:'CONTINUE'},{type:'REGION',region:'road-safety'},{type:'MISSION',mission:'fictional-route'});
 assert.equal(older.screen,'S08');assert.equal(older.mode,'adult-preview');assert.equal(ux02Transition(older,{type:'BEGIN'}),older);
 const home=apply(map,{type:'REGION',region:'fire-safety'});assert.equal(ux02Transition(home,{type:'MISSION',mission:'school-observe'}),home);
});
test('grade change and map reset only navigation context; no learner data or release mutation',()=>{
 const school=apply(ux02Initial(),{type:'START'},{type:'CHOOSE_GRADE',grade:'primary-late'},{type:'CONTINUE'},{type:'REGION',region:'road-safety'},{type:'MISSION',mission:'school-observe'},{type:'BEGIN'});
 const map=apply(school,{type:'MAP'});assert.equal(map.region,null);assert.equal(map.mission,null);assert.equal(map.grade,'primary-late');
 assert.deepEqual(Object.keys(map).sort(),['grade','history','mission','mode','region','screen']);
 assert.equal(school.screen,'S06');
});

test('changing grade from adult corner cannot backtrack into a stale mission',()=>{
 const old=apply(ux02Initial(),{type:'START'},{type:'CHOOSE_GRADE',grade:'primary-early'},{type:'CONTINUE'},{type:'REGION',region:'road-safety'},{type:'MISSION',mission:'school-observe'},{type:'BEGIN'},{type:'ADULT'},{type:'CHANGE_GRADE'});
 const changed=apply(old,{type:'CHOOSE_GRADE',grade:'lower-secondary'},{type:'BACK'});assert.equal(changed.screen,'S01');assert.equal(changed.region,null);assert.equal(changed.mission,null);assert.equal(changed.grade,'lower-secondary');
});
