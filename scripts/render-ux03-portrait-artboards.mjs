import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../docs/UX03/design-review/HF01.04",
);
const specs = JSON.parse(await fs.readFile(path.join(root, "portrait-artboards.json"), "utf8"));
const screensDir = path.join(root, "screens");
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const pageErrors = [];
const externalRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") pageErrors.push(message.text());
});
page.on("request", (request) => {
  if (!request.url().startsWith("file:")) externalRequests.push(request.url());
});
const rendered = [];
let minTarget = Infinity;
for (const screen of specs.screens) {
  const htmlName = `${screen.id.toLowerCase()}-${screen.slug}.html`;
  await page.goto(pathToFileURL(path.join(screensDir, htmlName)).href);
  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.evaluate(() => {
    const artboard = document.querySelector(".portrait-artboard");
    if (!artboard) throw new Error("Portrait artboard root is missing");
    const rect = artboard.getBoundingClientRect();
    const clickable = [...artboard.querySelectorAll("button,a,[role=button]")].map((element) => {
      const bounds = element.getBoundingClientRect();
      return [bounds.width, bounds.height];
    });
    return {
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      loadedImages: [...artboard.querySelectorAll("img")].map((image) => image.complete && image.naturalWidth > 0),
      targets: clickable,
    };
  });
  if (metrics.width !== 390 || metrics.height !== 844) {
    throw new Error(`${screen.id} artboard is ${metrics.width}×${metrics.height}, expected 390×844`);
  }
  if (metrics.scrollWidth > 390 || metrics.scrollHeight > 844) {
    throw new Error(`${screen.id} overflows 390×844: ${metrics.scrollWidth}×${metrics.scrollHeight}`);
  }
  if (metrics.loadedImages.some((loaded) => !loaded)) throw new Error(`${screen.id} contains an unloaded image`);
  for (const [width, height] of metrics.targets) {
    minTarget = Math.min(minTarget, width, height);
    if (width < 44 || height < 44) throw new Error(`${screen.id} has a target below 44×44 CSS px`);
  }
  const png = await page.screenshot({ fullPage: true, animations: "disabled" });
  if (png.readUInt32BE(16) !== 390 || png.readUInt32BE(20) !== 844) {
    throw new Error(`${screen.id} screenshot dimensions differ from 390×844`);
  }
  const filename = `${screen.id.toLowerCase()}-${screen.slug}.png`;
  await fs.writeFile(path.join(screensDir, filename), png);
  rendered.push({
    id: screen.id,
    title: screen.title,
    html: `screens/${htmlName}`,
    png: `screens/${filename}`,
    width: 390,
    height: 844,
    bytes: png.byteLength,
    sha256: crypto.createHash("sha256").update(png).digest("hex"),
    sourceAssets: [screen.art, ...(screen.characters ?? []).map((character) => `${character}.webp`)].filter(Boolean),
    fixtureStatus: "neutral illustrative reference; no learner progress or lesson data",
    rightsStatus: "inherited UX03 art; rights review pending",
  });
}
await browser.close();
if (pageErrors.length) throw new Error(`Browser errors: ${JSON.stringify(pageErrors)}`);
if (externalRequests.length) throw new Error(`External requests: ${JSON.stringify(externalRequests)}`);
const manifest = {
  schemaVersion: 1,
  task: "EAT-UX03-HF01.04",
  status: "REVIEW_CANDIDATE",
  renderer: "Chromium via Playwright, deviceScaleFactor 1",
  viewport: [390, 844],
  screenCount: rendered.length,
  allIndependentArtboards: true,
  pageErrors: pageErrors.length,
  externalRequests: externalRequests.length,
  minClickableTargetCssPx: Math.round(minTarget),
  screens: rendered,
  limits: [
    "Portrait references are review-only; they do not grant visual freeze, rights, educational approval, or child release.",
    "Static buttons communicate design references; runtime behavior is provided by the UX03 experience.",
    "Chromium screenshots are not physical-device or screen-reader testing.",
  ],
};
await fs.writeFile(path.join(root, "MANIFEST.json"), `${JSON.stringify(manifest, null, 2)}\n`);
const contractsPath = path.join(root, "portrait-contracts.json");
const contracts = JSON.parse(await fs.readFile(contractsPath, "utf8"));
for (const contract of contracts.screens ?? []) {
  const evidence = rendered.find((item) => item.id === contract.id);
  if (evidence) Object.assign(contract, { referencePng: evidence.png, referenceSha256: evidence.sha256, referenceBytes: evidence.bytes });
}
await fs.writeFile(contractsPath, `${JSON.stringify(contracts, null, 2)}\n`);
console.log(JSON.stringify({ status: "PASS", screens: rendered.length, viewport: manifest.viewport, minTargetCssPx: manifest.minClickableTargetCssPx, pageErrors: 0, externalRequests: 0 }));
