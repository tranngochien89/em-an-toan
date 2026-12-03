# EAT-UX02-HF02 — visual candidate
Baseline main d3341be993be87a1d2a3b536fe6c932da88446da, main CI #47022481376 and Pages/live smoke PASS. Scope: visual improvements only, no new backend, no new approved lessons. Existing stable root and UX02 navigation retained.

| Task | Change | Gate |
|---|---|---|
| HF02.01 | Four transparent gouache sprite cutouts with verified Git blobs and SHA256 manifest | Candidate, rights pending |
| HF02.02 | Character positioning and scale across scenes/grades/guide, native image fallback | Browser and visual QA |
| HF02.03 | Continuous authored SVG community landscape, river, bridge, rice fields, houses, school and garden; native four signposts and visit markers | Visual QA; vector not finished painted map |
| HF02.04 | Real session journal notebook, four photo entries, actual observations only | Browser QA |
| HF02.05 | Storybook-specific presentation of six existing mini-games: reduced interface chrome, character-led story, object-stage selection, paper matching/order/recall, fictional route | All-adapter browser regression |
| HF02.06 | Preserve classic adapters/Phaser, optional local voice, reduced motion, actual session completion | Browser QA; no recorded audio |
| HF02.07 | Export integrity and size budget including all 8 WebP assets; visual desktop/mobile/tablet acceptance | Exact CI and image inspection |
| HF02.08 | Merge/deploy adult preview after technical/visual checks | HOLD until checks |

Rejected generated mockup contact sheets contained baked UI and unreviewed traffic/lesson examples; never copied into app. Character art is AI-assisted and single pose, rights review pending. Map is authored layered vector (not a generated flattened screenshot); real native controls. No actual safety directions or fake progress; four regions and neutral exercises remain accessible; no new tracking/storage. UX02 scene art not full offline pack; official catalog remains 0. Original ten reference PNG synchronization remains separate Windows task. 

Follow-up: G03 two-touch source/target matching plus accessible selects; G05 authored landmark icons; G06 recall uses painted mascot and removes emoji prefix in storybook only. G02 object selection plane avoids overlapping controls. Browser tests exercise all six shared adapters within storybook, keyboard selection, incorrect route retry, four loaded sprites/dimensions, journal truthfulness, network isolation and vector fallback. Existing classic Phaser test retained.

CI #47024333997: lint, unit, typecheck, build, export, database, audit PASS; development browser 27 passed/7 skipped/4 failed. All-six storybook test passed desktop/mobile. Two failures repeated on both viewports: Playwright width closure not serialized, and static image request failing before React hydration prevented onError fallback. Corrected explicit evaluate parameter and hydration-time complete/naturalWidth checks for characters and painted scenery, strengthened fallback selector. Exact follow-up CI and screenshot inspection required.

Exact commit 478f273 / CI #47024792378 PASS 3/3: 42/42 unit, 31 development E2E (+7 skips), 37 static E2E (+1 matrix-only skip), eight image digests (374122 bytes), UX02 gzip+art budget 601797 bytes. 24 HF02 static screenshots manually inspected on desktop/mobile. New characters, notebook and continuous map are rendered correctly; on mobile welcome a higher-specificity legacy selector overlapped mascot and Minh. Follow-up overrides that selector, asserts nonoverlapping bounding boxes and removes duplicate game title/eyebrow to increase play area. Exact follow-up CI and screenshots required before publishing. Prior artifact staged only; no production change.
