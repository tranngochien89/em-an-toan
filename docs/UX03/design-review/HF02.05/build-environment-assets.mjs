import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=dirname(fileURLToPath(import.meta.url));
const source=JSON.parse(await readFile(join(root,'scene-roster.json'),'utf8'));
const seenIds=new Set(),seenFiles=new Set(),scenes=[];
const geometryNotes={
 'ENV-01':'Broad dry path fills foreground; bank and calm water are beyond the path. Water-edge playability requires safety review.',
 'ENV-02':'Open tiled courtyard spans foreground; veranda anchors midground; trees frame the far edges.',
 'ENV-03':'Continuous covered tile floor; classroom doors and veranda columns provide repeated horizontal anchors.',
 'ENV-04':'Open floor in front; low shelves line the rear/side walls; reading table and stools are central low obstacles.',
 'ENV-05':'Paved lane opens toward the right; bicycle is parked at the home edge; building fronts and plants line sides.',
 'ENV-06':'Clear paved foreground; produce tables form a stable rear edge beneath awnings.',
 'ENV-07':'Uninterrupted hall floor; benches stay against perimeter walls; wide central entry remains open.',
 'ENV-08':'Broad paved foreground and planted strip separate the path from pond scenery; water use requires safety review.',
 'ENV-09':'Covered walkway floor remains open through center; bench and planters stay at the side.',
 'ENV-10':'Tiled open yard spans foreground; veranda and table sit left; garden/tree forms the back edge.',
 'ENV-11':'Dry path dominates foreground; orchard rows establish midground; canal is beyond a planted raised bank.',
 'ENV-12':'Desks group left; clear aisle leads across open floor; blank board and teacher table anchor right wall.'
};
for(const item of source.characters){
  if(seenIds.has(item.id))throw new Error(`Duplicate scene id ${item.id}`);seenIds.add(item.id);
  if(seenFiles.has(item.file))throw new Error(`Duplicate image file ${item.file}`);seenFiles.add(item.file);
  const bytes=await readFile(join(root,'art/environments',item.file));
  if(!bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))throw new Error(`Invalid PNG ${item.file}`);
  const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
  if(width<1200||height<800)throw new Error(`Image too small ${item.file}: ${width}x${height}`);
  scenes.push({...item,path:`art/environments/${item.file}`,width,height,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),format:'PNG',alpha:false,
    creation:{method:'OpenAI image-generation tool; original landscape scene generated for EAT-UX03-HF02.05 on 2026-12-04.',styleReference:'First environment asset generated in this task, then used as an internal-only style reference for subsequent scenes; no external artwork imported.',promptSummary:`Original Vietnamese ${item.setting} environment; open reusable landscape game composition; no people, UI, text, logo or known franchise; frozen Em An Toàn palette and inked watercolor-gouache style.`},
    geometryReview:`Visual check: ${geometryNotes[item.id]} No embedded UI/text/logo observed. Human/local-scene review pending.`,
    provenance:'New candidate environment art created for this task; no third-party artwork imported.',rightsStatus:'PENDING_SPECIALIST_REVIEW',visualStatus:'PENDING_OWNER_AND_PHASE_REVIEW',localizationStatus:'PENDING_VIETNAMESE_REVIEW',safeguardingStatus:'PENDING_SPECIALIST_REVIEW'});
}
if(scenes.length<12||scenes.length>16)throw new Error(`Expected 12-16 scenes; got ${scenes.length}`);
const manifest={schemaVersion:1,task:source.task,baseline:source.baseline,generatedOn:source.date,visualDirection:source.visualDirection,purpose:'Internal adult review only; not approved for child-facing runtime.',rightsClearance:'PENDING_SPECIALIST_REVIEW',scenes};
await writeFile(join(root,'environment-asset-manifest.json'),`${JSON.stringify(manifest,null,2)}\n`);
const card=(s,src)=>`<article class="card" data-id="${s.id}"><img src="${src}" alt="${s.alt}" loading="lazy"><div class="body"><p class="tag">${s.id} · ${s.setting}</p><h2>${s.name}</h2><p>${s.description}</p><details><summary>Asset facts</summary><p>${s.width} × ${s.height}px · ${(s.bytes/1048576).toFixed(2)} MiB · PNG</p><code>${s.sha256}</code></details></div></article>`;
const css=`:root{--forest:#173f34;--paper:#fff3d8;--river:#32745b;--sun:#e8bd64;--leaf:#a9c88c}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--forest);font:16px/1.5 system-ui,sans-serif}header{padding:2rem max(1rem,calc((100vw - 1240px)/2));background:var(--forest);color:var(--paper)}header p{max-width:70ch}main{max-width:1240px;margin:auto;padding:1rem}.notice{border:2px solid #9a5b24;border-radius:12px;background:#fff9ea;padding:1rem;margin:1rem 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:1rem}.card{overflow:hidden;border:1px solid #c5b995;border-radius:16px;background:#fffaf0;box-shadow:0 4px 14px #173f3418}.card img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;background:#dce4cc}.body{padding:1rem}.tag{color:var(--river);text-transform:uppercase;font-weight:700;font-size:.78rem;letter-spacing:.04em}h2{margin:.2rem 0;font-size:1.25rem}details{font-size:.82rem}code{overflow-wrap:anywhere;font-size:.7rem}footer{padding:2rem;text-align:center}@media(max-width:480px){header{padding:1.4rem 1rem}}`;
const head='<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HF02.05 · Environment review</title><style>'+css+'</style><header><p>Em An Toàn · HF02.05 · Candidate set</p><h1>Environment art review</h1><p>12 original landscape settings; no character, game UI, or text embedded. Keep this task folder intact to open packages offline.</p></header><main><section class="notice"><strong>INTERNAL ADULT REVIEW ONLY.</strong> Not approved for public child-facing routes. Rights, local setting, educational suitability, accessibility, safeguarding and owner visual acceptance remain pending. Authenticated access is required for staging.</section><section class="grid" aria-label="Environment candidates">';
const foot='</section></main><footer>Generated for EAT-UX03-HF02.05 · Review only · Production HOLD</footer></html>';
const page=manifest.scenes.map(s=>card(s,s.path)).join('\n');
await writeFile(join(root,'showcase.html'),head+page+foot);
const groups=[['group-a-school-and-river',scenes.slice(0,4)],['group-b-neighborhood',scenes.slice(4,8)],['group-c-community-and-home',scenes.slice(8,12)]];
for(const [name,items] of groups){const dir=join(root,'review-only-packages',name);await mkdir(dir,{recursive:true});const sub={...manifest,package:name,scenes:items};await writeFile(join(dir,'environment-asset-manifest.json'),`${JSON.stringify(sub,null,2)}\n`);const html=head+items.map(s=>card(s,`../../art/environments/${s.file}`)).join('\n')+foot;await writeFile(join(dir,'index.html'),html);await writeFile(join(dir,'README.md'),`# ${name}\n\nOffline review package group with ${items.length} environment art candidates. It references shared master images at ../../art/environments; distribute the full docs/UX03/design-review/HF02.05 folder to preserve offline links. Adult review only. Rights, local setting, education, accessibility and safeguarding reviews remain pending. Do not use on public child-facing routes or production.\n`);}
console.log(`Built ${scenes.length} environment manifest records, offline showcase and ${groups.length} shared-master review groups.`);
