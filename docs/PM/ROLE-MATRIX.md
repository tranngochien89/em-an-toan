# Workstream roles & review protocol

| Role | Owner of work | Required handoff |
|---|---|---|
| PM | Scope, backlog, evidence and issues | Stage gate and blocker report |
| BA | Learning requirements and grade matrix | EDU/PED reviewed objectives |
| EDU | Vietnam source register/evidence and drafts | Real expert review |
| PED | Age, comprehension, child safeguarding | Independent teacher/safeguarding reviewer |
| GDD | Story, game mechanics, feedback | UX and gameplay contracts |
| ART | Original vector assets, art brief | Rights/alt/visual review |
| UX | UI, mobile, accessibility | FE implementation and QA matrix |
| ARCH | Boundaries, packages, ADRs | BE/FE contracts |
| FE | Next.js UI, local state | QA responsive and accessibility |
| GAME | Scenario/Phaser adapters | Deterministic tests and fallback |
| BE | NestJS, DB and content tooling | Read-only/privacy/DB QA |
| QA | Independent test evidence and defects | Exact SHA report, no fake PASS |
| SEC | Privacy, threat model, advisories | Release blockers and mitigations |
| OSS | License, contributor docs, release | Owner authorization |

Roles can be performed sequentially within one assistant session. Real external expert, teacher, asset-rights reviewer, maintainer and pilot participants must be identified and consent; AI-generated approval metadata is not proof. No background work promised.

## Pull request protocol
Issue -> scoped branch/commit -> CI -> evidence -> independent review -> owner merge. Existing stack: PR #1 (R00) -> #2 (R01) -> #3 (R03). Do not retarget or merge automatically. Keep official catalog empty until real approved revisions exist. No public child testing of technical preview.
