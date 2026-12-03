# HF01.03 review package

This package defines landscape responsive behavior for the 15 UX03 contracts.

- [`LANDSCAPE-LAYOUT-CONTRACT.md`](./LANDSCAPE-LAYOUT-CONTRACT.md): geometry, source limits, design behavior, review boundary.
- [`landscape-contracts.json`](./landscape-contracts.json): versioned, machine-readable screen/action contracts and viewport matrix.
- `apps/web/src/lib/ux03-layout.ts`: pure contain-fit, coordinate mapping, safe-bounds, hit-region and fallback helpers.
- `scripts/validate-ux03-layout-contracts.mjs`: checks the 15 unique runtime screen IDs, exact place/object bindings and normalized action rectangles.
- `tests/ux03-layout.test.ts`: valid/invalid input and geometry unit coverage.
- `tests/e2e/ux03-layout-contracts.spec.ts`: Chromium rendering for 15 screens × 7 landscape sizes and portrait regression at 320/390 px. It writes 15 reference screenshots and a detailed report under ignored `.eat-review/ux03-layout/`.

Run `node scripts/validate-ux03-layout-contracts.mjs`, `node --test tests/ux03-layout.test.ts`, and `npm run test:e2e -- --project=desktop --grep "UX03 contracts render"`.

The exact HF01.02 ZIP was missing at the required Windows path during this execution. PNG paths and hashes in JSON are expected values from the committed HF01.02 manifest, not locally verified archive content. No asset substitution or review pass is implied.
