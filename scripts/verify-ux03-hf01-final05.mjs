import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const designDir = path.join(root, 'docs/UX03/design-review');
const systemDir = path.join(designDir, 'HF01.09');
const registry = JSON.parse(await fs.readFile(path.join(systemDir, 'component-registry.json'), 'utf8'));
const assets = JSON.parse(await fs.readFile(path.join(systemDir, 'asset-inventory.json'), 'utf8'));
const acceptance = JSON.parse(await fs.readFile(path.join(designDir, 'HF01.10/freeze-candidate.json'), 'utf8'));
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const listPngs = async (folder) => (await fs.readdir(folder)).filter((name) => name.endsWith('.png'));

assert(registry.componentCount === 44 && registry.components.length === 44, 'component registry must contain 44 named entries');
assert(new Set(registry.components.map((item) => item.name)).size === 44, 'component names must be unique');
assert(registry.integratedRuntimeCount === registry.components.filter((item) => item.runtime === 'integrated').length, 'runtime classification count mismatch');
assert(registry.integratedRuntimeCount === 15, 'expected 15 runtime components');
assert(registry.interactiveGalleryCount === registry.components.filter((item) => item.interactive).length, 'interactive specimen count mismatch');
assert(registry.interactiveGalleryCount === 22, 'expected 22 interactive specimens');
for (const item of registry.components) assert(item.purpose && item.props && item.demo?.fixture && item.demo?.interaction && item.states?.length, `incomplete component contract: ${item.name}`);

const portrait = await listPngs(path.join(designDir, 'HF01.04/screens'));
const landscape = await listPngs(path.join(designDir, 'HF01.02/screens'));
assert(portrait.length === 15, `expected 15 portrait PNGs; found ${portrait.length}`);
assert(landscape.length === 15, `expected 15 landscape PNGs; found ${landscape.length}`);
assert(assets.totalVisualAssets === assets.assets.length && assets.licenseClearedCount === 0, 'asset inventory must be complete and must not imply rights clearance');
assert(assets.assets.every((asset) => asset.licenseStatus === 'NOT_VERIFIED' && asset.sha256.length === 64), 'every visual asset requires a current hash and explicit unverified license status');
assert(acceptance.decision === 'PENDING_OWNER_APPROVAL' && acceptance.approvedBy === null && acceptance.approvedAt === null && acceptance.approvalEvidence === null && acceptance.releaseStatus === 'HOLD', 'protected owner/release gate changed unexpectedly');

const html = await fs.readFile(path.join(systemDir, 'index.html'), 'utf8');
assert(!/https?:\/\//i.test(html) && !/localhost/i.test(html) && !/<iframe\b/i.test(html), 'offline showcase must not rely on server or external URL');
const screenshotIndex = await fs.readFile(path.join(designDir, 'HF01.10/SCREENSHOT-INDEX.md'), 'utf8');
assert((screenshotIndex.match(/^\| (Landscape|Portrait) \|/gm) ?? []).length === 30, 'screenshot index must enumerate all 30 artboards');
for (const asset of assets.assets) await fs.access(path.join(root, asset.path));

const browser = await chromium.launch({headless: true});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(new URL(`file:///${path.join(systemDir, 'index.html').replaceAll('\\', '/')}`).href);
  await page.evaluate(async () => {
    const images = [...document.images];
    for (const image of images) image.loading = 'eager';
    await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
  });
  const report = await page.evaluate(() => ({
    title: document.title,
    images: [...document.images].map((image) => ({alt: image.alt, loaded: image.complete && image.naturalWidth > 0})),
    accordions: document.querySelectorAll('details').length,
    catalogNames: [...document.querySelectorAll('strong')].length,
    externalAssets: [...document.images].filter((image) => /^https?:/i.test(image.src)).length,
  }));
  assert(report.title.includes('HF01 Design System'), 'offline page title not rendered');
  assert(report.images.length === 31 && report.images.every((image) => image.loaded && image.alt), `offline showcase has a missing image or unnamed preview: ${JSON.stringify(report.images.filter((image) => !image.loaded || !image.alt).slice(0, 5))}`);
  assert(report.accordions === 7 && report.catalogNames === 44, 'offline component catalog did not render all component families');
  assert(report.externalAssets === 0 && errors.length === 0, 'offline page attempted an external asset or emitted a browser error');
  await page.keyboard.press('Tab');
  console.log(JSON.stringify({status: 'PASS', componentCount: registry.componentCount, runtimeIntegrated: registry.integratedRuntimeCount, interactiveSpecimens: registry.interactiveGalleryCount, semanticStaticSpecimens: registry.componentCount - registry.interactiveGalleryCount, portraitScreens: portrait.length, landscapeScreens: landscape.length, totalTrackedVisualAssets: assets.totalVisualAssets, hf01VisualAssets: assets.hf01ReviewAssets, offlineImagesLoaded: report.images.length, offlineCatalogComponents: report.catalogNames, ownerApproval: acceptance.decision, releaseGate: acceptance.releaseStatus}));
} finally {
  await browser.close();
}
