#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.resolve(
  process.argv[2] ?? "C:/project/ai/input/EAT-UX03-HF01.02-15-Mockups",
);
const reviewRoot = path.join(repoRoot, "docs/UX03/design-review/HF01.02");
const fail = (message) => {
  throw new Error(message);
};
const hash = async (file) =>
  crypto.createHash("sha256").update(await fs.readFile(file)).digest("hex");
const readJson = async (file) => JSON.parse(await fs.readFile(file, "utf8"));

async function inventory(root, parent = root) {
  const entries = await fs.readdir(parent, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const absolute = path.join(parent, entry.name);
    const relative = path.relative(root, absolute).split(path.sep).join("/");
    if (entry.isSymbolicLink()) fail(`Symlink is not allowed: ${relative}`);
    if (relative.split("/").some((part) => part === "." || part === "..")) {
      fail(`Unsafe package path: ${relative}`);
    }
    if (entry.isDirectory()) result.push(...(await inventory(root, absolute)));
    else if (entry.isFile()) result.push(relative);
    else fail(`Unsupported filesystem entry: ${relative}`);
  }
  return result;
}

const sourceManifestPath = path.join(packageRoot, "MANIFEST.json");
const sourceManifest = await readJson(sourceManifestPath);
const committedManifest = await readJson(path.join(reviewRoot, "MANIFEST.json"));
if (JSON.stringify(sourceManifest) !== JSON.stringify(committedManifest)) {
  fail("Extracted MANIFEST.json does not match the committed review manifest.");
}
if (sourceManifest.screenCount !== 15 || sourceManifest.screens.length !== 15) {
  fail("Manifest must define exactly 15 screens.");
}
if (sourceManifest.assets.length !== 9) fail("Manifest must define exactly nine WebP assets.");

const expected = new Set([
  ...sourceManifest.screens.map((screen) => screen.html),
  ...sourceManifest.screens.map((screen) => screen.png),
  ...sourceManifest.assets.map((asset) => asset.file),
  "contact-1.jpg",
  "contact-2.jpg",
  "contact-3.jpg",
  "design.css",
  "index.html",
  "MANIFEST.json",
  "README.md",
  "render-check.json",
  "screens.json",
]);
const files = await inventory(packageRoot);
const unexpected = files.filter((file) => !expected.has(file));
const missing = [...expected].filter((file) => !files.includes(file));
if (files.length !== 48 || unexpected.length || missing.length) {
  fail(
    `Package inventory mismatch: ${files.length} files; unexpected=${JSON.stringify(unexpected)} missing=${JSON.stringify(missing)}`,
  );
}

const verifyImage = async (entry, kind) => {
  const absolute = path.join(packageRoot, entry[kind === "screen" ? "png" : "file"]);
  const info = await fs.stat(absolute);
  const actualHash = await hash(absolute);
  const metadata = await sharp(absolute).metadata();
  const dimensions = kind === "screen" ? [1440, 810] : entry.dimensions;
  if (
    actualHash !== entry.sha256 ||
    info.size !== entry.bytes ||
    metadata.width !== dimensions[0] ||
    metadata.height !== dimensions[1]
  ) {
    fail(`Manifest verification failed for ${path.relative(packageRoot, absolute)}.`);
  }
  return {
    path: path.relative(packageRoot, absolute).split(path.sep).join("/"),
    bytes: info.size,
    sha256: actualHash,
    dimensions,
  };
};

const [screens, assets] = await Promise.all([
  Promise.all(sourceManifest.screens.map((screen) => verifyImage(screen, "screen"))),
  Promise.all(sourceManifest.assets.map((asset) => verifyImage(asset, "asset"))),
]);
const originalTextFiles = [
  ...sourceManifest.screens.map((screen) => screen.html),
  "design.css",
  "index.html",
  "README.md",
  "render-check.json",
  "MANIFEST.json",
];
const sourceComparisons = [];
for (const name of originalTextFiles) {
  const source = path.join(packageRoot, name);
  const destination = path.join(reviewRoot, name);
  const sourceBytes = await fs.readFile(source);
  const destinationBytes = await fs.readFile(destination);
  const exact = sourceBytes.equals(destinationBytes);
  const normalizeEol = (bytes) => bytes.toString("utf8").replace(/\r\n/g, "\n");
  const status = exact
    ? "byte-identical"
    : normalizeEol(sourceBytes) === normalizeEol(destinationBytes)
      ? "line-ending-only"
      : "content-different";
  sourceComparisons.push({ path: name, status });
  if (status === "content-different") fail(`Unexpected source text difference: ${name}`);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
const browserErrors = [];
const externalRequests = [];
page.on("pageerror", (error) => browserErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") browserErrors.push(message.text());
});
page.on("request", (request) => {
  if (!request.url().startsWith("file:")) externalRequests.push(request.url());
});
let loadedImages = 0;
let imageCount = 0;
let minClickableShortSide = Infinity;
let smallClickableTargets = 0;
for (const screen of sourceManifest.screens) {
  await page.goto(pathToFileURL(path.join(packageRoot, screen.html)).href);
  await page.evaluate(() => document.fonts.ready);
  const check = await page.evaluate(() => ({
    images: [...document.images].map((image) => image.complete && image.naturalWidth > 0),
    targetSizes: [...document.querySelectorAll("button,a,[role=button]")].map((target) => {
      const rect = target.getBoundingClientRect();
      return [rect.width, rect.height];
    }),
  }));
  imageCount += check.images.length;
  loadedImages += check.images.filter(Boolean).length;
  for (const [width, height] of check.targetSizes) {
    minClickableShortSide = Math.min(minClickableShortSide, width, height);
    if (width < 44 || height < 44) smallClickableTargets += 1;
  }
}
await browser.close();
if (loadedImages !== imageCount) fail(`Only ${loadedImages}/${imageCount} HTML image elements loaded.`);
if (externalRequests.length) fail(`Unexpected external requests: ${JSON.stringify(externalRequests)}`);
if (browserErrors.length) fail(`Chromium reported errors: ${JSON.stringify(browserErrors)}`);
if (smallClickableTargets) fail(`Found ${smallClickableTargets} clickable targets below 44 CSS px.`);

console.log(
  JSON.stringify(
    {
      status: "PASS_EXTRACTED_ITEMS; ZIP_CONTAINER_NOT_CHECKED",
      extractedPackage: packageRoot,
      fileCount: files.length,
      symlinks: 0,
      unexpectedPaths: [],
      manifestEqual: true,
      pngCount: screens.length,
      webpCount: assets.length,
      screens,
      assets,
      sourceComparisons,
      nativeArtboardCheck: {
        browser: "Chromium",
        pagesOpened: sourceManifest.screens.length,
        viewport: [1440, 810],
        loadedImages,
        imageCount,
        externalRequestCount: externalRequests.length,
        browserErrorCount: browserErrors.length,
        smallClickableTargets,
        minimumClickableShortSideCssPx: minClickableShortSide,
      },
      archiveContainer: "Not checked: only the extracted directory was supplied.",
    },
    null,
    2,
  ),
);
