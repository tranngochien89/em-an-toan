# GO EAT-UX03 — HF01.04/06/07/08/09 + HF01.10 preparation

## Authorization and source
Owner approved this batch 2026-12-03. Execute actual implementation and review deliverables, not another plan. No routine confirmations. HF01.10 is a protected owner gate: prepare the freeze packet, never grant approval.
- Windows repo C:\project\ai\my\em-an-toan, origin tranngochien89/em-an-toan; Node24, locked npm, PowerShell. No DB required for web preview. Inspect git status/worktrees and fetch origin. New clean worktree C:\project\ai\my\em-an-toan-hf01-final, branch feature/ux03-hf01-final-local from latest origin/feature/ux03-premium. Do not reset to historical SHA, discard user edits or force push. Claim #21/#23–#27; avoid concurrent duplicate work. PR target feature/ux03-premium, NOT main.
- HF01.02/03 integrated at exact 5e5966554a632a4567d20b33b68018f68e8758cb, CI #47098338248 SUCCESS. Use existing docs/UX03/design-review/HF01.02, including 15 PNG + 9 exact WebP. All 48 archive entries matched. No ZIP/download/re-import necessary. Original missing ZIP statement is historical; supplemental evidence EAT-UX03-HF01.02-ORIGINAL-ZIP-VERIFICATION.json supersedes it.
- Read apps/web/AGENTS.md and applicable Next docs, PM/{EXECUTION-POLICY,AGENT-HANDOFF,TASK-INDEX}.md, TASK-REGISTRY.json, HF01.02 manifest, HF01.03 landscape contracts, HF01.05 BRAND-GUIDE.md, existing ux03-model.ts, ux03-layout.ts, experience.tsx, world-renderer.tsx, ux03.css, ux02-scenes.ts, current engine and tests. Use Mekong Storybook Adventure; forest #173F34, paper #FFF3D8, river #32745B, sunshine #E8BD64, leaf #A9C88C. No copied SujiDo art; proposed brand remains review-only until owner freeze.
- Preserve canonical reducer and shared engines; no parallel fake game store, fake progress, educational approval, unsafe lessons, ads, accounts/PII, timers, scores, money, competition, locks or remote TTS. No draft lesson data or review assets in public export/PWA. Adult preview and zero approved catalog remain; no main merge, deployment, child release, DB change or external gate bypass.
- PM-HOTFIX: local technical checks allow sequential candidate work; PROVISIONAL_PASS needs task-specific real outputs and exact successful candidate CI, phase review remains pending. Integration coordinator reconciles authoritative registry, no stale registry overwrite.

## HF01.04 (#21): 15 portrait layouts
Create docs/UX03/design-review/HF01.04/{README.md,PORTRAIT-LAYOUT-CONTRACT.md,portrait-contracts.json,MANIFEST.json,index.html,screens/} and editable artboards/generator. Render 15 independent PNGs at 390x844, not crops/composite, using exact inherited art, Vietnamese DOM typography and controls. Record dimensions, SHA256, source refs, rights pending and fixture status. Static examples explicitly illustrative. Keep outside public export. Implement scoped responsive UX03 runtime layout changes where needed, using model/state authority.
| Screen | Portrait contract |
|---|---|
| S01 | Cinematic welcome, characters without face overlap, primary CTA, adult access |
| S02 | 2x2 companion choice, stack at narrow width, selected text + icon |
| S03 | 3 grade-band tiles, long-label wrapping, no personal identity |
| S04 | Full contain map, all four places, native labeled list fallback, actual visited |
| S05 | Dry riverside park, companion/story panel below scene |
| S06 | Home reading corner, object/furniture placeholders documented |
| S07 | Community garden distinct scene and story actions |
| S08 | School courtyard and actual canonical fictional-route access |
| S09 | Speaker/avatar, full dialogue, page controls, optional local voice |
| S10 | Four regions, 16 canonical object hotspots, native list if overlap, synchronized selection |
| S11 | Six current adapter selectors; compact playfield, G03 default; HF04 new game art deferred |
| S12 | Fictional graph, ordered list alternative, actual route validation/backtrack/check |
| S13 | Compact region album, empty/filled/long states, actual observations only |
| S14 | Single page or stacked journal, actual session, no fake certification |
| S15 | Adult status/settings, zero catalog, local voice, canvas/offline and confirmed reset |
Test portrait 320x640, 390x844, 412x915, 430x932, 768x1024 (75 screen/viewport cases minimum). 15 actual independent reference PNGs. Re-run 105 landscape cases. 44x44 CSS px interactive targets, spacing >=8 where feasible, no blocked center/edge hits or horizontal overflow, no text clipping, visible focus, safe-area/dvh fallback, no forced orientation or uniform shrink. Long labels, 200% zoom, short height, scroll reachability, no scroll traps. Contain actual scene, decorative fill separate. Validate all 15 IDs, action bindings, 4 map places and 16 object IDs, state/fallback geometry; positive/negative tests.

