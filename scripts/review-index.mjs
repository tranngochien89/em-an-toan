import assert from 'node:assert/strict';
import {escapeHtml,renderReviewHtml} from './authoring-core.mjs';
export const reviewIndexName='review-index.html';
const topics=[['water-safety','Làng ven sông — An toàn dưới nước'],['fire-safety','Ngôi nhà — Phòng cháy và thoát hiểm'],['personal-safety','Khu phố — An toàn cá nhân'],['road-safety','Đường đến trường — An toàn giao thông']];
const grades={'primary-early':'Lớp 1–2','primary-late':'Lớp 3–5','lower-secondary':'Lớp 6–9'};
export function reviewPacketName(s){
 assert.match(s.id,/^(WATER|FIRE|PERSONAL|ROAD)-\d{3}$/);
 assert.ok(Number.isSafeInteger(s.revision)&&s.revision>=1&&s.revision<=4294967295,'Invalid revision');
 assert.equal(s.status,'draft');assert.equal(s.releaseBlocked,true);
 assert.ok(Object.hasOwn(grades,s.grade));assert.ok(topics.some(([id])=>id===s.topic));
 return s.id+'@'+s.revision;
}
export function renderBatchReviewPage(s,art){
 reviewPacketName(s);
 return renderReviewHtml(s,art).replace('<main>','<main><nav aria-label="Điều hướng duyệt"><a href="'+reviewIndexName+'">← Danh mục bản nháp</a></nav>');
}
export function renderReviewIndex(bundle){
 assert.equal(bundle.status,'draft');assert.equal(bundle.scenarios.length,60);
 const names=bundle.scenarios.map(reviewPacketName);
 assert.equal(new Set(bundle.scenarios.map(s=>s.id)).size,60);
 assert.equal(new Set(names).size,60);
 const e=escapeHtml;
 const blocks=topics.map(([topic,title])=>{
  const rows=bundle.scenarios.filter(s=>s.topic===topic).sort((a,b)=>a.id.localeCompare(b.id,'en'));
  assert.equal(rows.length,15);
  return '<section aria-labelledby="'+topic+'"><h2 id="'+topic+'">'+e(title)+'</h2><ul>'+rows.map(s=>'<li><a href="'+reviewPacketName(s)+'.html"><strong>'+e(s.title)+'</strong><span>'+e(s.id+' · r'+s.revision+' · '+grades[s.grade]+' · '+s.gameKind)+'</span></a><span class="pending">Chưa thẩm định</span></li>').join('')+'</ul></section>';
 }).join('');
 return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'"><title>Danh mục duyệt cục bộ — Em An Toàn</title><style>body{margin:0;font:16px/1.55 system-ui,sans-serif;background:#f3ebdb;color:#343f35}main{max-width:1040px;margin:auto;padding:clamp(14px,4vw,32px)}h1,h2{line-height:1.25;color:#315f46}h1{font-size:clamp(1.6rem,4vw,2.4rem)}h2{font-size:1.25rem}.warning{background:#fff5db;border:2px solid #a87b3e;padding:14px;border-radius:8px}.summary{font-weight:700}nav{display:flex;flex-wrap:wrap;gap:10px}a{color:#315f46}a:focus-visible{outline:3px solid #194e85;outline-offset:3px}nav a{display:inline-flex;min-height:44px;align-items:center;padding:0 10px;background:#fff8e8;border:1px solid #bba580;border-radius:5px}section{margin:26px 0}ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}li{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#fff8e8;border:1px solid #d6c3a0;padding:10px 14px;border-radius:6px}li a{display:block;min-height:44px;flex:1}li a span{display:block;font-size:.83rem;color:#655a49}.pending{font-size:.8rem;color:#72501f;white-space:nowrap}@media(max-width:520px){li{align-items:flex-start;flex-direction:column;gap:3px}}@media print{nav{display:none}li{break-inside:avoid}}</style></head><body><main><p class="warning"><strong>BẢN NHÁP REVIEW — KHÔNG DÙNG CHO TRẺ.</strong> Danh mục dành cho nhóm biên soạn và người thẩm định, lưu cục bộ. Không phải học liệu đã phê duyệt. Không xuất bản hoặc đưa vào PWA.</p><h1>Hồ sơ duyệt học liệu</h1><p class="summary">60 tình huống · 4 chủ đề · 0 phê duyệt trong bộ nháp này</p><nav aria-label="Chủ đề">'+topics.map(([id,title])=>'<a href="#'+id+'">'+e(title)+'</a>').join('')+'</nav>'+blocks+'<p>Quyền sử dụng, chuyên môn và sư phạm: chờ thẩm định độc lập. Mã băm trong REVIEW-REQUESTS.json dùng đối chiếu hồ sơ, không chứng minh phê duyệt.</p></main></body></html>';
}
