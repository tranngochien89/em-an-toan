# EAT-UX03 autonomous multi-agent handoff

Owner requested all 76 tasks; master issue #17, baseline de63a6c46b6bb71836d5efa7417735aea2c1d65e, exact CI #47030622260 PASS, PR #16 draft. **Dispatch status: role routing only. No separate coding agents have been launched by ChatGPT.** A real Work/Codex coordinator must load this file and delegate supported roles using its available execution environment.

## Operating instructions
**PM-HOTFIX v2 (owner-authorized 2026-12-03): [execution policy](EXECUTION-POLICY.md) is authoritative.**
- Read registry `TASK-REGISTRY.json` plus UX03 design/implementation docs and existing root repository guidance. Preserve all 76 IDs and acceptance evidence. Treat this task registry as a coordination artifact, not proof of completion.
- Read latest v2 registry and run `npm run ux03:queue`. Execute the first eligible READY task in order (initial next: HF01.02), not tasks awaiting dependency or human decision. Reuse real delivered work. PROVISIONAL_PASS of a non-external dependency is sufficient to continue technical work; no independent reviewer needed after every task.
- Create short-lived task branches off accepted integration branch feature/ux03-premium; one accountable executor; consolidate review at phase end. Commit actual deliverables, test evidence and risks; open PRs to integration branch, never push production directly. Coordinator reconciles conflicts and tests exact SHA.
- For each task, update issue status and registry only from evidence: READY, IN_PROGRESS, REVIEW, PROVISIONAL_PASS, VERIFIED, WAITING_DEPENDENCY, BLOCKED or EXTERNAL_GATE. Record task-specific deliverable and exact checks before PROVISIONAL_PASS; keep final review pending until phase acceptance. External gates cannot be provisional or self-approved. Do not close tasks based on plans or screenshots alone.
- No draft lesson data in public routes/build/PWA. Use neutral examples. No mandatory login, child PII, ads, coins, competition, time pressure, dangerous reenactments, skill locks, external TTS, invented reviewers/rights. Shared content SDK, scenario/game engines, local progress and fail-closed publication stay authoritative.
- Respect Windows local PowerShell and existing Node24/Next/Phaser stack, static GitHub Pages base path. Do not introduce database or external runtime dependencies unnecessarily.
- Maintain exact SHA, artifact checksums, baseline vs candidate screenshots, unit/E2E test logs, actual asset counts, rights/source information, and report blockers. No v1.0 or child release. Preview merge/deploy requires actual owner gate, exact CI and live hash smoke.

## Role matrix
- PM: Project director, dependency coordination, owner gates
- ART: Creative director / illustrator; original visual assets
- UX: Game UI/UX, responsive and semantic accessibility
- ASSET: Asset engineering, atlas, registry, provenance
- ARCH: Solution architect, shared state and lifecycle
- PHASER: Phaser scene and animation engineering
- GAME: Gameplay adapters and canonical logic integration
- CONTENT: Authoring, data validation and isolated review
- EDU: Education/safeguarding/rights coordination; actual independent humans required
- PRIVACY: Local data minimization, security and reset
- QA: Independent technical/visual QA and evidence
- RELEASE: Exact artifact and controlled release engineering

## Deliverable per task
Issue number; task ID; role; input/base SHA; changed files; output SHA and PR; tests/visual evidence; acceptance checklist; unresolved dependencies and real review status. Never fabricate agent sessions or reviewer decisions.

## Phase order
HF01 visual design, phase review and actual owner freeze → HF02 production assets → HF03 engine → HF04 games → HF05 journey → HF06 approved-content review (draft review can run independently) → HF07 QA/release. Actual DAG in registry overrides simplified phase sequence. HF02 existing preview remains live until approval.

## Local Windows lane — 2026-12-03
Owner has cloned `C:\project\ai\my\em-an-toan` and requested a Codex task spec for exact HF01.02 ZIP synchronization and HF01.03. [Executable local task spec](../tasks/EAT-UX03-HF01.02-SYNC-HF01.03-WINDOWS.md). Treat #19 and #20 as a coordinated local handoff: check issue/PR for actual claim and avoid duplicate implementation while the Windows lane is active. The handoff does not establish an agent session, alter task acceptance or waive any gate. Other eligible disjoint work may continue. Integration coordinator uses expected SHA, current registry and exact CI to reconcile the local PR, not a stale copy.

## Local Windows lane — remaining HF01

HF01.02/03 exact candidate 5e5966554a632a4567d20b33b68018f68e8758cb integrated; 48/48 source archive matches and CI #47098338248 SUCCESS. Both technical PROVISIONAL_PASS. [New local task spec](../tasks/EAT-UX03-HF01.04-06-07-08-09-10-WINDOWS.md). Owner requested remaining HF01 batch; coordinate #21/#23–#27 with actual Windows executor claim to avoid duplicated work. No need repeat ZIP import. HF01.10 preparation only; actual owner decision remains required. No agent execution claimed or release gate waived.

## PR #95 corrective lane — 2026-12-03

[Coordinator review](evidence/EAT-UX03-HF01-COORDINATOR-REVIEW.md) and [same-PR Windows corrective spec](../tasks/EAT-UX03-HF01-FINAL-CORRECTIONS-WINDOWS.md). Keep PR #95 draft pending actual remediation; avoid duplicate local executor. Candidate HF01.09 REVIEW, HF01.10 pending; authoritative integration branch unchanged. No freeze/release approval.
