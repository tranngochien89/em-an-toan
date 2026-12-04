# HF02.02 Visual Evidence Index

| Evidence | Content | Method |
|---|---|---|
| `evidence/hf02-02-character-showcase.png` | Full offline showcase with all 12 candidate character cards | Playwright Chromium screenshot, 1440 px viewport, full page |
| `evidence/showcase-browser-check.json` | Card/image counts, viewport regression, offline package checks, zero external requests | `node docs/UX03/design-review/HF02.02/test-character-showcase.mjs` |
| `evidence/asset-validation.txt` | Dimensions, decoded transparent pixel counts and SHA-256 per asset | `node docs/UX03/design-review/HF02.02/validate-character-assets.mjs` |
| `evidence/npm-run-check.log` | Repository lint, unit/contract tests, typecheck, build and static export verification | `npm run check` |

The screenshot records the actual candidate art in the internal review showcase. It is not approval evidence.
