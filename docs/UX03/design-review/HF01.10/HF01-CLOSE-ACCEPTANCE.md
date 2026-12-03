# HF01 close acceptance — technical candidate

**Overall: PARTIAL / PENDING_OWNER_APPROVAL.** This file gathers evidence for the HF01 close review; it does not grant Visual Design Freeze or release authorization.

## Scope completed in candidate

- HF01.04–.08 layout/UI artifacts retained and corrected in place; 15 independent portrait boards and 15 landscape references/contracts.
- HF01.09 design system inventory contains 44 purposeful React exports; 9 are integrated into the runtime; 22 interactive examples and 22 semantic/static examples are presented in the gallery.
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
