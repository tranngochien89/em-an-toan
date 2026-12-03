import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {analyzeQueue,protectedIds} from '../scripts/ux03-queue-core.mjs';
const original=JSON.parse(await readFile(new URL('../docs/UX03/PM/TASK-REGISTRY.json',import.meta.url),'utf8'));
const copy=()=>structuredClone(original);
const task=(r,s)=>r.tasks.find(t=>t.id.endsWith(s));
const candidate='a'.repeat(40),evidencePath='docs/UX03/PM/evidence/test.md';
const provisional=t=>{t.status='PROVISIONAL_PASS';t.evidence=[{kind:'test-fixture'}];t.provisionalAcceptance={candidate,ciRun:1,ciConclusion:'success',evidencePath,scope:'fixture',decision:'technical-only',phaseReviewPending:true}};
test('registry validates all 76 task IDs and keeps automatic deploy disabled',()=>{
 const r=analyzeQueue(original);assert.equal(Object.values(r.counts).reduce((a,b)=>a+b,0),76);assert.equal(protectedIds.length,7);assert.equal(r.automaticDeployAllowed,false);
});
test('technical provisional pass unblocks all three direct visual tasks in registry order',()=>{
 const r=copy();for(const t of r.tasks)t.status='WAITING_DEPENDENCY';provisional(task(r,'HF01.01'));provisional(task(r,'HF06.01'));const q=analyzeQueue(r);assert.deepEqual(q.eligible.map(t=>t.issue),[19,20,22]);assert.equal(q.next.issue,19);assert.equal(q.releaseReviewReady,false);
});
test('review or failed checks never unblock dependent work',()=>{
 const r=copy();for(const t of r.tasks)t.status='WAITING_DEPENDENCY';task(r,'HF01.01').status='REVIEW';const q=analyzeQueue(r);assert.ok(!q.eligible.some(t=>[19,20,22].includes(t.issue)));
 provisional(task(r,'HF01.01'));task(r,'HF01.01').provisionalAcceptance.ciConclusion='failure';assert.throws(()=>analyzeQueue(r),/Missing provisional evidence/);
});
test('provisional evidence cannot be empty or omit exact successful CI',()=>{
 const r=copy();const t=task(r,'HF01.01');provisional(t);t.provisionalAcceptance.candidate='bad';assert.throws(()=>analyzeQueue(r),/Missing provisional evidence/);
});
test('all external gates are immutable and cannot use provisional status',()=>{
 for(const id of protectedIds){const r=copy(),t=r.tasks.find(t=>t.id===id);provisional(t);assert.throws(()=>analyzeQueue(r),/Protected gate cannot be provisional/);t.externalGate=false;assert.throws(()=>analyzeQueue(r),/Protected gate set changed/)}
});
test('transitive regression invalidates downstream evidence and stops new dispatch',()=>{
 const r=copy();for(const t of r.tasks)t.status='WAITING_DEPENDENCY';provisional(task(r,'HF01.01'));provisional(task(r,'HF01.03'));task(r,'HF01.01').status='BLOCKED';const q=analyzeQueue(r);assert.equal(q.next,null);assert.ok(q.stale.some(t=>t.issue===20));assert.ok(q.waiting.some(t=>t.issue===21));
});
test('verified technical status requires phase evidence, not CI alone',()=>{
 const r=copy(),t=task(r,'HF01.01');t.status='VERIFIED';t.finalAcceptance={candidate,decision:'accepted',reviewer:'fixture',evidencePath,kind:'phase-review'};r.phaseReviews.HF01={status:'PENDING',evidence:[]};assert.throws(()=>analyzeQueue(r),/Phase review required/);
});
test('visual freeze can be prepared but not satisfy dependencies without real acceptance record',()=>{
 const r=copy();for(const t of r.tasks){t.status='WAITING_DEPENDENCY';if(t.phase==='HF01'&&!t.externalGate)provisional(t)}const q=analyzeQueue(r);assert.ok(q.externalPreparation.some(t=>t.issue===27));assert.ok(q.waiting.some(t=>t.issue===29));assert.ok(!q.eligible.some(t=>t.issue===40));assert.equal(q.automaticDeployAllowed,false);
});
test('missing dependencies and cycles fail closed',()=>{
 const r=copy();task(r,'HF01.01').dependsOn=['missing'];assert.throws(()=>analyzeQueue(r),/Missing dependency/);task(r,'HF01.01').dependsOn=[task(r,'HF01.02').id];assert.throws(()=>analyzeQueue(r),/Dependency cycle/);
});
