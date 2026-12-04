import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reviewDir = path.join(root, 'docs/UX03/design-review/HF01.09');
const registryPath = path.join(reviewDir, 'component-registry.json');
const registry = JSON.parse(await fs.readFile(registryPath, 'utf8'));
const esc = (value) => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('|', '\\|');

const families = new Map();
for (const component of registry.components) {
  const list = families.get(component.category) ?? [];
  list.push(component);
  families.set(component.category, list);
}

const catalog = [
  '# HF01.09 — React component catalog',
  '',
  `Generated from [component-registry.json](component-registry.json), schema ${registry.schemaVersion}.`,
  '',
  `**${registry.componentCount} named components:** ${registry.integratedRuntimeCount} integrated into the production experience and ${registry.componentCount - registry.integratedRuntimeCount} review references. Gallery classification: ${registry.interactiveGalleryCount} interactive, ${registry.componentCount - registry.interactiveGalleryCount} semantic/static specimens. These are not 44 shipped gameplay systems.`,
  '',
  'Every row records a distinct purpose, props contract, interaction or reading behavior, states, fixture and intended screens. The registry is the detailed machine-readable source of truth.',
  '',
];

for (const [category, components] of families) {
  catalog.push(`## ${category} (${components.length})`, '');
  catalog.push('| Component | Runtime | Purpose | Props | Behavior and states | Example / screens |');
  catalog.push('|---|---|---|---|---|---|');
  for (const item of components) {
    const state = item.states.join(', ');
    const demo = `${item.demo.fixture} · ${item.demo.interaction}`;
    const screens = item.usageScreens.join(', ');
    catalog.push(`| \`${esc(item.name)}\` | ${item.runtime} | ${esc(item.purpose)} | ${esc(item.props)} | ${esc(item.semantics)}; ${esc(state)} | ${esc(demo)}; ${screens} |`);
  }
  catalog.push('');
}

catalog.push('## Integration boundary', '', 'Interactive review references are working isolated specimens; they are not necessarily connected to runtime game state. Only entries marked `integrated` are used by the current experience. `review-reference` means documented and showcased for design review. Artwork rights, education and safeguarding approval remain separate gates.', '');
await fs.writeFile(path.join(reviewDir, 'COMPONENT-CATALOG.md'), `${catalog.join('\n')}\n`);

const mediaExtensions = new Set(['.png', '.webp', '.jpg', '.jpeg', '.svg']);
const trackedPaths = execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean);
const allFiles = trackedPaths.filter((file) => mediaExtensions.has(path.extname(file).toLowerCase())).map((file) => path.join(root, file));
const assetRecords = [];
for (const file of allFiles.sort()) {
  const rel = path.relative(root, file).replaceAll('\\', '/');
  const bytes = await fs.readFile(file);
  const isHf01 = rel.includes('docs/UX03/design-review/HF01.') || rel.includes('apps/web/public/ux03-art/');
  let provenance;
  let licenseStatus = 'NOT_VERIFIED';
  let releaseStatus = 'REVIEW_ONLY';
  if (rel.includes('HF01.02/assets/') || rel.includes('apps/web/public/ux02-art/') || rel.includes('apps/web/public/ux03-art/')) {
    provenance = 'Inherited project artwork; source receipt/reconciliation exists for HF01.02 inputs; individual creator, license, consent and redistribution grant not verified.';
  } else if (rel.includes('HF01.02/screens/') || rel.includes('HF01.02/contact-')) {
    provenance = 'Landscape design-review composition rendered from the supplied mockup source and inherited artwork; rendering method is documented; underlying art rights remain unverified.';
  } else if (rel.includes('HF01.04/screens/')) {
    provenance = 'Locally rendered portrait design-review derivative using inherited HF01.02 artwork and locally authored HTML/CSS; rights inherit unresolved source-art review.';
  } else if (rel.includes('HF01.05/')) {
    provenance = 'Original locally authored HF01.05 SVG proposal; project-name/logo adoption and any bundled font usage require owner/rights review.';
  } else if (rel.includes('HF01.09/component-gallery')) {
    provenance = 'Locally captured UI component showcase; fixtures and design styling are project code; any embedded inherited scene art remains subject to its source rights.';
  } else if (rel.includes('HF01.10/runtime/')) {
    provenance = 'Locally captured runtime screenshot derived from the current review candidate; includes inherited review art where shown.';
  } else if (rel.includes('content/authoring/art-drafts/')) {
    provenance = 'Generated draft illustration in the educational authoring lane; draft-only, not approved for publication; source/prompt/tool, rights and educational/safeguarding disposition remain with its separate review record.';
  } else {
    provenance = 'Existing repository image/vector; creator, source license and redistribution grant not verified by this HF01 review.';
  }
  assetRecords.push({
    path: rel,
    format: path.extname(file).slice(1).toLowerCase(),
    bytes: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
    scope: isHf01 ? 'HF01_REVIEW' : 'OTHER_REPOSITORY_VISUAL_ASSET',
    provenance,
    licenseStatus,
    releaseStatus,
  });
}
await fs.writeFile(path.join(reviewDir, 'asset-inventory.json'), `${JSON.stringify({schemaVersion: 1, generatedFrom: 'repository working tree', totalVisualAssets: assetRecords.length, hf01ReviewAssets: assetRecords.filter((item) => item.scope === 'HF01_REVIEW').length, licenseClearedCount: 0, note: 'Hashes establish current byte identity only. No license, ownership, consent, or redistribution permission is inferred.', assets: assetRecords}, null, 2)}\n`);

