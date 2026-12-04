# Candidate reconciliation report — HF01 + HF02.01

## Source refs checked

- HF01 source: `feature/ux03-hf01-final-local` at `d2a22def4881177acf67f2b4193c9dbaf6bcc1a2`; PR #95 remains open/draft; exact CI #47249817785 succeeded.
- HF02.01 source: `feature/ux03-hf02-01-character-bible` at `88899486d3771722f4e6f09f306b28e2a1ea7f23`; PR #96 remains open/draft; exact CI #47252628772 succeeded.
- Integration base for HF02 source was `6b67c0a10df7a62958ceadadab9c2b4bbe8a3f03`, older than the HF01 candidate. A wholesale merge would remove or revert HF01 files, so only the HF02.01 review-art directory and task evidence were imported.

## Registry reconciliation

The integrated registry retains all 76 unique task IDs and all HF01.01–HF01.09 `PROVISIONAL_PASS` evidence from the HF01 candidate. HF02.01 is reconciled to `PROVISIONAL_PASS` with its 4 original sheets, 16 turnaround views, 4 inherited references, 45 asset assertions, 9 showcase checks, source candidate and source exact CI. HF01.10 remains `EXTERNAL_GATE`; owner approval values are not added. No HF01 tasks are dispatched again.

## 61 versus 62 tests

These numbers count individual Node test cases, not test files. The HF02.01 source branch is based on the earlier integration baseline and runs 61 tests. HF01 adds one dialogue reducer regression case (`dialogue replay, skip and back preserve canonical region and session`) in `tests/ux03-model.test.ts`, producing 62 tests on the HF01 candidate. The added case is present in the integrated source; both are consistent with their respective exact heads. Final integrated `npm run check` output is authoritative for this candidate.

## Showcase package boundary

`staging-packages/ux03-hf02-01-showcase-review-only/` contains only the standalone HTML, four SVG images, package manifest, minimal access notes and generated verification report. It excludes the Bible, provenance documents, all draft lessons, app source/runtime and learner data. It requires hosting-layer authentication; `noindex` is not treated as access control. This package has not been uploaded or deployed. It is outside `apps/web`, so Pages export does not copy it.

## Pending gates and limitations

Rights/licensing, owner visual approval, cultural/education review, safeguarding, manual accessibility and phase review are pending. Characters remain review-only and not available for child-facing routes. Production release remains HOLD.

## Current integration verification

- Integrated `npm run check` passed: 62/62 unit/contract tests, draft-art check, 15 portrait contract checks plus negative cases, 44 design-system components plus negative cases, typecheck, build and static export.
- HF02.01 asset validator: 45/45; source offline showcase: 9/9; packaged review showcase: 24/24 at 360/390/768/1440 px with no network requests or errors.
- Static export verification passed with zero approved lesson entries and no draft lesson data. The package is outside `apps/web` and not in the Pages export.
- Review-only staging archive: `staging-packages/ux03-hf02-01-showcase-review-only.zip`; SHA-256 `355F7F31E1A59C97E9A60405CC4F305540DAB93B307D149A2FD8B6F194030104`. It requires host-level authentication. No Render or staging deployment was performed.
- Queue after registry reconciliation: 11 `PROVISIONAL_PASS`, 1 `EXTERNAL_GATE`, 64 `WAITING_DEPENDENCY`; no technical task is READY. HF01.10 is the sole external-preparation item, remains awaiting actual owner decision; HF02.02 remains transitively blocked behind that gate.
