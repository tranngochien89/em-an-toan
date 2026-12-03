import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderReviewIndex,reviewPacketName,renderBatchReviewPage} from '../scripts/review-index.mjs';
const b=JSON.parse(await readFile(new URL('../content/authoring/scenarios.json',import.meta.url),'utf8'));
test('local index covers all 60 exact revision links in four groups',()=>{
 const html=renderReviewIndex(b);
 const links=[...html.matchAll(/href="([^"]+\.html)"/g)].map(m=>m[1]).sort();
 assert.deepEqual(links,b.scenarios.map(s=>reviewPacketName(s)+'.html').sort());
 assert.equal(new Set(links).size,60);assert.equal((html.match(/<section aria-labelledby=/g)||[]).length,4);
 assert.match(html,/KHÔNG DÙNG CHO TRẺ/);assert.match(html,/noindex,nofollow/);assert.match(html,/default-src 'none'/);
 assert.doesNotMatch(html,/<script|https?:\/\//i);
 const page=renderBatchReviewPage(b.scenarios[0],'');
 assert.match(page,/href="review-index.html"/);assert.match(page,/KHÔNG DÙNG CHO TRẺ/);
});
test('index fails closed on duplicate ids, invalid paths, wrong review status and incomplete bundle',()=>{
 for(const mutate of [v=>v.scenarios[0].id='../index',v=>v.scenarios[0].id=v.scenarios[1].id,v=>v.scenarios[0].status='published',v=>v.scenarios[0].releaseBlocked=false,v=>v.scenarios[0].revision=0,v=>v.scenarios.pop()]){
  const v=structuredClone(b);mutate(v);assert.throws(()=>renderReviewIndex(v));
 }
});
test('local reader escapes visible scenario title',()=>{
 const v=structuredClone(b);v.scenarios[0].title='<script>alert(1)</script>';
 const html=renderReviewIndex(v);assert.match(html,/&lt;script&gt;/);assert.ok(!html.includes('<script>'));
});
