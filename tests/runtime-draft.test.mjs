import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parseScenario,verifyReleaseEntry,evaluateRichActivity} from '../packages/content-sdk/src/index.ts';
import {buildRuntimeDraft} from '../scripts/runtime-draft-core.mjs';
import {narrationDraft} from '../scripts/narration-draft.mjs';
const b=JSON.parse(await readFile(new URL('../content/authoring/scenarios.json',import.meta.url),'utf8'));
test('all 60 draft records map to a valid v1 or v2 candidate, never released',()=>{
 const kinds=new Set();
 for(const s of b.scenarios){const r=buildRuntimeDraft(s);kinds.add(r.gameKind);assert.equal(parseScenario(r).status,'draft');assert.equal(r.id,s.id);assert.equal(r.revision,s.revision);assert.equal(r.gameKind,s.gameKind);assert.equal(r.schemaVersion,s.gameKind==='G01'?1:2);assert.throws(()=>verifyReleaseEntry({},r,'a'.repeat(64),new Set(),new Set()));if(r.schemaVersion===2){const a=r.nodes[0].activity;assert.equal(evaluateRichActivity(a,a.answer),true);if(a.kind==='G04')assert.match(r.nodes[0].prompt,/không phải quy trình/)}}
 assert.equal(b.scenarios.length,60);assert.equal(kinds.size,6);
});
test('draft converter refuses publication or unreviewed state changes',()=>{
 const s=b.scenarios[0];assert.throws(()=>buildRuntimeDraft({...s,status:'published'}));assert.throws(()=>buildRuntimeDraft({...s,releaseBlocked:false}));assert.throws(()=>buildRuntimeDraft({...s,review:{expert:'fake',pedagogy:null,rights:null}}));
});

test('60 Vietnamese narration transcripts remain draft with no recording or rights grant',()=>{for(const s of b.scenarios){const n=narrationDraft(s);assert.equal(n.scenarioId,s.id);assert.equal(n.revision,s.revision);assert.equal(n.segments.length,8);assert.equal(n.recordingStatus,'not_recorded');assert.equal(n.review,'pending');assert.equal(n.rights,'pending')}assert.throws(()=>narrationDraft({...b.scenarios[0],status:'published'}))});
