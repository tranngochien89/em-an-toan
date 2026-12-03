# EAT-UX02 — Vietnamese Everyday Adventure (design candidate)

Baseline main `77a74d2170e9cb39fbe0d9e6596eb0370da6c9e1`, deployed HF02 unchanged. Owner agreed to execute master design prompt. Six individual portrait mockups (S01–S06, 852 × 1846), four provisional contact-sheet crops (S07–S10, ~295–299 × 507). Four must be regenerated independently before design freeze. The local delivery package includes all ten separate PNG references, exact digest manifest, standalone HTML clickable adult review and full design handoff. Binary images and self-contained HTML are not uploaded to this branch; see reference manifest, copy files from the separately delivered package and verify digests before committing. Do not substitute screenshot background as production UI.

- [Art direction](MASTER-ART-DIRECTION.md)
- [Design system](DESIGN-SYSTEM.md)
- [Character bible](CHARACTER-BIBLE.md)
- [Screen contracts](SCREEN-CONTRACTS.md)
- [Asset production](ASSET-PRODUCTION.md)
- [Implementation plan](IMPLEMENTATION-PLAN.md)
- [QA and gates](QA-ACCEPTANCE.md)
- [Reference manifest](references/REFERENCE-MANIFEST.json)

Initial implementation: pure UX02 adult-preview flow model and tests. Not wired into Adventure, no main/Pages change. Existing release gates unchanged, zero approved lessons. No asset or license approval. This is a design review PR, not full implementation.

## HF01 integration candidate
See [HF01 implementation](HF01-IMPLEMENTATION.md). The separate `/ux02/` route implements the ten-screen native vector preview with scene objects, fictional puzzle, real session journal, adult controls and shared six adapters. Original PNG files still need binary synchronization. Design review and final art remain pending.

## HF02 — character, map, journal and game polish
See [HF02 implementation](HF02-IMPLEMENTATION.md). Separate transparent character sprites, continuous authored landscape map, real notebook, scene-first six-adapter presentation. No changes to lesson gate, no approved content or v1.0.
