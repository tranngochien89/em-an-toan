import assert from 'node:assert/strict';

export const protectedIds=Object.freeze(['HF01.10','HF06.07','HF06.08','HF07.04','HF07.05','HF07.08','HF07.10'].map(s=>'EAT-UX03-'+s));
const states=new Set(['WAITING_DEPENDENCY','READY','IN_PROGRESS','REVIEW','PROVISIONAL_PASS','VERIFIED','BLOCKED','EXTERNAL_GATE']);
const phases=['HF01','HF02','HF03','HF04','HF05','HF06','HF07'];
const sha=v=>typeof v==='string'&&/^[a-f0-9]{40}$/.test(v);
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
const validEvidence=v=>nonempty(v)&&v.startsWith('docs/UX03/')&&!v.split('/').includes('..');
const provisional=t=>{const a=t.provisionalAcceptance;return a&&a.decision==='technical-only'&&a.phaseReviewPending===true&&sha(a.candidate)&&Number.isSafeInteger(a.ciRun)&&a.ciRun>0&&a.ciConclusion==='success'&&validEvidence(a.evidencePath)&&nonempty(a.scope)&&Array.isArray(t.evidence)&&t.evidence.length>0};
const final=t=>{const a=t.finalAcceptance;return a&&a.decision==='accepted'&&sha(a.candidate)&&nonempty(a.reviewer)&&validEvidence(a.evidencePath)&&a.kind===(t.externalGate?'human-gate':'phase-review')};
const acceptedPhase=r=>r&&r.status==='ACCEPTED'&&sha(r.candidate)&&nonempty(r.reviewer)&&Array.isArray(r.evidence)&&r.evidence.length>0&&r.evidence.every(validEvidence);

export function analyzeQueue(registry){
 assert.equal(registry.schemaVersion,2,'Registry v2 required; migrate old runner');
 assert.equal(registry.executionPolicy?.id,'EAT-UX03-PM-HOTFIX');
 assert.equal(registry.executionPolicy?.publicationAllowed,false);
 assert.equal(registry.tasks.length,76);
 const byId=new Map(registry.tasks.map(t=>[t.id,t]));
 assert.equal(byId.size,76);
 assert.equal(new Set(registry.tasks.map(t=>t.issue)).size,76);
 for(const p of phases)assert.ok(registry.phaseReviews?.[p]?.status==='PENDING'||acceptedPhase(registry.phaseReviews?.[p]),'Invalid phase review '+p);
 assert.deepEqual(registry.tasks.filter(t=>t.externalGate).map(t=>t.id).sort(),[...protectedIds].sort(),'Protected gate set changed');
 for(const t of registry.tasks){
  assert.match(t.id,/^EAT-UX03-HF0[1-7]\.\d{2}$/);
  assert.equal(t.phase,t.id.slice(9,13));
  assert.ok(states.has(t.status), 'Invalid state '+t.id);
  assert.ok(Array.isArray(t.dependsOn)&&new Set(t.dependsOn).size===t.dependsOn.length);
  for(const d of t.dependsOn)assert.ok(byId.has(d),'Missing dependency '+d);
  if(t.status==='PROVISIONAL_PASS'){assert.equal(t.externalGate,false,'Protected gate cannot be provisional');assert.ok(provisional(t),'Missing provisional evidence '+t.id)}
  if(t.status==='VERIFIED'){assert.ok(final(t),'Missing final acceptance '+t.id);if(!t.externalGate)assert.ok(acceptedPhase(registry.phaseReviews[t.phase]),'Phase review required '+t.phase)}
  if(t.status==='EXTERNAL_GATE')assert.equal(t.externalGate,true);
  if(t.status==='READY')assert.equal(t.externalGate,false);
 }
 const visiting=new Set(),visited=new Set();
 function visit(id){if(visited.has(id))return;assert.ok(!visiting.has(id),'Dependency cycle '+id);visiting.add(id);for(const d of byId.get(id).dependsOn)visit(d);visiting.delete(id);visited.add(id)}
 for(const id of byId.keys())visit(id);
 const memo=new Map();
 function usable(id){
  if(memo.has(id))return memo.get(id);
  const t=byId.get(id),ok=(t.status==='VERIFIED'||(!t.externalGate&&t.status==='PROVISIONAL_PASS'))&&t.dependsOn.every(usable);
  memo.set(id,ok);return ok;
 }
 const waiting=[],eligible=[],externalPreparation=[],stale=[],counts={};
 for(const t of registry.tasks){
  counts[t.status]=(counts[t.status]||0)+1;
  const missing=t.dependsOn.filter(d=>!usable(d));
  const record={id:t.id,issue:t.issue,role:t.role,title:t.title,status:t.status,missing};
  if(['READY','WAITING_DEPENDENCY','EXTERNAL_GATE'].includes(t.status)){
   if(missing.length)waiting.push(record);
   else if(t.externalGate)externalPreparation.push(record);
   else eligible.push(record);
  }else if(missing.length&&['IN_PROGRESS','REVIEW','PROVISIONAL_PASS','VERIFIED'].includes(t.status))stale.push(record);
 }
 // Final release is never authorized by dependency eligibility alone.
 const release=byId.get('EAT-UX03-HF07.10');
 const releaseReviewReady=phases.every(p=>acceptedPhase(registry.phaseReviews[p]))&&release.dependsOn.every(d=>byId.get(d).status==='VERIFIED'&&usable(d))&&registry.tasks.filter(t=>!t.externalGate).every(t=>t.status==='VERIFIED'&&usable(t.id));
 return {counts,eligible,externalPreparation,waiting,stale,next:stale.length?null:eligible[0]||null,releaseReviewReady,automaticDeployAllowed:false};
}
