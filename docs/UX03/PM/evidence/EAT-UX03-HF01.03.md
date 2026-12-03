# EAT-UX03-HF01.03 — Windows execution evidence

**Status: REVIEW (runtime contracts and extracted HF01.02 asset items verified; ZIP container digest and independent art/rights acceptance remain pending).** This report records actual local execution on 2026-12-03, not a final phase/art/rights acceptance.

## Source and inputs

- Repository origin: `https://github.com/tranngochien89/em-an-toan.git`.
- Integration HEAD fetched and reconciled: `496204f101a257e69a637fc095791197b1d05349` (included by merge commit `491f6480d7037c76a3ecc1602ccf0813ac6ccd5d`).
- Local branch: `feature/ux03-hf01.03-local`, worktree `C:\project\ai\my\em-an-toan-hf01-local`.
- Node `v24.22.3`; npm `11.1.0`; `npm ci` passed, 268 packages, 0 reported vulnerabilities.
- The ZIP at `C:\project\ai\input\em-an-toan\EAT-UX03-HF01.02-15-Mockups.zip` was not present. The owner supplied its extracted contents at `C:\project\ai\input\EAT-UX03-HF01.02-15-Mockups`. Inventory: 48 expected files, no symlinks or unexpected paths. Extracted manifest is semantically equal to the committed manifest. All 15 PNGs and 9 WebPs match their manifest SHA-256, byte count and dimensions. Final repository sync is **15 PNG + 9 WebP**: all PNGs newly added; five WebPs replaced (an, minh, linh, star, world-map); four WebPs already matched and were retained. Three contact sheets and missing `screens.json` metadata were added. ZIP-container SHA-256 and byte count remain unverified because the ZIP itself was not supplied. See `docs/UX03/PM/evidence/EAT-UX03-HF01.02-SYNC.json` for per-file evidence and exact boundary.
- Source comparison: all 15 HTML artboards and `index.html` match byte-for-byte. `design.css`, `README.md`, `render-check.json`, and `MANIFEST.json` differ only in line endings; they were preserved unchanged. `screens.json` was absent from the repository and added from the extracted package.
- Native-size review: opened all 15 PNGs at 1440×810. All 15 HTML artboards loaded in Chromium; image load failures 0, external requests 0, console/page errors 0, clickable targets below 44 CSS px 0 (minimum observed short side 48 px). Vietnamese text and hierarchy were legible. S12 decorative route edges cross while nodes remain distinct; this is recorded as a review note. Rights and independent design/phase review remain pending.
- GitHub issue #19 and #20 were updated with the lane claim and missing ZIP blocker. Existing PR #16 checks were green on run `47079396626` (dependency-audit, mariadb, verify); these are not the CI result for this branch.

## Deliverables

- Fifteen screen contracts in `docs/UX03/design-review/HF01.03/landscape-contracts.json`, with runtime IDs, expected PNG path/hash and verification boundary, action events and targets, anchors/hit rectangles, regions, focus order, z-order, responsive/text fallback and state/data notes.
- `S04` references four canonical place IDs. `S10` binds all sixteen actual scene hotspots to the runtime coordinates and validates nonoverlapping 44px+ hit rectangles. `S11` documents six existing game adapters and does not claim six new finished designs. `S12` uses the actual fictional A–E graph/checkpoints.
- Pure contain/coordinate/safe-bounds/collision/touch/fallback helpers, a machine contract validator and unit tests. `scripts/verify-ux03-review-package.mjs` repeats extracted-package manifest, inventory, image metadata, source comparison and Chromium artboard checks. Compact phones use the labeled native list in S10 when scene hotspots would overlap.
- Runtime adjustment: S10 hotspot cap set to 88 CSS px to prevent landscape scene overlap; footer, showcase and adult links meet 44px minimum; portrait scene list is expanded by default and hotspots are hidden where they would collide. No Phaser/game logic, content approval state, release gate, or publication scope was changed.
- Source handoff now records the extracted package and ZIP-container boundary; contract README and browser evidence summary are included.
- Exact extracted review package items are under `docs/UX03/design-review/HF01.02/`: 15 PNGs, 9 verified WebPs, three contact sheets and `screens.json`. ZIP-container hash/size remain unavailable; per-file evidence is in `EAT-UX03-HF01.02-SYNC.json`.
- Local Chromium screenshots and detailed per-case measurements are at ignored `.eat-review/ux03-layout/` (15 screenshots and a detailed geometry report); no draft learner data is included.

## Checks executed

