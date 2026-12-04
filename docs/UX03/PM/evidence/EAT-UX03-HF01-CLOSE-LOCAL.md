# HF01 close — Windows local verification evidence

## Final corrective run FIX01–FIX04 — 2026-12-04

Structured result and limitations: [`EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json`](EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json).

Correction candidate is being verified on the existing `feature/ux03-hf01-final-local` worktree, based on fetched remote HEAD `8df3202af151d989e7e006eeec69dba2c8e0c5bc`. This section supersedes the older candidate counts below once the corrective commit and its exact CI are available. Until then this is local evidence only; final CI and owner visual acceptance are pending.

- **FIX01 — PASS locally:** 44 distinct, purpose-specific exported components; 15 integrated in `experience.tsx`; 22 interactive gallery specimens and 22 semantic/read-only specimens. Registry generation and validator pass with component-specific source markers and five negative fixtures. Gallery browser test exercised all 22 examples with keyboard focus/activation and checks actions, selected/toggled states, native disclosure, checkbox, Escape/cancel/confirm and status feedback.
- **FIX02 — PASS locally:** shared HUD/context, grade selector, landmark signs, object hotspots, accessible object list, dialogue page indicator/voice controls, adult settings and native reset confirmation route through the canonical reducer and existing local narration. Dialogue replay/skip, map/object paths, route backtracking and reset remain covered by browser regression; voice-unavailable and reduced-motion checks were added for rerun. No new persistence or gameplay rules are claimed.
- **FIX03 — PASS locally:** regenerated and visually inspected all 15 standalone 390×844 portrait references. S02 uses larger figures; S11 shows a neutral G03 match field plus six existing selectors; S13 Ven sông now lists the canonical four objects (`Cây xanh`, `Ghế nghỉ`, `Bông hoa`, `Chiếc diều`). Artboard manifest, hashes and gallery were regenerated. S06's unfurnished room remains an inherited-art limitation; S12 remains a fictional graph.
- **FIX04 — PASS for rerun coverage:** Playwright passed 75/75 portrait screen/viewport checks across 320×640, 390×844, 412×915, 430×932 and 768×1024, and 105/105 landscape screen/viewport checks across seven landscape sizes. The corrected 320 px grade-selector overflow is fixed and rechecked. Four regions, six selectors, route, session collection, adult reset and gallery were exercised. Full desktop regression passed 27 tests with 3 environment skips; static-export regression passed 27 with 3 intended skips. npm run check passed lint, 62 unit tests, typecheck, build and export verification. Exact pushed-candidate CI is pending.

Current runtime in the existing local worktree: `http://127.0.0.1:3147/ux03/` and `/ux03/showcase/`. Browser emulation does not establish physical-device, screen-reader, real text-zoom, expert, educational, safeguarding or asset-rights approval. HF01.10 remains `EXTERNAL_GATE` / `PENDING_OWNER_APPROVAL`; all owner approval fields stay null.

**Status:** technical checks PASS. Exact candidate `62d34a60495bd00912bb3d06eb063ed4677bba08` passed [GitHub Actions run 47147733212](https://github.com/tranngochien89/em-an-toan/actions/runs/47147733212). Owner and expert gates remain open. This report records only checks that actually ran.

## Environment and runtime

- Worktree: `C:\project\ai\my\em-an-toan-hf01-final`
- Branch: `feature/ux03-hf01-final-local`
- Node/Next: repository-managed Node workspace; Next.js 16.4.6
- Local runtime: `http://127.0.0.1:3147/ux03/`, `http://127.0.0.1:3147/ux03/showcase/`; both returned HTTP 200 after final restart.
- Runtime captures at 1440×900 and 390×844 are in `docs/UX03/design-review/HF01.10/runtime/`; manifest records SHA-256, no console/request errors.

## Checks

| Check | Command / scope | Result |
|---|---|---|
| Lint | `npm run lint` | PASS |
| Unit and contract tests | `npm test` | PASS — 62/62; draft-art gate, portrait contract validator and design-system validator also passed |
| Portrait | `npm run ux03:portrait:render`; `npm run ux03:portrait:validate`; Playwright `ux03-portrait.spec.ts` | PASS — 15 independent 390×844 boards; 75/75 across 320, 390, 412, 430 and 768 widths; no overflow, missing image or target below 44 CSS px |
| Landscape | Playwright `ux03-layout-contracts.spec.ts` | PASS — 105 checks across 15 screens and 7 landscape sizes; report includes 30 more portrait/narrow checks (135 total), no overflow, bad hit targets, broken images or page errors |
| Component gallery | `ux03-component-gallery.spec.ts` | PASS — 44 unique examples, 22 interactive keyboard specimens and 22 semantic/static specimens; button/state/select/toggle, native details/checkbox, Escape and confirmation tested |
| Runtime flows | `ux03.spec.ts`, layout-contracts states, portrait dialogue | PASS on rerun — dialogue, route, discovery, reset confirmation, map DOM fallback and canonical controls |
| Full development browser regression | `npx playwright test --project=desktop --workers=1` | PASS — 26 passed, 3 skipped by environment. Two stale UX03 test selectors failed once, were corrected to match semantic dialog and checkbox, and both focused UX03 tests passed afterward. |
| Typecheck | `npm run typecheck` | PASS |
| Build | `npm run build` | PASS — Next static route build and API TypeScript build |
| Export verification | `npm run verify:export` | PASS — `/em-an-toan` base, offline/content isolation, asset hashes; 0 approved lesson records |
| Full static-export browser regression | `EAT_TEST_EXPORT=1 EAT_BASE_PATH=/em-an-toan npx playwright test --project=desktop --workers=1` | PASS — 26 passed, 3 intentionally skipped for dev-only gallery/runtime evidence capture |
| Exact GitHub CI | [Run 47147733212](https://github.com/tranngochien89/em-an-toan/actions/runs/47147733212), candidate `62d34a60495bd00912bb3d06eb063ed4677bba08` | PASS — verify, MariaDB and dependency-audit jobs succeeded; development and static-export browser regression succeeded |

Landscape report path: `docs/UX03/design-review/HF01.04/landscape-layout-test-report.json` (135 checks, status PASS, SHA-256 `cc59294317468e48b441583efeaf61a4588731efd8939e15fd4c71b9e1060b5f`). Portrait report path: `docs/UX03/design-review/HF01.04/portrait-layout-test-report.json`. Gallery screenshot: `docs/UX03/design-review/HF01.09/component-gallery.png`. The interactive gallery itself is development-only and excluded from static export.

## Visual and accessibility limits

Native-size portrait PNGs were reviewed after the final render. S05–S08 story cards were compacted to remove the large empty card interior. S11 shows a neutral G03 matching presentation and all six selectors; S13 selected region and objects both identify Ven sông. S01 retains deliberate CTA anchoring. S12 route decoration still crosses visually while nodes remain distinct. S06 imagery remains illustrative and no production art was invented.

Browser evidence uses desktop Chromium emulation. It is not physical-device testing, real 200% system text scaling, screen-reader/VoiceOver/TalkBack evidence, WCAG expert review, child usability testing, or evidence of rights/educational/safeguarding approval. See the release gate and asset provenance register.

## Status boundary

HF01.09 is `PROVISIONAL_PASS` on exact CI evidence; independent phase review remains distinct. HF01.10 is `EXTERNAL_GATE`, decision remains `PENDING_OWNER_APPROVAL`; all approval fields are null and approved content count remains zero. PR #95 remains draft. No merge, production deploy, or protected education/rights/safety gate was changed.
