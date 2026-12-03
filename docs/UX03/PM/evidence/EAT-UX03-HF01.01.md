# HF01.01 — Visual audit of the exact UX03 candidate

Scope: `de63a6c46b6bb71836d5efa7417735aea2c1d65e`, [CI 47030622260](https://github.com/tranngochien89/em-an-toan/actions/runs/47030622260), [visual artifact 15682563720](https://github.com/tranngochien89/em-an-toan/actions/runs/47030622260/artifacts/15682563720). Downloaded archive 84,783,750 bytes; SHA-256 `0b2d64e66d1e811bae27a7f8ab4f15976a6777c15877a8fe0775ddc917c204b7` matches GitHub digest. 30 actual screenshots (S01–S15 × desktop/mobile) visually inspected via six contact sheets. Full-page screenshot files are under the artifact's ux03-UX03-real-landscape-a-b8e03-iscovery-journal-collection-{desktop,mobile}/visual-ux03-Sxx.png paths. Desktop screenshot width 1280px; mobile images 1170px physical (390 CSS px at DPR 3). These are automated Chromium results, not physical device, accessibility or educational acceptance.

Severity here is a design production priority, not a safety finding or automated failure. P0: necessary to establish the premium game UI; P1: refinement before visual freeze. Exact CI passes functional tests, but visual design is still an unapproved candidate.

| Screen | Observation | Priority | Required design revision |
|---|---|---|---|
| S01 | Strong painted world and characters, but conventional header, left-aligned editorial title and small side card; mobile has several stacked bands. | P0 | Cinematic focal title and native game controls, retained adult preview notice; distinct portrait composition. |
| S02 | Same rectangular companion cards and idle poses; mascot disproportionately fills tile compared with children. | P1 | Stage-like character selection, proportional portraits, selected outline and accessible text. |
| S03 | Three narrow cards on phone, grade labels and captions compressed. | P0 | Three age-appropriate story entrances, portrait-specific spacing and larger legible controls. |
| S04 | New painted map is a strong asset; four signs obscure parts of the landscape, top bars take valuable phone space. | P0 | Game HUD and signposts placed on dry landmarks, safe 44px targets; all destinations always accessible. |
| S05 | Riverside image is welcoming; one tiny standing companion and repetitive side panel make it static. | P1 | Scene-specific poses, integrated narrative and foreground layers; dry exploration only. |
| S06 | Room looks empty with a small character in the middle; generic panel repeats. | P0 | Furnished reading corner, coherent object scale and layered desk art. |
| S07 | Community garden and child are present; visual does not establish adult context mentioned by narrative. | P1 | Consistent neutral supporting adult artwork when context requires; no invented safety judgment. |
| S08 | School scene is attractive, but layout and pose duplicate other hubs. | P1 | School-specific landmark, distinct foreground and story staging; no unreviewed traffic instructions. |
| S09 | Story starts with two figures and separate card; dialogue reads as a website section. | P0 | Speaker portraits, readable speech layer, optional local narration, skip/replay and focus states. |
| S10 | Painted background and flat line-art sprites clash; labels/pins occupy scene space. | P0 | Original painted object sprites, stable anchors and keyboard alternative; real interaction state retained. |
| S11 | Existing adapter chrome and selects remain form-like, even with storybook palette; mobile full-page image 4734px physical. | P0 | Six game-specific playfields and compact HUD; keep select/keyboard alternative, actual shared engine. |
| S12 | Plain graph on pale green rectangle has no environmental storytelling; labels alone identify nodes. | P0 | Fictional illustrated garden puzzle with clear graph edges, checkpoints and backtrack; never actual emergency routing. |
| S13 | 16 object entries in repeated grid; mobile full-page image 6603px physical; duplicate visual kinds. | P0 | Compact album grouped by region; reveal real observations only; no artificial rewards, locked skills or inflated asset counts. |
| S14 | Photo cards and notebook border work, but journal still looks like a card list (1611px desktop full page). | P1 | Coherent book layout, page navigation and actual session entries. |
| S15 | Calm adult settings are appropriate; mobile 3654px physical full page. | P1 | Group settings/approved catalog/preview journal clearly; explicit reset and honest offline status. |

## Conclusion
Keep the original nine WebP files, canonical engine, real session data, adult notice and keyboard fallback. Do not ship flattened mockups. The required next deliverables are 15 independent design references, landscape and portrait contracts, original scalable logo, HUD/dialogue states, transition rules and component library. Separate art production and reviewer/owner freeze remain open. No claim of a human reviewer, actual child trial or independent agent execution.

Audit performed directly in this ChatGPT turn. Task submission is REVIEW; a separate reviewer must accept it before marking VERIFIED. The audit is not a claim that current UX03 is production-ready.

## Reviewer preflight — 2026-12-03 (not independent acceptance)

A source/metadata reconciliation was performed on feature HEAD `545c73da6c8a25b24f0f609c41603834c626ba67`, [CI #37](https://github.com/tranngochien89/em-an-toan/actions/runs/47047195574) SUCCESS. This is a new review-preparation check, not a repeat visual inspection. The [comparison from the original audit baseline](https://github.com/tranngochien89/em-an-toan/compare/de63a6c46b6bb71836d5efa7417735aea2c1d65e...545c73da6c8a25b24f0f609c41603834c626ba67) contains 5 descendant commits and 12 changed files; no paths under `apps/web/`, `tests/e2e/`, the Playwright config, UX03 design system or CI workflow changed. Both Playwright config and UX03 E2E test blobs match the original baseline. Other changes include authoring/export verification and governance, so this does not establish pixel identity or independently certify the entire export.

| Evidence | Original audited baseline | Current candidate |
|---|---|---|
| CI run | [47030622260](https://github.com/tranngochien89/em-an-toan/actions/runs/47030622260) | [47047195574](https://github.com/tranngochien89/em-an-toan/actions/runs/47047195574) |
| Visual ZIP | [15682563720](https://github.com/tranngochien89/em-an-toan/actions/runs/47030622260/artifacts/15682563720) | [15691830296](https://github.com/tranngochien89/em-an-toan/actions/runs/47047195574/artifacts/15691830296) |
| ZIP size (bytes, GitHub metadata) | 84783750 | 84783660 |
| SHA-256 (GitHub metadata) | `0b2d64e66d1e811bae27a7f8ab4f15976a6777c15877a8fe0775ddc917c204b7` | `0a6f0194fbf8365a1441a3735cbcd6939cfcf8f81a92547879c8d930c9d04c32` |

The earlier reported baseline SHA-256 matches GitHub metadata. The current ZIP digest differs; no pixel-diff conclusion follows from ZIP digests. This run did not download, rehash or visually inspect either archive. The binary download is not supported by the available GitHub text connector.

### Screenshot coverage and limits (source check)

- Parsed the navigation checks in `tests/e2e/ux03.spec.ts`: all 15 unique IDs S01–S15 are exercised and captured on static-export runs, in both desktop and mobile projects (30 expected screen images, not an independently enumerated ZIP inventory). Each check asserts active screen and no document-level horizontal overflow. Showcase adds one separate screenshot per project.
- Desktop uses Desktop Chrome; mobile uses iPhone 13 emulation with Chromium. This is not Safari, a real phone or tablet, full viewport matrix, full keyboard audit or user testing.
- S11 capture is the default G03 state; the test checks six selector buttons, not six distinct gameplay screenshots. S10 capture precedes object interaction; collection/journal captures follow a single bag observation. S12 follows a fictional route. These are defined states, not exhaustive UI acceptance. The S01–S15 audit table remains the original review input, not a new visual result.

### Instructions for a separate authorized reviewer (Windows)

1. Download both visual ZIPs from the links above using an authenticated GitHub session. Keep the ZIPs intact. Run `Get-FileHash -Algorithm SHA256 -LiteralPath <zip-path>` and compare against the table before extracting. A mismatch or missing archive stops the review.
2. Extract each ZIP into separate folders. Under the UX03 adventure test output for desktop/mobile, confirm exactly one `visual-ux03-S01.png` through `visual-ux03-S15.png` for each project, without counting showcase or unrelated suite screenshots. Report missing, duplicate or unreadable files; do not infer coverage solely from the test source.
3. Inspect original and current screenshots at native size, comparing all 15 rows of the audit. Record per-screen and viewport agreement/disagreement, screenshot path, severity and rationale, especially S03/S04 controls, S10 object/scene consistency, S11 default state and long mobile S13/S15. Do not claim six-game, physical-device, accessibility or educational approval from this evidence.
4. Record actual reviewer identity, independent role, reviewed baseline/current SHAs, ZIP hashes, discrepancies and explicit acceptance or rejection on #18. Leave REVIEW if any required evidence is missing. HF01.02 remains WAITING_DEPENDENCY until the authorized acceptance or an explicitly approved dependency-policy change. Design freeze, safety, content, rights and deployment gates stay unchanged.

No independent reviewer was invoked or fabricated. These preflight checks are reproducible source/metadata checks only. No runtime or release changes.

## PM-HOTFIX — owner authorization 2026-12-03

Status now **PROVISIONAL_PASS**, not VERIFIED. The owner approved technical dependency continuation and phase-batched review. The evidence above is retained unchanged. Any earlier statement that a separate reviewer must accept before a dependent technical task can begin is superseded by [execution policy](../EXECUTION-POLICY.md). No final acceptance, human gate, educational approval, rights clearance or publication is implied. Phase review remains pending.
