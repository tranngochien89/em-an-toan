# EAT-UX03-HF01.03 — Windows execution evidence

**Status: REVIEW (runtime contracts verified; HF01.02 exact asset input unavailable).** This report records actual local execution on 2026-12-03, not a final phase/art/rights acceptance.

## Source and inputs

- Repository origin: `https://github.com/tranngochien89/em-an-toan.git`.
- Integration HEAD fetched and reconciled: `496204f101a257e69a637fc095791197b1d05349` (included by merge commit `491f6480d7037c76a3ecc1602ccf0813ac6ccd5d`).
- Local branch: `feature/ux03-hf01.03-local`, worktree `C:\project\ai\my\em-an-toan-hf01-local`.
- Node `v24.22.3`; npm `11.1.0`; `npm ci` passed, 268 packages, 0 reported vulnerabilities.
- Required ZIP path `C:\project\ai\input\em-an-toan\EAT-UX03-HF01.02-15-Mockups.zip` did not exist. Its SHA-256, byte count, archive path safety, 15 PNGs, nine WebPs and five known review WebP replacements were not locally verified or imported. Exact sync total: **0 PNG + 0 WebP**. No alternate archive, runtime replacement, or exact-sync claim was made. Manifest screenshot hashes appear only as expected source values, explicitly marked unverified.
- GitHub issue #19 and #20 were updated with the lane claim and missing ZIP blocker. Existing PR #16 checks were green on run `47079396626` (dependency-audit, mariadb, verify); these are not the CI result for this branch.

## Deliverables

- Fifteen screen contracts in `docs/UX03/design-review/HF01.03/landscape-contracts.json`, with runtime IDs, expected PNG path/hash and verification boundary, action events and targets, anchors/hit rectangles, regions, focus order, z-order, responsive/text fallback and state/data notes.
- `S04` references four canonical place IDs. `S10` binds all sixteen actual scene hotspots to the runtime coordinates and validates nonoverlapping 44px+ hit rectangles. `S11` documents six existing game adapters and does not claim six new finished designs. `S12` uses the actual fictional A–E graph/checkpoints.
- Pure contain/coordinate/safe-bounds/collision/touch/fallback helpers, a machine contract validator and unit tests. Compact phones use the labeled native list in S10 when scene hotspots would overlap.
- Runtime adjustment: S10 hotspot cap set to 88 CSS px to prevent landscape scene overlap; footer, showcase and adult links meet 44px minimum; portrait scene list is expanded by default and hotspots are hidden where they would collide. No Phaser/game logic, content approval state, release gate, or publication scope was changed.
- Source handoff now states the Windows ZIP limitation; contract README and browser evidence summary are included.
- Local Chromium screenshots and detailed per-case measurements are at ignored `.eat-review/ux03-layout/` (15 screenshots and a detailed geometry report); no draft learner data is included.

## Checks executed

| Command | Result |
|---|---|
| `npm run ux03:queue -- --json` | PASS; HF01.03 READY at start, no duplicate executor claimed |
| `npm ci` | PASS; Node/npm versions above |
| `node scripts/validate-ux03-layout-contracts.mjs` | PASS; 15 runtime IDs, all places/scenes, rectangle validation |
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

- Exact HF01.02 archive verification/import and native-size inspection are BLOCKED by the missing file at the specified path. Existing branch source HTML can be opened, but cannot substitute for exact delivered PNGs.
- HF01.02 remains REVIEW; HF01.03 remains REVIEW pending PR CI; final branch checks are recorded above. No task is marked `PROVISIONAL_PASS` from existing PR #16 CI.
- `docs/UX03/PM/TASK-REGISTRY.json` and the integration branch registry were not changed from this worktree. Seven protected gates and the 76-task dependency graph remain unchanged. Content catalog remains at zero approved entries; release preflight HOLD is expected.
- No production deploy, merge, adult/child release, art freeze, rights approval, educational approval, or real-device/accessibility review is claimed.

## Handoff

Local preview is running at `http://127.0.0.1:3000/ux03/`; showcase is `http://127.0.0.1:3000/ux03/showcase/`. The branch PR/CI rows will be completed after push. Complete the exact ZIP sync only when the specified archive is made available at the local input path. HF01.04 is not promoted by this review-only candidate; dependencies and PM registry evidence must be reconciled by the integration owner.
