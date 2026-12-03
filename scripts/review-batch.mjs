import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateDraftBundle} from './authoring-core.mjs';
import {renderReviewIndex,renderBatchReviewPage,reviewPacketName,reviewIndexName} from './review-index.mjs';
import {buildRuntimeDraft} from './runtime-draft-core.mjs';
import {narrationDraft} from './narration-draft.mjs';
const root=new URL('../',import.meta.url),json=async p=>JSON.parse(await readFile(new URL(p,root),'utf8'));
const bundle=await json('content/authoring/scenarios.json'),register=await json('docs/R01/SOURCE-VERIFICATION-R01.02B.json');
validateDraftBundle(bundle,register);
const sha=value=>createHash('sha256').update(value).digest('hex');
const dir=new URL('.eat-review/batch/',root);
await mkdir(new URL('.eat-review/',root),{recursive:true});await mkdir(dir); // never overwrite existing packet
const rows=[];
for(const s of bundle.scenarios){
 const art=await readFile(new URL('content/authoring/art-drafts/'+s.id+'.svg',root));
 const runtime=buildRuntimeDraft(s),bytes=JSON.stringify(runtime,null,2)+'\n',sourceSnapshot=JSON.stringify(register.sources.filter(r=>s.sourceRefs.some(v=>v.id===r.id)));
 const name=reviewPacketName(s),html=renderBatchReviewPage(s,art.toString('base64')),narration=JSON.stringify(narrationDraft(s),null,2)+'\n';
 await writeFile(new URL(name+'.narration-draft.json',dir),narration,{flag:'wx'});
 await writeFile(new URL(name+'.html',dir),html,{flag:'wx'});
 await writeFile(new URL(name+'.runtime-draft.json',dir),bytes,{flag:'wx'});
 rows.push({id:s.id,revision:s.revision,draftSha256:sha(JSON.stringify(s)),reviewHtmlSha256:sha(html),runtimeDraftSha256:sha(bytes),sourceSnapshotSha256:sha(sourceSnapshot),artConceptSha256:sha(art),narrationDraftSha256:sha(narration),reviewRoles:['expert','pedagogy','rights'],reviews:[],status:'pending',releaseBlocked:true});
}
const index=renderReviewIndex(bundle);await writeFile(new URL(reviewIndexName,dir),index,{flag:'wx'});
await writeFile(new URL('REVIEW-REQUESTS.json',dir),JSON.stringify({schemaVersion:2,indexFile:reviewIndexName,indexSha256:sha(index),status:'pending',purpose:'Adult review only; not a release manifest',records:rows},null,2)+'\n',{flag:'wx'});
console.log('Prepared '+rows.length+' local review packets with review-index.html in .eat-review/batch (HTML + runtime draft + narration transcript + review request hashes). Never publish this folder.');
