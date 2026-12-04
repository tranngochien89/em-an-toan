# HF02.08 — Game UI Asset Candidate Pack

**Task:** EAT-UX03-HF02.08 · Issue #35  
**Baseline:** `7f95df6625b77c11414f9fa69682f8935186b7eb` (HF02.06 exact-CI candidate)  
**Branch:** `feature/ux03-hf02-08-game-ui-assets`  
**Status:** internal adult review; visual, rights and accessibility approval pending.

## Delivery

The pack contains **64 original scalable SVG assets**:

- 20 game surfaces: dialogue, panel, cards, frames, tabs, list rows and headers.
- 12 navigation and utility icons.
- 8 status markers.
- 24 button artwork state variants across six families: primary, secondary, icon, choice, navigation and toggle; each family has normal, hover, focus and disabled variants.

Each record in `ui-asset-manifest.json` contains a stable ID, source path, viewBox/vector contract, SHA-256, state, provenance, semantic-control classification and pending approval flags. All assets are scalable vectors with no external raster dependencies. The pack supplies vector contracts instead of nine-slice textures.

`showcase.html` and three grouped review-only pages work offline. The gallery previews decorative assets as images. The separate state demo uses native HTML `<button>` elements with labels and native disabled/focus behavior; artwork does not replace interaction semantics. Keep the pack out of child-facing routes and the game runtime pending review.

## Limits and required review

- The states are visual reference candidates. Product behavior, keyboard order, focus management and screen-reader announcements still require integration review.
- Hover is an optional pointer state; focus has a high-visibility outline; disabled is visibly muted. Do not use color alone as a status signal.
- SVGs contain decoration only and no instructional text or lesson content.
- Rights, owner visual approval, accessibility, device scaling, Vietnamese localization, education and safeguarding reviews remain pending.

Run `node docs/UX03/design-review/HF02.08/build-ui-assets.mjs` to regenerate assets, manifest, showcase and groups. Run `node docs/UX03/design-review/HF02.08/validate-ui-assets.mjs` for unique IDs, SVG/vector contracts, hashes, state coverage and pending gates. Run `node docs/UX03/design-review/HF02.08/test-ui-showcase.mjs` for offline responsive and semantic control checks.
