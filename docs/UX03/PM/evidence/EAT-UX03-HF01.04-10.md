# HF01 technical evidence batch

Base: `6b67c0a10df7a62958ceadad9b2c4bbe8a3f03` (`origin/feature/ux03-premium`). Branch: `feature/ux03-hf01-final-local`.

- HF01.04: 15 standalone 390×844 portrait PNGs; 15 SHA-256 references; validator PASS (15 hashes, 4 canonical places, 16 region/object bindings, 2 negative checks); Playwright portrait 75/75 unique screen×viewport cases across 320×640, 390×844, 412×915, 430×932, 768×1024; all no overflow, no sub-44px targets, no broken images. Each source PNG inspected at native size.
- HF01.06: canonical reducer stays source of navigation; ActionButton integrated; component primitives typed. Focus headings on navigation and visible keyboard focus inherited. Responsive mobile navigation wraps into accessible action row.
- HF01.07: explicit reducer dialogue replay/skip transitions; reducer test, E2E page2/replay/skip and session region preservation. Voice user initiated/local only and stopped by `go()` on transition.
- HF01.08: matrix documents only existing guarded paths; browser history distinguished from game Back; reduced-motion/heading focus. No unsupported pause/resume claimed.
- HF01.09: 44 named typed exports; registry validator PASS including 3 negative cases; local development-only React gallery 44/44; keyboard open and ChoiceTile selected interaction PASS. Gallery is not rendered by production server branch.
- HF01.10: packet and 30 references prepared; owner fields remain null, decision is PENDING_OWNER_APPROVAL. No gates changed.

Landscape: original contract test ran 15 screens × 9 configured viewports = 135 checks; report PASS with 0 overflow, undersized targets, blocked hits, broken images or page errors. Portrait: 75 checks PASS. Component gallery and dialogue E2E PASS. Exact full local command suite, CI, export/PWA verification, and app URL are appended after they complete.

Limits: Chromium desktop/mobile emulation only, no physical-device or screen-reader approval. Rights, educational approval, child safety and release remain independent. No production deployment or main merge.

## Final local verification addendum

- `npm run lint`: PASS.
- `npm test`: PASS, 62 tests; includes new dialogue reducer case, existing queue/gate tests, art check and portrait/design-system positive + negative validators.
- `npm run typecheck`: PASS across content SDK, scenario engine, game engine, web, API.
- `EAT_BASE_PATH=/em-an-toan npm run build`: PASS; static routes are `/`, `/ux02`, `/ux03`, `/ux03/showcase`; generated Pages/offline output has 0 approved lessons (44 bytes).
- `EAT_BASE_PATH=/em-an-toan npm run verify:export`: PASS; base path, assets/manifests, offline/draft isolation, matching catalog hashes and asset budgets.
- Export scan of `apps/web/out` for gallery label, portrait artboards, freeze packet and registry: PASS, no review material exposed.
- `EAT_TEST_PORT=3147 npm run test:e2e`: 45 passed, 7 skipped (existing conditional offline/export scenarios and project-specific skips); UX03 portrait (75 per project), landscape (135 per project), dialogue and gallery all passed in desktop/mobile projects.
- `EAT_BASE_PATH=/em-an-toan EAT_TEST_EXPORT=1 npm run test:e2e:export`: 49 passed, 3 skipped (two development-only gallery cases and one project-specific viewport); offline/export checks executed. Portrait export subset: 6 passed, 2 development-only skips.
- Additional short-height/200%-zoom-equivalent narrow viewport (195×422 CSS px) and S15 scroll-reachability test: PASS. This is browser viewport emulation, not physical-device validation.
- Runtime captures: desktop 1440×900 and portrait dialogue 390×844; both HTTP 200, no console or failed-request errors, SHA-256 recorded in HF01.10 runtime manifest.
- Local preview currently responds HTTP 200 at `http://127.0.0.1:3147/ux03/` and `/ux03/showcase/`.

Build/test outputs are from the current worktree. GitHub CI, source commit SHA and PR URL are appended after push and workflow completion. HF01.10 owner decision remains pending.
