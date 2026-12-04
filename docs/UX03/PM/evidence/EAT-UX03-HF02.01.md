# HF02.01 — Character Bible technical evidence

- **Issue:** [#28](https://github.com/tranngochien89/em-an-toan/issues/28)
- **Role:** ART · P0
- **Baseline:** `6b67c0a10df7a62958ceadad9b9c2b4bbe8a3f03` (`feature/ux03-premium`)
- **Task branch:** `feature/ux03-hf02-01-character-bible`
- **Candidate:** `5284c7c296312297e8b35305bc922962bfeaa755`
- **CI:** [run 47227467575 — success](https://github.com/tranngochien89/em-an-toan/actions/runs/47227467575), exact candidate SHA.
- **Decision:** `PROVISIONAL_PASS` technical-only; phase review remains pending.

## Delivered evidence

- Character Bible: `docs/UX03/design-review/HF02.01/CHARACTER-BIBLE.md`.
- Adult-only review showcase: `docs/UX03/design-review/HF02.01/showcase.html`.
- Original SVG visual designs: 4 sheets for `CH-SAO`, `CH-AN`, `CH-MINH`, `CH-LINH`; each includes 4 turnarounds (front, 3/4, side, back), giving 16 designed view references. These are static concept sheets, not sprite exports or animation frames.
- Stable roster metadata: `character-roster.json`; provenance and exact asset dimensions/hash report: `character-asset-manifest.json` and `ASSET-PROVENANCE-REGISTER.md`.
- Browser captures: `evidence/showcase-desktop-1440.png` and `evidence/showcase-mobile-360.png`.

## Actual checks

- `verify-character-assets.mjs`: 4 original SVGs and 4 inherited WebP references; IDs, files, SVG titles/view labels, declared dimensions, WebP signatures/dimensions, byte counts and SHA-256. Result recorded in the manifest.
- `test-character-showcase.mjs`: headless Chromium verifies title/review notice, 4 rendered cards, all 4 SVG loads at 1540×800, descriptive alternatives, no horizontal overflow at 360/390/768/1440 px, and no browser page errors. Result recorded in `evidence/showcase-browser-check.json`.
- `npm run check`: PASS. Lint, 61/61 unit/regression tests, draft-art validation (60 draft scenes, none approved), workspace typecheck, Next production build, Pages export preparation, API build, and static export verification all completed successfully.
- The production catalog remained at 0 approved records; export output and runtime routes did not include these review SVGs.
- Exact final-head CI run 47227467575: `verify`, `mariadb` and `dependency-audit` all SUCCESS on `5284c7c296312297e8b35305bc922962bfeaa755`. This run does not include browser regression jobs. Earlier candidate CI 47226169854 ran development browser regression (39 passed, 7 expected project/viewport skips) and static export browser regression (45 passed, 1 expected viewport skip); those results are historical and are not attributed to the final head. Local rerun of `npm run check`, asset validation (45 assertions), and showcase browser checks (9/9) passed on the final head.

## Review and limits

Visual concepts and styling were inspected in Chromium. This is one-environment design inspection, not independent art direction, a human Vietnamese cultural review, physical-device QA, formal accessibility certification or legal rights approval. Four inherited preview WebPs remain reference-only; their earlier project record says AI-assisted gouache, but author/provider/terms evidence is not present here. Rights, child-safety, owner visual decision and HF02 phase review remain pending. The new SVGs live in `docs/`, are not imported into public app/PWA routes, and are not authorized for child-facing use.
