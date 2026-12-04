# HF01 technical evidence batch

## Final corrections addendum — 2026-12-03

The original candidate notes below are historical and superseded for HF01.09 by the coordinator's CR01–CR05 review. This addendum records the actual local close-candidate checks; exact push SHA/CI is pending and is documented separately in [`EAT-UX03-HF01-CLOSE-LOCAL.md`](EAT-UX03-HF01-CLOSE-LOCAL.md).

- CR01: 44 purposeful, typed exports; 9 integrated in runtime; 22 interactive and 22 semantic/static examples; gallery browser test exercises every interactive specimen including keyboard, checkbox/details, toggle/selection, dialog Escape and confirmation.
- CR02: runtime shares GameHUD, SceneNavigation, BackControl, ContextTitle, CompanionBadge, DialoguePanel, ConfirmationDialog, SettingsRow and ActionButton with existing reducer/local voice flow.
- CR03–CR04: 15 portrait screens regenerated; S11 neutral G03 matching presentation and six selectors; S13 Ven sông fixture labels match selection; adult-only review index has no simulated score/progress. Native review repeated; S05–S08 story cards compacted.
- CR05: 75 portrait cases PASS; 105 landscape cases PASS plus 30 portrait/narrow checks (135 total); 26/29 desktop dev browser tests and 26/29 static-export browser tests PASS, with three environment/development-only skips each. Two stale selector failures were fixed and focused tests rerun PASS.
- `npm run check` PASS (lint, 62 unit/contract tests, typecheck, build, export verification); 0 approved lessons. Local screenshots/hash manifest refreshed; both runtime routes HTTP 200.
- Remaining: exact CI on pushed HEAD, coordinator technical review, owner visual freeze, rights, education, safeguarding, physical-device and screen-reader audits. No approval is inferred.

Base: `6b67c0a10df7a62958ceadad9b2c4bbe8a3f03` (`origin/feature/ux03-premium`). Branch: `feature/ux03-hf01-final-local`.

- HF01.04: 15 standalone 390×844 portrait PNGs; 15 SHA-256 references; validator PASS (15 hashes, 4 canonical places, 16 region/object bindings, 2 negative checks); Playwright portrait 75/75 unique screen×viewport cases across 320×640, 390×844, 412×915, 430×932, 768×1024; all no overflow, no sub-44px targets, no broken images. Each source PNG inspected at native size.
- HF01.06: canonical reducer stays source of navigation; ActionButton integrated; component primitives typed. Focus headings on navigation and visible keyboard focus inherited. Responsive mobile navigation wraps into accessible action row.
- HF01.07: explicit reducer dialogue replay/skip transitions; reducer test, E2E page2/replay/skip and session region preservation. Voice user initiated/local only and stopped by `go()` on transition.
- HF01.08: matrix documents only existing guarded paths; browser history distinguished from game Back; reduced-motion/heading focus. No unsupported pause/resume claimed.
- HF01.09: 44 named typed exports; registry validator PASS including 3 negative cases; local development-only React gallery 44/44; keyboard open and ChoiceTile selected interaction PASS. Gallery is not rendered by production server branch.
- HF01.10: packet and 30 references prepared; owner fields remain null, decision is PENDING_OWNER_APPROVAL. No gates changed.

Landscape: re-ran `tests/e2e/ux03-layout-contracts.spec.ts --project=desktop --grep "contracts render"`: 15 screens × 7 landscape viewports = 105/105 contract cases PASS. The committed report also records 30 portrait regressions, 135 total, with 0 overflow, undersized targets, blocked hits, broken images or page errors. Portrait: 75/75 screen×viewport cases PASS across 320×640, 390×844, 412×915, 430×932, 768×1024. Component gallery, dialogue and 195×422 narrow viewport E2E PASS.

Limits: Chromium desktop/mobile emulation only, no physical-device or screen-reader approval. Rights, educational approval, child safety and release remain independent. No production deployment or main merge.

## Final local verification addendum

- `npm run lint`: PASS.
- `npm test`: PASS, 62 tests; includes new dialogue reducer case, existing queue/gate tests, art check and portrait/design-system positive + negative validators.
- `npm run typecheck`: PASS across content SDK, scenario engine, game engine, web, API.
- `EAT_BASE_PATH=/em-an-toan npm run build`: PASS; static routes are `/`, `/ux02`, `/ux03`, `/ux03/showcase`; generated Pages/offline output has 0 approved lessons (44 bytes).
- `EAT_BASE_PATH=/em-an-toan npm run verify:export`: PASS; base path, assets/manifests, offline/draft isolation, matching catalog hashes and asset budgets.
- Export scan of `apps/web/out` for gallery label, portrait artboards, freeze packet and registry: PASS, no review material exposed.
- Full local development E2E before the final showcase-only narrow-label CSS refinement: 47 passed, 7 skipped. After that CSS refinement, the 6 focused UX03 browser tests passed locally, including 75 portrait cases, dialogue, 44-component gallery and narrow viewport; landscape 105/105 was rerun separately. GitHub CI run 47118484390 subsequently passed the complete development and exact static export browser regression on candidate `6dbf0bd2d40251de9cdf43f810a681e7017005f6`.
- Static export E2E before the final showcase-only CSS refinement: 51 passed, 3 skipped (gallery is intentionally development-only and one project-specific viewport). The final exact export browser suite also passed in CI run 47118484390; offline/export checks were included.
- Additional short-height/200%-zoom-equivalent narrow viewport (195×422 CSS px) and S15 scroll-reachability test: PASS. This is browser viewport emulation, not physical-device validation.
- Runtime captures: desktop 1440×900 and portrait dialogue 390×844; both HTTP 200, no console or failed-request errors, SHA-256 recorded in HF01.10 runtime manifest.
- Local preview currently responds HTTP 200 at `http://127.0.0.1:3147/ux03/` and `/ux03/showcase/`.

Build/test outputs are from the current worktree. Candidate source: `6dbf0bd2d40251de9cdf43f810a681e7017005f6`; exact GitHub CI run 47118484390 SUCCESS (mariadb, dependency-audit, verify including development and static export browser regression); draft PR #95 targets `feature/ux03-premium`: https://github.com/tranngochien89/em-an-toan/pull/95. Local app responds HTTP 200 at `http://127.0.0.1:3147/ux03/` and `/ux03/showcase/`. HF01.10 owner decision remains pending; no approval is inferred from CI.
