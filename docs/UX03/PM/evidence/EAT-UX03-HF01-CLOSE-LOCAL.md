# HF01 close — Windows local verification evidence

**Status:** local technical checks PASS on the working tree; final commit SHA and GitHub CI PENDING. Owner and expert gates remain open. This report records only checks that actually ran.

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
| Exact GitHub CI | Push not yet made for this packet | PENDING |

Landscape report path: `docs/UX03/design-review/HF01.04/landscape-layout-test-report.json` (135 checks, status PASS, SHA-256 `cc59294317468e48b441583efeaf61a4588731efd8939e15fd4c71b9e1060b5f`). Portrait report path: `docs/UX03/design-review/HF01.04/portrait-layout-test-report.json`. Gallery screenshot: `docs/UX03/design-review/HF01.09/component-gallery.png`. The interactive gallery itself is development-only and excluded from static export.

## Visual and accessibility limits

Native-size portrait PNGs were reviewed after the final render. S05–S08 story cards were compacted to remove the large empty card interior. S11 shows a neutral G03 matching presentation and all six selectors; S13 selected region and objects both identify Ven sông. S01 retains deliberate CTA anchoring. S12 route decoration still crosses visually while nodes remain distinct. S06 imagery remains illustrative and no production art was invented.

Browser evidence uses desktop Chromium emulation. It is not physical-device testing, real 200% system text scaling, screen-reader/VoiceOver/TalkBack evidence, WCAG expert review, child usability testing, or evidence of rights/educational/safeguarding approval. See the release gate and asset provenance register.

## Status boundary

HF01.09 remains `REVIEW` pending exact pushed CI and coordinator review. HF01.10 remains owner-gated and pending; all approval fields are null and approved content count remains zero. PR #95 remains draft. No merge, production deploy, or external gate was changed.
