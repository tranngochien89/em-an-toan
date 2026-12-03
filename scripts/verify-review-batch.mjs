import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {parseScenario} from '../packages/content-sdk/src/index.ts';
const root=new URL('../',import.meta.url),dir=new URL('.eat-review/batch/',root),sha=x=>createHash('sha256').update(x).digest('hex');
const load=async url=>JSON.parse(await readFile(url,'utf8'));
const b=await load(new URL('content/authoring/scenarios.json',root)),register=await load(new URL('docs/R01/SOURCE-VERIFICATION-R01.02B.json',root));
const report=await load(new URL('REVIEW-REQUESTS.json',dir));
assert.equal(report.status,'pending');assert.equal(report.records.length,60);
const expected=['REVIEW-REQUESTS.json'];
for(const s of b.scenarios){
 const record=report.records.find(r=>r.id===s.id&&r.revision===s.revision);assert.ok(record,s.id);
 const name=s.id+'@'+s.revision,htmlName=name+'.html',runtimeName=name+'.runtime-draft.json',audioName=name+'.narration-draft.json';
 expected.push(htmlName,runtimeName,audioName);
 const html=await readFile(new URL(htmlName,dir),'utf8'),runtime=await readFile(new URL(runtimeName,dir)),audio=await readFile(new URL(audioName,dir));
 const art=await readFile(new URL('content/authoring/art-drafts/'+s.id+'.svg',root)),snapshot=JSON.stringify(register.sources.filter(r=>s.sourceRefs.some(v=>v.id===r.id)));
 assert.match(html,/BẢN NHÁP REVIEW/);assert.match(html,/data:image\/svg\+xml;base64,/);assert.equal(parseScenario(JSON.parse(runtime.toString('utf8'))).status,'draft');
 assert.equal(JSON.parse(audio.toString('utf8')).recordingStatus,'not_recorded');
 assert.equal(record.draftSha256,sha(JSON.stringify(s)));assert.equal(record.runtimeDraftSha256,sha(runtime));assert.equal(record.artConceptSha256,sha(art));assert.equal(record.sourceSnapshotSha256,sha(snapshot));assert.equal(record.narrationDraftSha256,sha(audio));
 assert.equal(record.releaseBlocked,true);assert.equal(record.status,'pending');assert.deepEqual(record.reviews,[]);
}
assert.deepEqual((await readdir(dir)).sort(),expected.sort());console.log('Review batch PASS: 60 HTML + 60 runtime drafts + 60 narration scripts + 1 request manifest (181 files), all hashes checked, no approval.');