| Command | Result |
|---|---|
| `npm run ux03:queue -- --json` | PASS; HF01.03 READY at start and after integration reconciliation, no duplicate executor claimed |
| `npm ci` | PASS; Node/npm versions above |
| `node scripts/validate-ux03-layout-contracts.mjs` | PASS; 15 runtime IDs, all places/scenes, rectangle validation |
| `node scripts/verify-ux03-review-package.mjs` | PASS; 48-file inventory, 15 PNG + 9 WebP hashes/dimensions, 15 Chromium artboards, 35/35 images, 0 external requests/errors, no target below 44px |
| `node --test tests/ux03-layout.test.ts` | PASS; 4 geometry/schema tests, including malformed and overlap rejection |
| `npm run lint` | PASS |
| `npm test` | PASS; 61 tests plus draft-art byte check (Windows CRLF-normalized comparison) |
| `npm run typecheck` | PASS; content SDK, scenario engine, game engine, web, API |
| `npm run test:e2e -- --grep UX03` | PASS; 8 desktop/mobile UX03 tests, including 135 screen/viewport cases and runtime state flows |
| `npm run build` with `EAT_BASE_PATH=/em-an-toan` | PASS; static routes `/ux02`, `/ux03`, `/ux03/showcase` |
| `npm run verify:export` | PASS; approved catalog remains zero; draft isolation, LFS-independent asset integrity and export boundary checks pass |
| `npm run test:e2e:export` with `EAT_BASE_PATH=/em-an-toan`, `EAT_TEST_EXPORT=1` | PASS; 45 passed, 1 expected skip |
| Full `npm run test:e2e` | PASS; 39 passed, 7 expected skips. One earlier parallel run had a transient UX02 route test failure; the full rerun and isolated UX02 file passed |

Viewport geometry detail: `landscape-browser-summary.json` reports 135/135 checks, 0 horizontal overflow, 0 controls below 44×44, 0 blocked center/edge hits, 0 broken images, 0 page errors and 15 local screenshots across seven landscape dimensions plus 320×640 and 390×844 regressions. Browser emulation is not a real-device test.

## Remaining status

- ZIP-container verification (expected 21,838,369 bytes, SHA-256 `54178f53f2cd068f43f71297ab33d85d33cf06aa5221c23d59fb1c4218e34876`) is BLOCKED because only the extracted folder was supplied. Item-level hashes/dimensions and native-size review pass against the committed manifest.
- HF01.02 and HF01.03 remain REVIEW pending ZIP-container provenance and independent art/rights/phase review. Earlier PR #94 CI passed on head `61b2fec`; CI for the asset-sync head is pending. No task is marked `PROVISIONAL_PASS` from stale CI.
- `docs/UX03/PM/TASK-REGISTRY.json` and the integration branch registry were not changed from this worktree. Seven protected gates and the 76-task dependency graph remain unchanged. Content catalog remains at zero approved entries; release preflight HOLD is expected.
- No production deploy, merge, adult/child release, art freeze, rights approval, educational approval, or real-device/accessibility review is claimed.

## Handoff

Local preview is running at `http://127.0.0.1:3000/ux03/`; showcase is `http://127.0.0.1:3000/ux03/showcase/`. PR #94 remains draft and targets `feature/ux03-premium`. Push the asset-sync update and wait for CI on its exact head. To close the remaining provenance blocker, provide the original ZIP at the specified input path so its size, digest and entry safety can be verified. HF01.04 is not promoted by this review-only candidate; dependencies and PM registry evidence must be reconciled by the integration owner.

## Supplemental coordinator verification — original ZIP recovered

The Windows execution record above remains historical. The original archive was subsequently recovered in the ChatGPT working environment and independently checked against its original SHA-256 and byte count. All 48 archive entries passed CRC, path and inventory checks; all 24 images matched manifest bytes, SHA-256 and dimensions. All 48 raw archive entries produced the identical Git blob IDs at PR #94 candidate `8710491c2e6b34d47e095c1efdfacf2d92e6d45c`, including the original manifest and source text. See [original ZIP verification](EAT-UX03-HF01.02-ORIGINAL-ZIP-VERIFICATION.json). The Windows path itself was not rechecked. Original ZIP provenance is no longer a technical blocker. Exact CI #47096285371 passed on the checked candidate. Final phase/art/rights review remains pending; no registry promotion, integration merge or deployment is asserted by this supplemental record. Existing validators and contract source-status labels describe the historical extracted-package check; do not interpret them as negating this later verification.
