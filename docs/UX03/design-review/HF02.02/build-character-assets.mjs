import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const base = resolve(root, '../../../..');
const spec = JSON.parse(await readFile(join(root, 'roster-source.json'), 'utf8'));
const prompts = {
  'CH-SAO':'Original friendly five-point golden star mascot with leaf-green scarf, attentive eyes and open welcoming gesture; isolated full figure, clear clean silhouette. Match internally generated Em An Toàn Mekong storybook style, frozen forest/cream/river/ochre/leaf palette, refined 2D illustration, child-safe, no text, logo or scenery.',
  'CH-AN':'Original Vietnamese primary-school learner, dark hair tied back, forest-green shirt and ochre backpack, curious gentle smile; full body, isolated. Match internally generated Em An Toàn Mekong storybook style and frozen palette, clean silhouette, child-safe, no text, logo or scenery.',
  'CH-MINH':'Original Vietnamese primary-school learner with short textured dark hair, green clothing and small bag/notebook, friendly observant expression; full body, isolated. Match internally generated Em An Toàn Mekong storybook style and frozen palette, child-safe, no text, logo or scenery.',
  'CH-LINH':'Original Vietnamese secondary-school peer about 13, blue-green overshirt and notebook, thoughtful friendly expression; full body, isolated. Preserve older-peer role, not adult authority. Match internally generated Em An Toàn storybook style and frozen palette, child-safe, no text, logo or scenery.',
  'CH-MAI':'Original Vietnamese primary learner with short curly bob, small leaf clip, green shirt and ochre sketchbook pouch; friendly expressive pose. Match internally generated Em An Toàn Mekong storybook style and frozen palette, clean silhouette, no text/logo/scenery.',
  'CH-BAO':'Original Vietnamese primary learner with dark glasses, ochre overshirt and green backpack, calm friendly smile; full body, isolated. Match internally generated Em An Toàn storybook style and frozen palette, no text/logo/scenery.',
  'CH-QUYNH':'Original Vietnamese primary learner with short bob and visible everyday hearing aid, green vest and ochre pouch, confident gentle expression; full body, isolated. Disability device is ordinary design detail, not a plot device. Match internally generated storybook style and frozen palette.',
  'CH-DUY':'Original Vietnamese primary learner with close-cropped dark hair, pale shirt and blue-green overshirt, friendly observant pose; full body, isolated. Match internally generated Em An Toàn storybook style and frozen palette, child-safe, no text/logo/scenery.',
  'CH-TUAN':'Original Vietnamese secondary-school peer about 14, neat short dark hair, forest-green overshirt, cream shirt, canvas satchel and folded map; friendly thoughtful expression, full body, isolated. Match internally generated Em An Toàn storybook style and frozen palette, no text/logo/scenery.',
  'CH-HUYEN':'Original Vietnamese secondary-school peer about 14, shoulder-length dark hair in low side ponytail, green school jacket and plain ochre notebook; confident warm expression, full body, isolated. Match internally generated Em An Toàn storybook style and frozen palette, no text/logo/scenery.',
  'CH-HANH':'Original approachable Vietnamese adult woman teacher about 35, low bun, modest dark-green long tunic with green trim and practical trousers, cream notebook and open welcoming gesture; full body, isolated. Calm, non-intimidating, match internally generated Em An Toàn storybook style and frozen palette; no logo/text/scenery.',
  'CH-SON':'Original kind Vietnamese adult male community librarian about 45, short salt-and-pepper hair, cream shirt, forest-green utility vest, two plain books and welcoming open gesture; full body, isolated. Non-intimidating, match internally generated Em An Toàn storybook style and frozen palette; no logo/text/scenery.'
};
const ids = new Set();
const records = [];
for (const character of spec.characters) {
  if (ids.has(character.id)) throw new Error(`Duplicate character id: ${character.id}`);
  ids.add(character.id);
  const path = `art/characters/${character.id}.png`;
  const bytes = await readFile(join(root, path));
  if (bytes.length < 100_000 || !bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) throw new Error(`Invalid/small PNG: ${path}`);
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20), colorType = bytes[25];
  if (width < 512 || height < 512 || colorType !== 6) throw new Error(`PNG must be >=512px and RGBA: ${path} (${width}x${height}, type ${colorType})`);
  records.push({ ...character, path, width, height, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex'), format: 'PNG', alphaChannel: true,
    creation: { method: 'OpenAI image generation tool, generated as an original asset for EAT-UX03-HF02.02 on 2026-12-04; transparent background requested; no third-party art imported.', prompt: prompts[character.id], styleReference: 'Internally generated CH-MAI task asset only; no external artwork or existing game character was used as a visual reference.' },
    provenance: 'New candidate design created for this task. Built-in image generation; final PNG master committed here. No third-party art imported.', rightsStatus: 'PENDING_SPECIALIST_REVIEW', visualStatus: 'PENDING_OWNER_AND_PHASE_REVIEW', accessibilityStatus: 'PENDING_SPECIALIST_REVIEW', safeguardingStatus: 'PENDING_SPECIALIST_REVIEW' });
}
if (records.length < 8 || records.length > 12) throw new Error(`Expected 8-12 characters; got ${records.length}`);
const manifest = { schemaVersion: 1, task: spec.task, baseline: spec.baseline, generatedOn: spec.date, visualDirection: spec.visualDirection,
  purpose: 'Internal adult review only; not approved for public child-facing routes.', rightsClearance: 'PENDING_SPECIALIST_REVIEW', characters: records };
