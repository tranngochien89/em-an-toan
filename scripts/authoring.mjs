import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateDraftBundle,getDraft,nextRevision,renderReviewHtml} from './authoring-core.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const register=JSON.parse(await readFile(resolve(root,'docs/R01/SOURCE-VERIFICATION-R01.02B.json'),'utf8'));
const [command='validate',id,path]=process.argv.slice(2);
const filename=command==='validate'?id:path;
const bundle=JSON.parse(await readFile(filename?resolve(root,filename):resolve(root,'content/authoring/scenarios.json'),'utf8'));
const counts=validateDraftBundle(bundle,register);
if(command==='validate'){console.log(JSON.stringify({status:'draft-shape-valid-not-approved',...counts},null,2))}
else if(['preview','review','revise'].includes(command)){
 const s=getDraft(bundle,id);
 const art=await readFile(resolve(root,'content/authoring/art-drafts',s.id+'.svg'));
 if(command==='review'){
  const bytes=JSON.stringify(s);
  const sourceSnapshot=JSON.stringify(register.sources.filter(r=>s.sourceRefs.some(v=>v.id===r.id)));
  console.log(JSON.stringify({scenarioId:s.id,revision:s.revision,draftSha256:createHash('sha256').update(bytes).digest('hex'),sourceSnapshotSha256:createHash('sha256').update(sourceSnapshot).digest('hex'),artDraftSha256:createHash('sha256').update(art).digest('hex'),purpose:'Review request only, not runtime release entry',requiredRoles:['expert','pedagogy','rights'],reviewerRefs:[],status:'pending'},null,2))
 }else{
  const dir=resolve(root,'.eat-review');await mkdir(dir,{recursive:true});
  const revised=command==='revise'?nextRevision(bundle,id):null;
  if(revised)validateDraftBundle(revised,register);
  const out=resolve(dir,s.id+'@'+(revised?revised.scenarios[0].revision:s.revision)+(revised?'.json':'.html'));
  await writeFile(out,revised?JSON.stringify(revised,null,2)+'\n':renderReviewHtml(s,art.toString('base64')),{encoding:'utf8',flag:'wx'});
  console.log('Local draft-only output: '+out+' (never publish this file)');
 }
}else throw new Error('Usage: authoring.mjs validate [bundle] | preview|review|revise ID [bundle]');