## HF01.06 (#23): Game HUD
Create docs/UX03/design-review/HF01.06/HUD-CONTRACT.md, state matrix JSON and renderable local examples. Refactor actual reusable typed UX03 HUD components, not second shell. Desktop back/title/companion/grade/map/journal/adult/settings as canonical model allows; mobile compact title/back, accessible actions or menu. States default, hover, focus, pressed, selected, disabled, menu open/closed, long title, art fallback, optional voice unavailable. No scores/coins/resources/account. All actionable controls real or clearly review-only; semantic nav/buttons, accessible names, proper focus/escape and return; minimum 44px, no overlap. Test keyboard, touch, fallback and reduced motion.

## HF01.07 (#24): Dialogue & Storytelling
Create docs/UX03/design-review/HF01.07/DIALOGUE-CONTRACT.md, state matrix and renderable local examples. Reuse actual scene/story state; typed speaker, portrait, full text, page indicators, actions. Desktop panel and mobile below-scene panel. Neutral Vietnamese examples; no unapproved safety instructions. States page1/page2, optional voice available/unavailable/playing/stopped, skip/replay/continue/back, long/empty text. Implement necessary skip/replay as explicit safe reducer transitions (or clearly document deferral), preserve region/session. LocalService voice only, user initiated, cancel on exit/reset/page change/disable; no remote TTS/autoplay/typewriter gating. Focus and appropriate announcements. Test actual skip/replay/back, long copy, no voice, keyboard and no network.

## HF01.08 (#25): Navigation & transitions
After 04 and 06 local checks, create docs/UX03/design-review/HF01.08/NAVIGATION-TRANSITIONS.md and transition matrix JSON covering all actual S01–S15 actions/guards/destinations; onboarding, map/regions/story/discovery/games/route, collection/journal/adult, menus, pause/resume if applicable, back/exit/reset. Distinguish browser back/refresh from in-game BACK; preserve canonical state restrictions. No hidden duplicate state. Short optional 120–240ms animation, instant reduced-motion fallback, no flashing, no blocked exit; restore focus, stop audio/effects. Test rapid clicks, invalid actions, back/refresh, reset cancel/confirm. Do not claim unsupported flows.

## HF01.09 (#26): 40+ component system
After 06/07/08, create docs/UX03/design-review/HF01.09/{DESIGN-SYSTEM.md,COMPONENT-INVENTORY.md,component-registry.json} and renderable local component gallery. Count distinct real reusable components/primitives with implementation/source export, functional purpose, actual rendered demo, category, token, screens, min targets, states, keyboard/focus and fixture/runtime mapping. Variants are NOT separate items. Aim for these 44 candidates, adapt to actual architecture:
- Foundations (6): ActionButton, IconButton, BackControl, TextLink, ToggleControl, ChoiceTile.
- Shell (7): GameFrame, GameHUD, ContextTitle, CompanionBadge, GradeSelector, CompactMenu, SceneNavigation.
- Scene (7): AspectFitScene, LandmarkSign, ObjectHotspot, AccessibleObjectList, SceneCaption, ObservationMarker, SceneFallback.
- Dialogue (6): DialoguePanel, SpeakerPortrait, SpeakerName, DialogueText, PageIndicator, VoiceControl.
- Gameplay presentation (7): GameSelector, Playfield, MatchTile, MatchConnector, SequenceCard, RouteNode, RecallCard.
- Journal/collection (5): RegionFilter, CollectionTile, AlbumEmptyState, JournalEntry, JournalPage.
- Feedback/settings (6): InlineStatus, ErrorNotice, LoadingNotice, SettingsRow, ConfirmationDialog, AdultPreviewNotice.
At least 40 distinct reusable UI components, not decorative sprites or fictitious names. Existing components count only if verified and demonstrated. Clearly classify runtime vs review-only reference. Do not implement future HF04 game logic just to meet count. Test registry uniqueness/export links, rendered demos and interaction/keyboard. No public draft/gallery exposure.