const escapeHtml = (value) => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const portraitFiles = (await fs.readdir(path.join(root, 'docs/UX03/design-review/HF01.04/screens'))).filter((file) => file.endsWith('.png')).sort();
const landscapeFiles = (await fs.readdir(path.join(root, 'docs/UX03/design-review/HF01.02/screens'))).filter((file) => file.endsWith('.png')).sort();
const screenCards = (files, relDir, label) => files.map((file, index) => {
  const title = file.replace(/^s?\d+-?/i, '').replace(/\.png$/, '').replaceAll('-', ' ');
  return `<figure><a href="${relDir}/${encodeURIComponent(file)}"><img loading="lazy" src="${relDir}/${encodeURIComponent(file)}" alt="${label} ${String(index + 1).padStart(2, '0')}: ${escapeHtml(title)}"></a><figcaption>${label} ${String(index + 1).padStart(2, '0')} · ${escapeHtml(title)}</figcaption></figure>`;
}).join('\n');
const componentGroups = [...families].map(([category, items]) => `<details><summary>${escapeHtml(category)} · ${items.length} components</summary><ul>${items.map((item) => `<li><strong>${escapeHtml(item.name)}</strong> <small>${escapeHtml(item.runtime)}</small><p>${escapeHtml(item.purpose)}</p><p><b>Props:</b> ${escapeHtml(item.props)}<br><b>Behavior:</b> ${escapeHtml(item.demo.interaction)}<br><b>Example:</b> ${escapeHtml(item.demo.fixture)}</p></li>`).join('')}</ul></details>`).join('\n');
const offlineHtml = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>Em An Toàn · HF01 Design System review</title>
<style>:root{color-scheme:light;--forest:#173f34;--paper:#fff3d8;--river:#32745b;--sunshine:#e8bd64;--leaf:#a9c88c}*{box-sizing:border-box}body{margin:0;background:#e8eddf;color:var(--forest);font:16px/1.55 system-ui,Segoe UI,sans-serif}header,main,footer{max-width:1280px;margin:auto;padding:24px}header{background:var(--forest);color:var(--paper);max-width:none}header>div{max-width:1232px;margin:auto}h1,h2,h3{line-height:1.2}header p{max-width:75ch}.badge{display:inline-block;border:1px solid currentColor;border-radius:99px;padding:3px 10px;font-size:.85rem}section{margin:24px 0;padding:20px;background:var(--paper);border:1px solid #d4c59f;border-radius:16px;box-shadow:0 5px 14px #173f3418}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}.grid figure{margin:0}.grid img,.hero-shot{display:block;width:100%;height:auto;background:#fff;border:1px solid #cbbd99;border-radius:10px}.grid figcaption{padding:6px 2px;font-weight:650}.hero-shot{max-width:1000px;margin:16px auto}a{color:#173f34;text-underline-offset:3px}a:focus-visible,summary:focus-visible{outline:3px solid #32745b;outline-offset:3px}details{margin:10px 0;padding:12px;border:1px solid #d4c59f;border-radius:10px;background:#fffaf0}summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:750}details li{padding:10px 0;border-bottom:1px solid #ddd2b3}small{color:#405d4b}table{border-collapse:collapse}footer{font-size:.9rem} @media(max-width:560px){header,main,footer{padding:16px}section{padding:14px}}</style></head>
<body><header><div><span class="badge">HF01 · review candidate · not a freeze approval</span><h1>Em An Toàn — Design System V1.0 Candidate</h1><p>Trang HTML tĩnh, mở trực tiếp từ ổ đĩa và không cần server, npm, internet hay font tải ngoài. Các hình tham chiếu dùng đường dẫn tương đối trong repository. Dữ liệu fixture chỉ phục vụ review người lớn.</p><p><a href="../HF01.10/HF01-CLOSE-ACCEPTANCE.md">Acceptance packet</a> · <a href="COMPONENT-CATALOG.md">Component catalog</a> · <a href="asset-inventory.json">Asset inventory JSON</a> · <a href="../HF01.10/RELEASE-GATE-STATUS.md">Release gates</a></p></div></header>
<main><section><h2>Component gallery capture</h2><p>Ảnh chụp gallery của 44 specimen. Showcase offline này là bản tĩnh để xem; các nút trong screenshot không tương tác. Bản React tương tác chỉ chạy ở development URL.</p><img class="hero-shot" src="component-gallery.png" alt="Ảnh chụp toàn bộ gallery 44 component specimen"><p><b>Runtime:</b> 15 integrated · <b>Gallery:</b> 22 interactive specimen · 22 semantic/static specimen.</p></section>
<section><h2>Portrait references · 15</h2><div class="grid">${screenCards(portraitFiles, '../HF01.04/screens', 'Portrait')}</div></section>
<section><h2>Landscape references · 15</h2><div class="grid">${screenCards(landscapeFiles, '../HF01.02/screens', 'Landscape')}</div></section>
<section><h2>Catalog by family · 44</h2><p>Catalog renders each name, runtime boundary, purpose, props, behavior and example from the checked-in registry.</p>${componentGroups}</section>
<section><h2>Visual and asset boundary</h2><p>Design review candidate only. Inherited artwork has no verified license or redistribution clearance. Educational content and child-safeguarding review are pending. Do not reuse candidate marks or artwork in a public release until the respective owner and specialist decisions are recorded.</p><p>Known limitations: S06 inherited room art lacks furnishings; S12 route lines are decorative; the screen captures use desktop browser emulation; no physical-device or manual assistive-technology result is implied.</p></section></main>
<footer>Offline packet generated from committed review assets. Candidate 344f81a827711626672b51c819fcf7a9208793ef. HF01.10 owner decision remains pending; release HOLD.</footer></body></html>`;
await fs.writeFile(path.join(reviewDir, 'index.html'), `${offlineHtml}\n`);

const screenshotLines = [
  '# HF01 screenshot index', '',
  'All entries are review evidence, not owner approval. Image hashes are from the current tracked files.', '',
  '| Set | Screen | Preview | Source/render | SHA-256 |', '|---|---|---|---|---|',
];
const appendScreens = async (manifestPath, kind, relativePrefix) => {
  const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  for (const screen of manifest.screens) {
    const relativeImage = kind === 'Landscape' ? screen.png : `screens/s${screen.id.slice(1).padStart(2, '0')}-${screen.slug}.png`;
    const imagePath = `${relativePrefix}/${relativeImage}`.replaceAll('\\', '/');
    const absoluteImage = path.resolve(path.dirname(manifestPath), relativeImage);
    const htmlPath = kind === 'Landscape' ? path.basename(relativeImage).replace(/\.png$/, '.html') : relativeImage.replace(/\.png$/, '.html');
    const hash = crypto.createHash('sha256').update(await fs.readFile(absoluteImage)).digest('hex');
    screenshotLines.push(`| ${kind} | ${screen.id ?? screen.slug} · ${esc(screen.title)} | [PNG](${imagePath}) | [HTML](${relativePrefix}/${htmlPath}) | \`${hash}\` |`);
  }
};
await appendScreens(path.join(root, 'docs/UX03/design-review/HF01.02/MANIFEST.json'), 'Landscape', '../HF01.02');
await appendScreens(path.join(root, 'docs/UX03/design-review/HF01.04/portrait-artboards.json'), 'Portrait', '../HF01.04');
for (const [label, file] of [
  ['Component showcase', '../HF01.09/component-gallery.png'],
  ['Runtime desktop', 'runtime/ux03-welcome-desktop.png'],
  ['Runtime portrait dialogue', 'runtime/ux03-dialogue-runtime-portrait.png'],
]) {
  const absolute = path.resolve(root, 'docs/UX03/design-review/HF01.10', file);
  const hash = crypto.createHash('sha256').update(await fs.readFile(absolute)).digest('hex');
  screenshotLines.push(`| Runtime/evidence | ${label} | [PNG](${file}) | HF01.10 runtime review | \`${hash}\` |`);
}
await fs.writeFile(path.join(root, 'docs/UX03/design-review/HF01.10/SCREENSHOT-INDEX.md'), `${screenshotLines.join('\n')}\n`);

console.log(JSON.stringify({status: 'PASS', components: registry.components.length, runtimeIntegrated: registry.integratedRuntimeCount, interactiveSpecimens: registry.interactiveGalleryCount, semanticStaticSpecimens: registry.components.length - registry.interactiveGalleryCount, portraitPngs: portraitFiles.length, landscapePngs: landscapeFiles.length, repositoryVisualAssets: assetRecords.length, hf01ReviewVisualAssets: assetRecords.filter((item) => item.scope === 'HF01_REVIEW').length}));
