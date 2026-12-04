# HF01 close acceptance — final technical candidate

**Overall: TECHNICAL PASS / PHASE REVIEW PENDING / OWNER APPROVAL PENDING. Release: HOLD.** This is an evidence packet, not a Visual Design Freeze or production release decision.

## Candidate identity and exact CI

- Repository: `tranngochien89/em-an-toan`
- Candidate branch: `feature/ux03-hf01-final-local`
- Reviewed baseline: `344f81a827711626672b51c819fcf7a9208793ef`
- Required run `47240757931`: **SUCCESS** on exact baseline SHA; dependency audit, verification and MariaDB jobs succeeded.
- PR-triggered run `47242437976`: **SUCCESS** on the same SHA; all three jobs succeeded. PR #95 remains open draft to `feature/ux03-premium`.
- HF01.10 decision remains `PENDING_OWNER_APPROVAL`; approval identity/time/evidence are null; approved catalog count is 0; release is HOLD.

## Work package results

| Work package | Result | Evidence / boundary |
|---|---|---|
| Baseline/branch/PR/CI verification | PASS | Worktree was clean at baseline; branch, target and open draft PR checked; both exact-SHA runs succeeded. |
| FIX01 component meaning and gallery | PASS | 44 distinct purpose-specific components; 15 integrated runtime; 22 interactive and 22 semantic/static specimens. Each catalog entry records purpose, props, behavior, state, fixture and intended screens. |
| FIX02 shared runtime controls | PASS | HUD, title/context, grade, navigation, scene/object discovery, dialogue/voice and settings/reset remain connected to the canonical runtime flows. |
| FIX03 visual corrections | PASS | 15 portrait references regenerated and reviewed; corrected S02 scale, S11 neutral G03 presentation and S13 Ven sông fixture. |
| FIX04 regression/build/export | PASS | Previous exact candidate `npm run check`, 75 portrait and 105 landscape checks, dev/static browser regressions, and gallery check all passed. Current final-packet validator additionally checks offline images/catalog/rights boundary. |
| Design System V1.0 Candidate, tokens and guidance | PASS as review candidate | 44-entry catalog, semantic token set and component usage guidance are linked. CSS token centralization is partial; this is documented and not misrepresented as a production-wide token migration. |
| Offline HTML review showcase | PASS | Opens by file path with no server or internet. Browser opened 31 local images and rendered 44 component entries. Screenshot view is static; live React specimens remain dev-only. |
| Screenshot index | PASS | SHA-256 index covers 15 landscape + 15 portrait boards, gallery capture and 2 runtime captures. |
| Asset provenance and rights | PARTIAL / RIGHTS DECISION BLOCKED | 117 tracked image/vector assets inventoried by hash; 48 are HF01 review assets. No licenses or redistribution rights are marked cleared. Source/rights reviewer must complete per-file disposition. |
| Device/accessibility | PARTIAL / HUMAN QA PENDING | Browser/keyboard/viewport evidence exists. Physical Android/iOS, real text zoom, VoiceOver/TalkBack and expert review are not performed. Detailed checklists are provided. |
| Educational content and child safeguarding | PENDING specialist | No educational content is approved. Adult review fixtures do not establish suitability for child-facing release. |
| Owner Visual Design Freeze | PENDING_OWNER_APPROVAL | Owner must inspect the exact visual candidate and record the decision. No self-approval is entered. |
| Release authorization | HOLD | No merge or production deployment. Protected content, rights and safety gates are unchanged. |

## Verification evidence

- Baseline FIX01–FIX04 machine report: [`EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json`](../../PM/evidence/EAT-UX03-HF01-FINAL-CORRECTIONS-TEST-REPORT.json).
- Final05 local packet verification: [`EAT-UX03-HF01-FINAL05-TEST-REPORT.json`](../../PM/evidence/EAT-UX03-HF01-FINAL05-TEST-REPORT.json).
- Full `npm run check` on baseline: lint, 62 unit/contract checks, typecheck, build and static export verification passed. Baseline browser regression: dev 27 passed/3 skipped; static export 27 passed/3 intentional dev-only skips. Portrait 75/75; landscape 105/105.
- Final05 packet validator: 44/15/22/22 component classification, 15 + 15 screens, 117 visual assets/48 HF01, 31 offline image previews and all 44 catalog entries passed; all inventoried asset rights remain unverified by design.
- Exact screenshots: [`SCREENSHOT-INDEX.md`](SCREENSHOT-INDEX.md). Offline showcase: [`../HF01.09/index.html`](../HF01.09/index.html).
- Human acceptance steps: [`REVIEW-CHECKLIST.md`](REVIEW-CHECKLIST.md); rights detail: [`ASSET-PROVENANCE-REGISTER.md`](ASSET-PROVENANCE-REGISTER.md); status summary: [`RELEASE-GATE-STATUS.md`](RELEASE-GATE-STATUS.md).

## Known limitations

S06 inherited room image lacks furnishings; S12 route edges are decorative; characters remain single-pose; game art is a presentation fixture. Type, spacing, radius and motion tokens are candidate guidance rather than a fully centralized runtime stylesheet. Offline gallery images are static references, not live React controls. No physical-device, specialist accessibility, educational, safeguarding or independent asset-rights decision is claimed.

## Acceptance status

Technical HF01.04, HF01.06–.09 tasks have exact CI-backed `PROVISIONAL_PASS` in the registry; phase acceptance remains pending. HF01.10 remains `EXTERNAL_GATE` and must remain so until actual owner approval is recorded. The current packet does not authorize merge, deploy, publication or a new feature phase.
