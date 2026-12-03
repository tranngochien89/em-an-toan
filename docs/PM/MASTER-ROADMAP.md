# Em An Toàn — Master roadmap đến v1.0

Snapshot 2026-12-02. Baseline `3cc0aef8d6bbe69dd8283e5c4b575c118dec0c5b` / CI [46917519934](https://github.com/tranngochien89/em-an-toan/actions/runs/46917519934) 3/3 jobs success; 19 unit/integration, dev E2E 10 pass + 2 intentional skip, static 12 pass; MariaDB 11.4 test PASS; 3 Moderate advisories still open. R00, R01 and R03 are stacked draft PRs #1, #2, #3. Main and gh-pages unchanged. No official published lessons. This plan refines rather than deletes R00's 66-task baseline; R02 prototype/pilot remains unaccepted.

## Execution model
PM directs the sequence; BA/EDU/PED -> GDD/ART/UX -> ARCH/FE/GAME/BE -> QA/SEC -> OSS. These are workstream roles, not independently running background agents. Work proceeds in interactive batches with exact-commit evidence; no claims of human reviews or delegated execution without proof. External gates require real qualified human reviewers and owner authorization. Do not wait for all content to build technical fixtures, but never publish drafts to children.

## Issue and task registry

89 remaining work items, grouped in 8 umbrella issues. Status IMPLEMENTED_CANDIDATE means code in the R03.03A candidate, not tested acceptance. PLANNED means not implemented; EXTERNAL_GATE requires human involvement. Update the register with evidence at each phase boundary. Dependencies are phase-level gates; technical-only work may run on synthetic data while evidence research proceeds.

| Phase | Work | Issue | Tasks |
|---|---|---|---:|
| R01.02 | EDU — Xác minh văn bản gốc và phiên bản hiện hành and related work | [#4](https://github.com/tranngochien89/em-an-toan/issues/4) | 6 |
| R01.03 | BA/PED — Ma trận năng lực lớp 1–2 and related work | [#4](https://github.com/tranngochien89/em-an-toan/issues/4) | 4 |
| R01.04 | EDU/GDD — Chuẩn câu hỏi và phản hồi and related work | [#4](https://github.com/tranngochien89/em-an-toan/issues/4) | 4 |
| R01.06 | EDU/PED — Soạn 3 bài mẫu nước and related work | [#4](https://github.com/tranngochien89/em-an-toan/issues/4) | 6 |
| R02.01 | UX/QA/PED — Nghiệm thu luồng prototype với người lớn and related work | [#4](https://github.com/tranngochien89/em-an-toan/issues/4) | 3 |
| R03.03A | ART/UX/FE/QA — Design System và tokens and related work | [#5](https://github.com/tranngochien89/em-an-toan/issues/5) | 6 |
| R03.03B | ARCH/GAME/FE — Game adapter contract and related work | [#6](https://github.com/tranngochien89/em-an-toan/issues/6) | 8 |
| R03.03C | GDD/GAME/ART/FE — Achievement system and related work | [#6](https://github.com/tranngochien89/em-an-toan/issues/6) | 6 |
| R03.03D | QA/UX/SEC — Responsive visual audit and related work | [#6](https://github.com/tranngochien89/em-an-toan/issues/6) | 3 |
| R03.04 | ARCH/BE/EDU — Schema học liệu v2 và compatibility and related work | [#7](https://github.com/tranngochien89/em-an-toan/issues/7) | 8 |
| R03.05 | SEC/ARCH/QA — Threat model và privacy audit and related work | [#8](https://github.com/tranngochien89/em-an-toan/issues/8) | 8 |
| R04 | EDU/ART/PED/GDD — Water content pack 15 and related work | [#9](https://github.com/tranngochien89/em-an-toan/issues/9) | 8 |
| R05 | QA/SEC/PED — Full regression matrix and related work | [#10](https://github.com/tranngochien89/em-an-toan/issues/10) | 5 |
| R06 | PM/PED/QA — Recruit real reviewers and pilot partners and related work | [#10](https://github.com/tranngochien89/em-an-toan/issues/10) | 5 |
| R07 | OSS/PM/SEC — License decision and copyright owner and related work | [#11](https://github.com/tranngochien89/em-an-toan/issues/11) | 6 |
| R08 | OSS/PM/EDU — Community feedback cadence and related work | [#11](https://github.com/tranngochien89/em-an-toan/issues/11) | 3 |

Detailed registry: [MASTER-TASK-REGISTRY.csv](MASTER-TASK-REGISTRY.csv). Original scope: [R00 roadmap](../R00/R00.06-ROADMAP.md), [R00 product backlog](../R00/PRODUCT-BACKLOG.csv), [scenario backlog](../../content/SCENARIO-BACKLOG.csv).

## Sequence and gates
1. R03.03A visual foundation, CI and adult review. R01.02–R01.06 Vietnam evidence and 12 drafts can progress separately; human review required before child testing.
2. R03.03B–D adapters, feedback, optional audio, visual QA and targeted security triage. Use synthetic fixtures. R02 adult prototype review; child pilot preparation only.
3. R03.04 authoring/validation/release governance: local tools first, no public CMS/auth or child cloud data in MVP. R03.05 offline and security review.
4. R04 build 60 original scenarios (15 per topic, 32 primary + 28 lower-secondary). The 12 pilot scenarios are included, not additive. Human expert/pedagogy/rights review for each revision before publish.
5. R05 acceptance and R06 supervised pilot; verify real devices, accessibility, consent, safety, learning outcomes, corrections. No child data in public GitHub.
6. R07 legal/owner approval, stacked PR reconciliation, tested release, deployment decision and v1.0 tag. R08 expansion deferred.

## Acceptance status
Technical CI baseline PASS, release HOLD. Three Moderate dependencies require triage; no full offline pack yet. Real-device Safari, accessibility audit, human review, consent, pilot, license and release permissions pending. No production DB operations or automated merge/deploy. Project milestones/board not created in this batch; umbrella issues and CSV are the canonical execution tracker until owner approval.

## 2026-12-03 execution reconciliation

Engineering candidates R03.03B–D, R03.04, R03.05 and draft art all pass their observed CI runs. See [QA evidence](../QA/R05-ACCEPTANCE-PLAN.md). Registry now has per-task remaining gates and evidence references; status describes candidate scope, never full child release. Counts: PARTIAL_RESEARCH=6, EXTERNAL_GATE=15, DRAFT_READY=15, BLOCKED=3, PROTOCOL_READY=2, AUTOMATED_PASS=8, PARTIAL=18, AUTOMATED_PASS_PREVIEW=12, CANDIDATE_TESTING=1, AUTOMATED_PASS_G01_ONLY=3, AUTOMATED_PASS_BUILD_BUDGET=1, DRAFT_ART_READY=1, QA_MATRIX_READY_PARTIAL=1, DEFERRED=3. R01/R04 includes 60 storyboards, 12 question drafts, 60 concept art files; 48 need full questions, all need real review. R05/R06 protocol and 60-ID matrix prepared, no pilot. R07 license proposal, release evidence template and fail-closed preflight prepared, no license grant/merge/deploy/tag. TypeORM upgrade experiment in PR #13 pending strict locked acceptance. Keep gh-pages/main unchanged. R08 deferred. Real humans required; roles are workstreams, not active agents.

TypeORM security remediation experiment completed PASS; exact lock recovered (Git blob 5ce0b6306c53a26d36a307cebf5624013a63863b) and integrated for strict npm ci rerun. No current production changes. Earlier status counts are historical snapshot; see current registry.

## Remaining-work reconciliation 03/12/2026
HF01 exact correction CI #47009690599 PASS. All 89 registry IDs preserved (86 through v1.0, three deferred). R04: 60 candidate questions, 180 options/feedback, 60 concept SVGs, 13 source candidates; 60 local review-only runtime mappings. Schema v2 and all-adapter text/card offline implemented, exact integration CI pending. Human review, targeted source/rights checks, final art/audio, manual device/accessibility, pilot and license/release approval remain. No published lessons, main/gh-pages unchanged.
