# HF01 close acceptance — technical candidate

**Overall: PARTIAL / PENDING_OWNER_APPROVAL.** This file gathers evidence for the HF01 close review; it does not grant Visual Design Freeze or release authorization.

## Corrective candidate FIX01–FIX04 — current local verification

**State: technical PASS locally; exact GitHub CI for the correction candidate pending.** The correction candidate is `f42a2fea0353e78c9ea25331facdc86fa762dbf9`, based on `8df3202af151d989e7e006eeec69dba2c8e0c5bc`; acceptance status will only be restored after the pushed SHA receives successful exact CI.

Machine-readable verification record: [`EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json`](../../PM/evidence/EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json). It distinguishes local tests from pending exact CI and preserves the device, accessibility, asset-rights, content and owner-approval limits.

- FIX01: 44 unique domain components with declared purposes, props, states and use specimens; 15 actual runtime integrations, 22 interactive and 22 semantic specimens. Validator passes five negative fixtures; the browser test verifies all interactive specimens.
- FIX02: shared HUD/navigation/title/grade, map/location/object/list, dialogue/page/voice and reset/settings controls now participate in canonical runtime flows. Dialog page changes focus their heading; cancellation returns focus; unsupported local voice retains visible story text.
- FIX03: all 15 390×844 artboards were regenerated, manifest/hash refreshed and each PNG inspected at native size. S02 figure balance, S11 neutral G03 playfield with six selectors, and S13 canonical Ven sông objects are corrected. S06's missing furnishings remain an inherited-art limitation; S12 remains a fictional decorative graph.
- FIX04: 75/75 portrait and 105/105 landscape contracts passed, plus four region paths, six selectors, route backtrack, empty/filled session, adult reset cancel/confirm, keyboard, reduced motion, voice unavailable and focus return. Full development E2E passed 27 with 3 project skips; static-export E2E also passed 27 with 3 intended skips. `npm run check` passed, including export verification (0 approved lessons; drafts/gallery excluded).

The prior candidate and CI details below are historical and do not certify this correction SHA.

## Scope completed in candidate

- HF01.04–.08 layout/UI artifacts retained and corrected in place; 15 independent portrait boards and 15 landscape references/contracts.
- HF01.09 design system inventory contains 44 purposeful React exports; the corrective candidate integrates 15 into runtime; 22 interactive and 22 semantic/static examples are presented in the gallery.
- Corrections address generic component wrappers, reusable HUD/navigation/dialogue integration, portrait content mismatch, S11 neutral matching, S13 Ven sông objects, adult review index labeling, and keyboard/runtime checks.
- Provenance, final visual review, release gates and HF02–HF08 roadmap are documented beside this file.

## Verification record — local Windows candidate

All listed local checks were run against the final portrait render. Exact candidate `62d34a60495bd00912bb3d06eb063ed4677bba08` passed [GitHub Actions run 47147733212](https://github.com/tranngochien89/em-an-toan/actions/runs/47147733212).

| Check | Candidate result |
|---|---|
| Portrait boards and responsive cases | PASS — 15 independent boards; 75/75 cases, 5 widths; 0 overflow, broken images or targets under 44px |
| Landscape layout contracts | PASS — 15 boards × 7 landscape sizes = 105; 30 additional portrait/narrow cases (135 total report checks); 0 overflow, bad hit tests or broken images |
| HUD/dialogue/navigation | PASS in automated browser flows; real shared components integrated; focus/keyboard, dialogue replay/skip, route, reset and fallback flows exercised |
| React design system | PASS — 44 meaningful unique exports; 9 integrated; gallery exercised 22 interactive and 22 semantic/static specimens |
| Lint | PASS — `npm run lint` |
| Typecheck | PASS — `npm run typecheck` |
| Unit/contract suite | PASS — 62 tests; portrait/design validators: 15 screenshots, 44 components; 5 negative validation cases |
| Development browser suite | PASS — 26 passed, 3 skipped by project/environment; earlier stale role/button selectors were corrected and rerun successfully |
| Production build/export | PASS — `npm run build`, `npm run verify:export`; 0 approved catalog entries, no draft lesson export |
| Static export browser suite | PASS — 26 passed, 3 intentionally skipped (development gallery/evidence capture) |
| GitHub CI | PASS — [run 47147733212](https://github.com/tranngochien89/em-an-toan/actions/runs/47147733212) on candidate `62d34a60495bd00912bb3d06eb063ed4677bba08`; all workflow jobs succeeded |
| Local runtime | PASS — `http://127.0.0.1:3147/ux03/` and `http://127.0.0.1:3147/ux03/showcase/` return HTTP 200 |

## Acceptance boundary

Browser evidence is desktop Chromium emulation. No physical-device, screen-reader, expert education, child-safety, rights, or owner visual decision is claimed. `HF01.09` is PROVISIONAL_PASS on exact tested SHA/CI; `HF01.10` is EXTERNAL_GATE and awaits coordinator/owner review. `approvedBy`, `approvedAt`, and `approvalEvidence` stay null; approved catalog count stays zero. Do not merge or publish while the release gate is HOLD.