await writeFile(join(root, 'character-asset-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const cards = records.map(c => `<article class="card" data-id="${c.id}"><img src="${c.path}" alt="${c.alt}" loading="lazy"><div class="meta"><p class="tag">${c.category.replaceAll('_',' ')} · ${c.ageBand}</p><h2>${c.name} <small>${c.id}</small></h2><p>${c.role}</p><details><summary>Asset facts</summary><p>${c.width} × ${c.height}px · ${(c.bytes / 1048576).toFixed(2)} MiB · PNG with alpha</p><code>${c.sha256}</code></details></div></article>`).join('\n');
const html = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HF02.02 · Character review</title><style>:root{color-scheme:light;--forest:#173f34;--paper:#fff3d8;--river:#32745b;--sun:#e8bd64;--leaf:#a9c88c}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--forest);font:16px/1.5 system-ui,sans-serif}header{padding:2rem max(1rem,calc((100vw - 1200px)/2));background:var(--forest);color:var(--paper)}header p{max-width:70ch}main{max-width:1200px;margin:auto;padding:1rem}.notice{border:2px solid #9a5b24;border-radius:12px;background:#fff9ea;padding:1rem;margin:1rem 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem}.card{overflow:hidden;border:1px solid #c5b995;border-radius:18px;background:#fffaf0;box-shadow:0 4px 14px #173f3418}.card img{display:block;width:100%;height:auto;aspect-ratio:2/3;object-fit:contain;background:linear-gradient(45deg,#edf0e6 25%,transparent 25%),linear-gradient(-45deg,#edf0e6 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#edf0e6 75%),linear-gradient(-45deg,transparent 75%,#edf0e6 75%);background-size:24px 24px;background-position:0 0,0 12px,12px -12px,-12px 0}.meta{padding:1rem}.tag{color:var(--river);text-transform:uppercase;font-weight:700;font-size:.78rem;letter-spacing:.04em}h2{margin:.2rem 0;font-size:1.25rem}small{font-size:.7rem;color:#536a5e}details{font-size:.82rem}code{overflow-wrap:anywhere;font-size:.7rem}footer{padding:2rem;text-align:center} @media(max-width:480px){header{padding:1.4rem 1rem}}</style><header><p>Em An Toàn · HF02.02 · Candidate set</p><h1>Character art review</h1><p>12 original character candidates aligned to the HF02.01 direction and frozen HF01 palette. This standalone page works offline when kept beside the <code>art/characters</code> folder.</p></header><main><section class="notice"><strong>INTERNAL ADULT REVIEW ONLY.</strong> Not approved for public child-facing routes. Rights clearance, educational suitability, cultural representation, accessibility, safeguarding and owner visual acceptance remain pending. Do not stage publicly without authenticated access controls.</section><section class="grid" aria-label="Character candidates">${cards}</section></main><footer>Generated for EAT-UX03-HF02.02 · Preview only · No deployment authorization</footer></html>`;
await writeFile(join(root, 'showcase.html'), html);

const output = resolve(root, 'review-only-packages');
await mkdir(output, { recursive: true });
for (const [group, selected] of [['group-a-learners', records.slice(0,4)], ['group-b-learners', records.slice(4,8)], ['group-c-supporters', records.slice(8,12)], ['complete-set', records]]) {
  const dir = join(output, group);
  await mkdir(join(dir, 'art/characters'), { recursive: true });
  const subset = { ...manifest, package: group, characters: selected };
  await writeFile(join(dir, 'character-asset-manifest.json'), `${JSON.stringify(subset,null,2)}\n`);
  let page = html;
  for (const c of records) if (!selected.includes(c)) page = page.replace(new RegExp(`<article class="card" data-id="${c.id}">[\\s\\S]*?<\\/article>`), '');
  await writeFile(join(dir, 'index.html'), page);
  for (const c of selected) await copyFile(join(root, c.path), join(dir, c.path));
  await writeFile(join(dir, 'README.md'), `# ${group}\n\nOffline adult-review package for EAT-UX03-HF02.02. Contains ${selected.length} original candidate character assets. Review only: keep behind authenticated access if staged. Rights, educational, representation, accessibility and safeguarding approvals are pending. Do not use in public child-facing routes or production.\n`);
}
console.log(`Built ${records.length} manifest records, standalone showcase and ${4} review-only packages.`);
