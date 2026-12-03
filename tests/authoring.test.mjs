import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateDraftBundle,getDraft,nextRevision,renderReviewHtml} from '../scripts/authoring-core.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const bundle=await read('content/authoring/scenarios.json'),sources=await read('docs/R01/SOURCE-VERIFICATION-R01.02B.json');
test('all 60 authoring drafts reconcile with backlog and 12 pilot slots',async()=>{
 assert.deepEqual(validateDraftBundle(bundle,sources),{scenarios:60,pilots:12,questions:60,choices:180,artBriefs:60});
 const backlog=(await readFile(new URL('../content/SCENARIO-BACKLOG.csv',import.meta.url),'utf8')).trim().split(/\r?\n/).slice(1).map(x=>x.split(',')[0]);
 assert.deepEqual(bundle.scenarios.map(x=>x.id).sort(),backlog.sort());
 for(const topic of ['water-safety','fire-safety','personal-safety','road-safety']){
  const rows=bundle.scenarios.filter(s=>s.topic===topic);assert.equal(rows.length,15);assert.equal(rows.filter(s=>s.grade==='lower-secondary').length,7);assert.equal(rows.filter(s=>s.draftLevel==='pilot-question').length,3);assert.equal(rows.filter(s=>s.draftLevel==='review-question').length,12);assert.ok(rows.every(s=>s.questions.length===1&&s.releaseBlocked===true));
 }
 for(const grade of ['primary-early','primary-late','lower-secondary'])assert.equal(bundle.scenarios.filter(s=>s.grade===grade&&s.draftLevel==='pilot-question').length,4);
});
test('authoring rejects approvals, release status, duplicate IDs and missing evidence',()=>{
 for(const mutate of [
 b=>{b.scenarios[0].status='published'},b=>{b.scenarios[0].releaseBlocked=false},
 b=>{b.scenarios[0].review.expert='claimed'},b=>{b.scenarios.push(b.scenarios[0])},
 b=>{b.scenarios[0].sourceRefs[0].id='NO-SOURCE'},b=>{b.scenarios[0].questions[0].locator='unsupported'},
 b=>{b.scenarios[0].art.rights='cleared'},b=>{b.scenarios[0].questions[0].options[0].proposedCorrect='yes'}
 ]){const b=structuredClone(bundle);mutate(b);assert.throws(()=>validateDraftBundle(b,sources))}
});
test('review HTML is inert and revision copy does not mutate original',()=>{
 const s=structuredClone(getDraft(bundle,'WATER-001'));s.title='<script>alert(1)</script>';
 const html=renderReviewHtml(s);assert.match(html,/&lt;script&gt;/);assert.ok(!html.includes('<script>'));assert.match(html,/KHÔNG DÙNG CHO TRẺ/);assert.match(html,/default-src 'none'/);
 const copy=nextRevision(bundle,s.id);assert.equal(copy.scenarios[0].revision,2);assert.equal(getDraft(bundle,s.id).revision,1);assert.equal(copy.scenarios[0].releaseBlocked,true);validateDraftBundle(copy,sources);
});
