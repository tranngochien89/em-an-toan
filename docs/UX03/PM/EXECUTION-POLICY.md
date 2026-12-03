# EAT-UX03-PM-HOTFIX — Unblock Sequential Execution

Owner explicitly authorized 2026-12-03: allow technically checked work to unblock subsequent work, batch review by phase, retain all content, safeguarding, rights and release gates. This policy supersedes the previous per-task independent-review prerequisite only for technical dependencies. It does not grant visual freeze, human approval or publication.

## States and transitions

| State | Meaning | Can unblock technical dependents? |
|---|---|---|
| WAITING_DEPENDENCY | Required upstream deliverables not accepted | No |
| READY | Eligible to execute, not completed | No |
| IN_PROGRESS | Actual work in progress | No |
| REVIEW | Deliverable submitted; checks incomplete or uncertain | No |
| PROVISIONAL_PASS | Non-external task, actual deliverable and exact successful CI/checks recorded; phase review pending | Yes |
| VERIFIED | Actual final acceptance, phase review evidence, and any required human decision recorded | Yes |
| BLOCKED | Failure, regression, lack of environment or missing evidence | No |
| EXTERNAL_GATE | Technical preparation may be possible, real external decision required | No |

A technical executor may submit PROVISIONAL_PASS without a separate reviewer session after the deliverable meets its task-specific checks. For design work, require actual design references/contracts and inspect them; green CI alone does not establish art quality. Record exact candidate SHA, CI run ID and successful conclusion, evidence path, checked scope/limitations and pending phase review. No provisional approval of an external-gate task. Do not fabricate CI, asset counts, approval, independent reviewers or testing. If CI is pending, failed or unrelated, retain REVIEW/BLOCKED. Recheck affected dependencies after changes; on regression mark the affected task BLOCKED/REVIEW and recompute eligible downstream work. No downstream work can rely on a stale blocked dependency even transitively.

## Sequential execution

1. Read latest branch HEAD, registry v2 and this policy; run `npm run ux03:queue`. Confirm no concurrent executor for the task. Reconcile GitHub issue status from source of truth.
2. Choose the first eligible technical task in registry order. Work on a short-lived branch or the integration candidate with an expected-SHA ref update; never overwrite another executor. Use actual available tools, never pretend agents were launched.
3. Produce the deliverable, run task-specific checks and exact CI, attach evidence. Leave REVIEW if checks are incomplete; promote only after evidence. Recalculate READY tasks. Continue without asking the owner for routine technical confirmation.
4. At phase end consolidate all task outputs into a phase acceptance report (exact SHA, list of verified evidence, defects, regression, limitations and review decision). Mark VERIFIED only after actual phase acceptance. No need to schedule a separate independent agent for each technical task; an actual reviewer decision must not be fabricated. A phase review is distinct from a human gate.
5. For a real external gate, prepare its evidence when eligible but stop at EXTERNAL_GATE until actual required decision/testing. Work on other eligible tasks if any. For final merge/deploy, all required technical phase reviews and required external decisions must be present; obtain explicit owner deployment authorization, exact CI, backup and live hash checks. A preview does not grant child release.

## Protected gates (unchanged)

- HF01.10 (#27): owner approval of exact visual references and design freeze.
- HF06.07 (#82): actual independent qualified expert/source review.
- HF06.08 (#83): actual pedagogy/safeguarding review and consent-based supervised pilot.
- HF07.04 (#87): actual Android/iOS device checks.
- HF07.05 (#88): actual manual accessibility review.
- HF07.08 (#91): actual independent rights audit.
- HF07.10 (#93): actual owner-authorized preview merge/deployment, with prerequisite reviews and exact build evidence.

No draft lesson in public build/PWA. Existing content SDK, canonical engines, release allowlist/denylist/hashes and review requirements remain unchanged. No compulsory identity, ads, competition, dangerous reenactment or locked safety knowledge. A technical preview remains adult-only; v1.0/child release still needs separate qualified reviews, pilot, rights/license and owner authorization.

## Reconciled starting state

HF01.01 and HF06.01 have real delivered evidence and exact CI success, so are PROVISIONAL_PASS; neither has independent final acceptance. HF01.02, HF01.03 and HF01.05 are READY. Others remain dependent. Original historical evidence remains preserved; the old statement requiring separate reviewer before any dependent task starts is superseded by this owner-authorized policy. No source runtime or published site modification.

## Queue utility

`npm run ux03:queue` reads the committed registry and prints eligible technical work, external preparation gates, blocked dependencies and counts. `npm run ux03:queue -- --json` returns machine-readable output. It is read-only and has no network/agent/merge capability. It validates the dependency graph, seven fixed protected tasks, provisional evidence shape and final acceptance records. Evidence metadata must still be checked against actual GitHub runs/artifacts by the executor; the tool cannot authenticate reviewer identity or CI remotely. A schema-1 local runner cannot interpret PROVISIONAL_PASS; do not use that older runner without migration and testing. Scheduled ChatGPT runs should read the current policy from HEAD rather than stale instructions.