## HF01.10 (#27): prepare phase acceptance, DO NOT approve
Prepare docs/UX03/design-review/HF01.10/{PHASE-ACCEPTANCE.md,REVIEW-CHECKLIST.md,freeze-candidate.json,index.html}, link actual 15 landscape + 15 portrait PNGs, brand candidates, HUD/dialogue, navigation and component demos. Exact candidate SHA (separate evidence commit references tested source), hashes, CI, defects/severity and limits. Include S12 decorative crossing, single-pose characters/SVG placeholders, HF04 future game-specific art, device/rights/content gates. Decision PENDING_OWNER_APPROVAL, approvedBy/approvedAt/approvalEvidence null. No self-approval, no PROVISIONAL_PASS for #27. Prepare EXTERNAL_GATE once actual prerequisites accepted. Final design freeze requires owner; no dependent HF02/HF03 progression through #27 absent real decision. This does not grant rights/content/release approval.

## Execution and acceptance
1. Fetch latest branch and claim local lane. Use prior exact Git assets. If running extracted-package verifier against repository docs, stage the exact 48 allowlisted original files in ignored local folder because REPOSITORY-HANDOFF.md is additional; never delete repo docs or weaken verifier to match. Original ZIP verified separately.
2. Execute 04 → 06 → 07 → 08 → 09 → 10-prep. Focused tests + screenshots + evidence per task in docs/UX03/PM/evidence/EAT-UX03-HF01.xx.md. Commit coherent deliverables. Do not mark tasks done based on plans; phase report separate. No need per-task human review.
3. npm ci; npm run ux03:queue; npm run lint; npm test; npm run typecheck; install Chromium only if missing; npm run test:e2e. Run validators and focused UX03 tests. Capture 75+ portrait, 105 landscape screen/viewport cases, 15 actual portrait reference images, all 4 region and 6 adapter selector states, actual route/session, empty/long/error, keyboard, touch, reduced motion. Record actual pass/fail, image and layout measurements and known issues. Inspect each image natively. Chromium not real-device or full screen-reader approval.
4. Set EAT_BASE_PATH=/em-an-toan for npm run build and npm run verify:export; EAT_TEST_EXPORT=1 for npm run test:e2e:export. Restore only task-set env variables. Verify review docs/images/manifest/drafts absent from public export/PWA and approved catalog zero. Release HOLD expected. HF02/root regression. Do not touch DB. Start Next dev on available port, actual HTTP 200 for /ux03/ and /ux03/showcase/; report actual URL/process state. No killing unrelated process.
5. Push local branch and draft PR to feature/ux03-premium. Exact CI all jobs; fix scoped defects. Update #21,23–27,17 with exact evidence; preserve 76 IDs and seven external gates; no stale authoritative registry edits, no main/Pages. Report auth/CI blockers truthfully. Coordinator accepts integration with expected SHA after exact CI.
6. Final report Vietnamese: task-by-task PASS/PARTIAL/BLOCKED (technical), actual 15 portrait references and verified component count, check counts, changed paths, evidence, exact base/head/PR/CI, local URL if running, known gaps, freeze packet pending owner. Stop at HF01.10 owner gate. Do not fabricate independent reviewers or agents.
