# EAT-UX03 autonomous multi-agent handoff

Owner requested all 76 tasks; master issue #17, baseline de63a6c46b6bb71836d5efa7417735aea2c1d65e, exact CI #47030622260 PASS, PR #16 draft. **Dispatch status: role routing only. No separate coding agents have been launched by ChatGPT.** A real Work/Codex coordinator must load this file and delegate supported roles using its available execution environment.

## Operating instructions
- Read registry `TASK-REGISTRY.json` plus UX03 design/implementation docs and existing root repository guidance. Preserve all 76 IDs and acceptance evidence. Treat this task registry as a coordination artifact, not proof of completion.
- Start READY tasks first (HF01.01 baseline visual audit, HF06.01 isolated authoring reader). Reuse existing implementations when verified, do not recreate functionality needlessly. Resolve dependencies before dispatch, parallelize only disjoint file/asset changes.
- Create short-lived task branches off accepted integration branch feature/ux03-premium; one accountable executor and a separate reviewer. Commit actual deliverables, test evidence and risks; open PRs to integration branch, never push production directly. Coordinator reconciles conflicts and tests exact SHA.
- For each task, update issue status and registry only from evidence: READY, IN_PROGRESS, REVIEW, VERIFIED, WAITING_DEPENDENCY, BLOCKED or EXTERNAL_GATE. Mark VERIFIED only after acceptance; human gates cannot be self-approved by agents. Do not close tasks based on plans or screenshots alone.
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
HF01 visual design and freeze → HF02 production assets → HF03 engine → HF04 games → HF05 journey → HF06 approved-content review (draft review can run independently) → HF07 QA/release. Actual DAG in registry overrides simplified phase sequence. HF02 existing preview remains live until approval.
