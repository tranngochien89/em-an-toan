/** Draft-only authoring contract, separate from runtime schema v1. */
const record=x=>typeof x==='object'&&x!==null&&!Array.isArray(x);
const text=x=>typeof x==='string'&&x.trim().length>0&&x.length<=6000;
const token=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(x)&&!['__proto__','constructor','prototype'].includes(x);
const topics={WATER:'water-safety',FIRE:'fire-safety',PERSONAL:'personal-safety',ROAD:'road-safety'};
const need=(ok,message)=>{if(!ok)throw new Error(message)};
function exact(o,keys,label){need(record(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k)),label+' fields')}
function distinct(values,label){need(new Set(values).size===values.length,label+' duplicates')}
export function validateSourceRegister(register){
 need(record(register)&&register.status==='research_draft'&&Array.isArray(register.sources),'Invalid candidate source register');
 const ids=new Set();
 for(const s of register.sources){
  need(record(s)&&token(s.id)&&text(s.title)&&text(s.publisher)&&text(s.locator)&&text(s.scope)&&text(s.access)&&s.rights==='reference_only_until_cleared'&&s.humanReview==='pending','Source is not a candidate');
  let url;try{url=new URL(s.url)}catch{throw new Error('Invalid source URL')}
  need(url.protocol==='https:'&&!url.username&&!url.password,'Only HTTPS source references');
  need(!ids.has(s.id),'Duplicate source ID');ids.add(s.id)
 }
 return ids;
}
export function validateDraftBundle(bundle,register){
 const sources=validateSourceRegister(register);
 exact(bundle,['schemaVersion','purpose','status','scenarios'],'Bundle');
 need(bundle.schemaVersion===2&&bundle.status==='draft'&&text(bundle.purpose)&&Array.isArray(bundle.scenarios)&&bundle.scenarios.length>0&&bundle.scenarios.length<=1000,'Draft bundle metadata');
 const ids=new Set(),artIds=new Set();let pilots=0,questions=0,choices=0;
 for(const s of bundle.scenarios){
  exact(s,['id','revision','locale','topic','grade','difficulty','title','gameKind','status','draftLevel','scene','learningObjective','prompt','art','sourceRefs','questions','storyboard','adultNote','limits','review','releaseBlocked'],'Draft');
  need(typeof s.id==='string'&&/^(WATER|FIRE|PERSONAL|ROAD)-[0-9]{3}$/.test(s.id)&&topics[s.id.split('-')[0]]===s.topic&&!ids.has(s.id),'Invalid or duplicate scenario ID');ids.add(s.id);
  need(Number.isSafeInteger(s.revision)&&s.revision>=1&&s.revision<=4294967295&&s.locale==='vi-VN'&&['primary-early','primary-late','lower-secondary'].includes(s.grade)&&['L1','L2','L3'].includes(s.difficulty)&&/^G0[1-6]$/.test(s.gameKind),'Draft classification '+s.id);
  need(s.status==='draft'&&s.releaseBlocked===true&&['pilot-question','review-question','storyboard'].includes(s.draftLevel)&&[s.title,s.scene,s.learningObjective,s.prompt,s.adultNote,s.limits].every(text),'Draft release boundary '+s.id);
  exact(s.art,['id','brief','status','rights','altDraft'],'Art');
  need(token(s.art.id)&&!artIds.has(s.art.id)&&text(s.art.brief)&&text(s.art.altDraft)&&s.art.status==='brief_only'&&s.art.rights==='pending','Art is not a cleared asset');artIds.add(s.art.id);
  exact(s.review,['expert','pedagogy','rights'],'Review');need(Object.values(s.review).every(v=>v===null),'Authoring cannot grant review approval');
  need(Array.isArray(s.sourceRefs)&&s.sourceRefs.length>=1&&s.sourceRefs.length<=20,'Source references '+s.id);
  for(const r of s.sourceRefs){exact(r,['id','locator','status'],'Source ref');need(sources.has(r.id)&&text(r.locator)&&r.status==='candidate','Unknown or non-candidate source')}
  distinct(s.sourceRefs.map(r=>r.id),'Source refs');
  need(Array.isArray(s.questions)&&s.questions.length<=12,'Questions');
  if(s.draftLevel==='pilot-question'||s.draftLevel==='review-question'){need(s.questions.length>=1,'Question draft has no questions');if(s.draftLevel==='pilot-question')pilots++}else need(s.questions.length===0,'Storyboard cannot have answer keys');
  distinct(s.questions.map(q=>q?.id),'Question IDs');
  for(const q of s.questions){
   exact(q,['id','prompt','options','sourceRef','locator','review'],'Question');
   need(token(q.id)&&text(q.prompt)&&q.review==='pending'&&s.sourceRefs.some(r=>r.id===q.sourceRef&&r.locator===q.locator)&&Array.isArray(q.options)&&q.options.length>=2&&q.options.length<=4,'Question evidence or shape '+s.id);
   for(const o of q.options){exact(o,['id','label','proposedCorrect','feedback'],'Option');need(token(o.id)&&text(o.label)&&text(o.feedback)&&typeof o.proposedCorrect==='boolean','Option format')}
   distinct(q.options.map(o=>o.id),'Option IDs');need(q.options.some(o=>o.proposedCorrect)&&q.options.some(o=>!o.proposedCorrect),'Need candidate correct and alternative');
   questions++;choices+=q.options.length;
  }
  need(Array.isArray(s.storyboard)&&s.storyboard.length===4,'Storyboard');
  s.storyboard.forEach((v,i)=>{exact(v,['step','text'],'Storyboard step');need(v.step===['intro','interaction','feedback','transfer'][i]&&text(v.text),'Invalid storyboard step')});
 }
 return {scenarios:ids.size,pilots,questions,choices,artBriefs:artIds.size};
}
export function getDraft(bundle,id){need(token(id),'Invalid ID');const s=bundle.scenarios.find(v=>v.id===id);need(s,'Unknown draft ID');return s}
export function nextRevision(bundle,id){
 const s=structuredClone(getDraft(bundle,id));need(s.revision<4294967295,'Revision overflow');s.revision++;return {...bundle,scenarios:[s]};
}
export function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export function renderReviewHtml(s,artBase64=''){
 const illustration=/^[A-Za-z0-9+/=]+$/.test(artBase64)?'<img alt="Phác thảo bối cảnh chưa thẩm định" style="width:100%;height:auto" src="data:image/svg+xml;base64,'+artBase64+'">':'';
 const e=escapeHtml;
 const questions=s.questions.length?s.questions.map(q=>'<section><h3>'+e(q.prompt)+'</h3><p class="muted">'+e(q.sourceRef+' · '+q.locator)+'</p>'+q.options.map(o=>'<div class="option"><strong>'+e(o.label)+'</strong><span>'+e(o.proposedCorrect?'Đáp án đề xuất':'Lựa chọn khác')+'</span><p>'+e(o.feedback)+'</p></div>').join('')+'</section>').join(''):'<p>Chưa có câu hỏi/đáp án. Chỉ là storyboard.</p>';
 return '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; base-uri \'none\'; form-action \'none\'"><title>'+e(s.id+' — Review draft')+'</title><style>body{font:16px/1.6 system-ui,sans-serif;color:#203454;background:#f4f8ff;margin:0}main{max-width:800px;margin:auto;padding:24px}section,.option{background:#fff;border:1px solid #dbe5f2;border-radius:14px;padding:16px;margin:12px 0}.warning{background:#fff4db;border:1px solid #edce8f;border-radius:12px;padding:14px}.muted,span{color:#52647e;font-size:.9em}span{display:block}h1,h2,h3{line-height:1.3}@media print{body{background:#fff}section{break-inside:avoid}}</style><main><p class="warning"><strong>BẢN NHÁP REVIEW — KHÔNG DÙNG CHO TRẺ.</strong> Chưa có chuyên gia duyệt. Không phải tài liệu huấn luyện an toàn.</p><p class="muted">'+e(s.id+' · revision '+s.revision+' · '+s.grade+' · '+s.gameKind)+'</p><h1>'+e(s.title)+'</h1><section><h2>Mục tiêu và bối cảnh</h2><p>'+e(s.learningObjective)+'</p><p>'+e(s.scene)+'</p><p>'+e(s.prompt)+'</p></section><section><h2>Storyboard</h2><ol>'+s.storyboard.map(v=>'<li>'+e(v.text)+'</li>').join('')+'</ol></section><h2>Câu hỏi ứng viên</h2>'+questions+'<section><h2>Nguồn và giới hạn</h2><ul>'+s.sourceRefs.map(v=>'<li>'+e(v.id+' · '+v.locator)+'</li>').join('')+'</ul><p>'+e(s.limits)+'</p></section><section><h2>Art brief</h2>'+illustration+'<p>'+e(s.art.brief)+'</p><p>'+e(s.adultNote)+'</p></section><p>Review chuyên môn, sư phạm, quyền: PENDING.</p></main></html>';
}
