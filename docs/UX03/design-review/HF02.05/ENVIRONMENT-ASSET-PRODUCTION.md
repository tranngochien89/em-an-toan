# HF02.05 — Environment Asset Production (Candidate)

**Task:** EAT-UX03-HF02.05 · Issue #32  
**Baseline:** `3af46f617f1be3a496125bd7ce196f44547eea3b` (HF02.02 exact-CI candidate)  
**Branch:** `feature/ux03-hf02-05-environments`  
**Status:** internal adult review only; rights and local-scene review pending.

## Delivery

Twelve original 3:2 landscape PNG environment masters are in `art/environments/`. Each image is 1536×1024, is a separate usable scene, and has its own ID, description, alt text, size, SHA-256, provenance and review flags in `environment-asset-manifest.json`.

The scene set covers a Mekong canal, primary-school courtyard, covered school corridor, community library, neighborhood lane, produce market courtyard, community hall, riverside park, clinic veranda, family home courtyard, mango orchard and classroom. Images contain no character, game interface, visible writing or logo on the delivered candidate. They use open foreground and depth layers where suitable for side-scrolling. The exact floor/path, foreground obstruction and water-edge notes for each scene are recorded in the manifest.

`showcase.html` is standalone and offline. Three grouped review-only pages are in `review-only-packages/`; they reference the shared masters at `art/environments/`, so distribute the entire HF02.05 task folder to preserve working offline links. None of these files is imported into public routes, lessons or game runtime.

## Visual and safeguarding observations

The set maintains the frozen forest/cream/river/ochre/leaf palette and the internally generated HF02.05 watercolor-gouache reference. The first canal scene supplied the internal-only style reference for subsequent generations; no external artwork or game asset was imported.

Water appears in the canal and park scenes. They show calm scenery, with no person, boat or dangerous action, but a child-safeguarding specialist must review whether these settings are suitable for any eventual playable scene. The environment assets do not teach safety behaviors. The clinic scene is an architectural waiting veranda only and makes no medical claim. A Vietnamese reviewer should confirm local details before use.

## Approval limits and validation

- `PENDING_SPECIALIST_REVIEW`: rights and safeguarding.
- `PENDING_VIETNAMESE_REVIEW`: cultural and local-setting review.
- `PENDING_OWNER_AND_PHASE_REVIEW`: visual approval.
- Accessibility suitability and actual device/runtime cropping have not been specialist- or device-tested.
- No asset is cleared for child-facing public routes, lesson content or production.

Run `node docs/UX03/design-review/HF02.05/build-environment-assets.mjs` to rebuild the manifest, showcase and grouped package pages. Run `node docs/UX03/design-review/HF02.05/validate-environment-assets.mjs` for PNG, unique ID/path, dimensions, checksum and review-gate validation. Run `node docs/UX03/design-review/HF02.05/test-environment-showcase.mjs` for offline browser checks.
