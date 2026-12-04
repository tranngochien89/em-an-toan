import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial,reduce,reviewState,screens,places,type Action,type State} from '../apps/web/src/lib/ux03-model.ts';
const apply=(s:State,...a:Action[])=>a.reduce(reduce,s);
test('UX03 has fifteen unique reachable review contracts and no fake progress',()=>{
 assert.equal(new Set(screens.map(s=>s.id)).size,15);
 for(const x of screens){const s=reviewState(x.id);assert.equal(s.screen,x.id);assert.deepEqual(s.discovery,{});assert.deepEqual(s.games,[]);assert.equal(s.routeDone,false)}
});
test('UX03 real navigation, inspection dedupe, journal, collection and reset',()=>{
 const start=initial();assert.equal(reduce(start,{type:'PLACE',id:'road-safety'}),start);
 const map=apply(start,{type:'START'},{type:'COMPANION',id:'minh'},{type:'GRADE_PAGE'},{type:'GRADE',id:'primary-late'},{type:'MAP'});
 assert.equal(map.screen,'S04');assert.equal(map.companion,'minh');
 for(const p of places){const v=reduce(map,{type:'PLACE',id:p.id});assert.equal(v.screen,p.screen)}
 const scene=apply(map,{type:'PLACE',id:'road-safety'},{type:'STORY'},{type:'CHAPTER'},{type:'OBSERVE'},{type:'INSPECT',id:'bag'},{type:'INSPECT',id:'bag'},{type:'INSPECT',id:'missing'});
 assert.equal(scene.screen,'S10');assert.deepEqual(scene.discovery,{school:['bag']});
 assert.equal(reduce(scene,{type:'JOURNAL'}).screen,'S14');assert.equal(reduce(scene,{type:'COLLECTION'}).screen,'S13');
 assert.deepEqual(reduce(scene,{type:'RESET'}),initial());
});
test('UX03 route is neutral age-scoped; callbacks only record current session',()=>{
 const map=apply(initial(),{type:'START'},{type:'GRADE_PAGE'},{type:'GRADE',id:'lower-secondary'},{type:'MAP'});
 const road=reduce(map,{type:'PLACE',id:'road-safety'});
 const young={...road,grade:'primary-early' as const};assert.equal(reduce(young,{type:'ROUTE'}),young);
 const p=apply(road,{type:'ROUTE'},{type:'ROUTE_DONE'});assert.equal(p.routeDone,true);
 const games=apply(map,{type:'GAMES'},{type:'GAME_DONE',id:'G03'},{type:'GAME_DONE',id:'G03'});assert.deepEqual(games.games,['G03']);
 assert.equal(reduce(map,{type:'GAME_DONE',id:'G03'}),map);
});
const flow=(s:State,...actions:Action[])=>actions.reduce(reduce,s);
test('dialogue replay, skip and back preserve canonical region and session',()=>{
 const s=flow(initial(),{type:'START'},{type:'GRADE_PAGE'},{type:'GRADE',id:'primary-late'},{type:'MAP'},{type:'PLACE',id:'water-safety'},{type:'STORY'},{type:'CHAPTER'});
 assert.equal(s.screen,'S09');assert.equal(s.chapter,1);const replay=reduce(s,{type:'DIALOGUE_REPLAY'});assert.equal(replay.chapter,0);assert.equal(replay.region,'water-safety');
 const skipped=reduce(replay,{type:'DIALOGUE_SKIP'});assert.equal(skipped.screen,'S10');assert.equal(skipped.region,'water-safety');
 const back=reduce(skipped,{type:'BACK'});assert.equal(back.screen,'S09');assert.equal(back.region,'water-safety');
 assert.equal(reduce(initial(),{type:'DIALOGUE_SKIP'}).screen,'S01');
});
