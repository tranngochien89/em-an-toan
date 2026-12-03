# HF06.01 — Isolated local review reader

Status: REVIEW. Existing 60 draft scenarios are reused without editing any question, answer, source reference or approval. Baseline `5be1151f32f298ef890b5c9d68d9de7d7c143e39` has a passing CI run 47034587715 and existing batch generation/validation. The new candidate adds a local Vietnamese index grouped by topic, exact revision links and return links. Every detail and index is regenerated and compared byte-for-byte; HTML SHA-256 and index SHA-256 are included in schema 2 review requests. Runtime and transcript are also compared to canonical generator output. No review grants, new dependencies, public routes, or learner tracking.

## Windows local
From a clean checkout with Node 24, run `npm run authoring:review:batch`, then `npm run authoring:review:check`. Open `.eat-review/batch/review-index.html` in a local browser. Generation intentionally refuses to overwrite an existing batch; archive that folder securely before generating a new one. Do not upload this folder or copy it to public, Pages, PWA, or a child device. No server is necessary. All 60 entries remain adult-only candidates. The generated 182-file batch includes 60 HTML pages, 60 runtime drafts, 60 narration draft JSON, one index and one manifest.

## Verification
Three new unit tests cover exact 60 links, grouping, local navigation, escaped titles, invalid paths, duplicate IDs, published status and incomplete bundles. Export verifier rejects nested review packet filenames in public build as well as existing draft folders and catalog checks. Existing CI generates/verifies the batch before build and validates the export. Exact candidate CI has now passed; separate reviewer acceptance remains pending. This document is not independent review or evidence of child/educational approval.

## Exact candidate CI evidence — 2026-12-03

- Candidate code SHA: `1a3501e4109bb6b558ee39236591d9511a2da55f`.
- [CI #47038618906](https://github.com/tranngochien89/em-an-toan/actions/runs/47038618906): completed SUCCESS; verify, mariadb, dependency-audit all succeeded. The run head SHA was checked against the candidate.
- [Verify job #144021042458](https://github.com/tranngochien89/em-an-toan/actions/runs/47038618906/job/144021042458): lint, unit tests, typecheck, batch generation/verification, static build and export verification, API checks, browser regression all successful.
- Exact log evidence: three index-specific tests passed (all 60 links/four groups, fail-closed invalid states, title escaping); batch verifier reported 182 files, exact regenerated content and hashes, no approval. Static export reported 11 linked assets and matching catalogs; offline pack/draft isolation passed (initial linked gzip 214624 bytes, offline shell 27970 bytes, pack 44 bytes).
- Browser regression: 35 passed (development), 41 passed (static export). These are suite totals, not a claim of 76 dedicated review-reader tests or physical device testing.
- [Public static candidate artifact #15687601685](https://github.com/tranngochien89/em-an-toan/actions/runs/47038618906/artifacts/15687601685): 1266274 bytes; GitHub-reported digest `sha256:2a89785498b79384b5cb5ba9156c6052aa42c5fb272e370573f523068891de9a`. Artifact metadata was read, not independently downloaded or rehashed. Review packet remained local to CI; no review packet artifact was published.
- Release preflight remains HOLD. No main merge, Pages deploy, educational approval, child trial or independent agent review performed.

## Remaining reviewer gate

HF06.01 stays REVIEW, not VERIFIED. A separate authorized reviewer must inspect the exact candidate and reproduce the isolated reader checks (including opening the local index, following the 60 revision-specific links, and verifying the public export boundary). Record the reviewer, SHA, results and discrepancies in issue #76. No task dependent on HF06.01 may be promoted solely from this CI success. The visual audit HF01.01 is also awaiting separate acceptance; there is no additional READY task in the registry at this point. This documentation-only update records existing evidence rather than changing app code or asserting independent review.

## PM-HOTFIX — owner authorization 2026-12-03

Status now **PROVISIONAL_PASS**, not VERIFIED. The owner approved technical dependency continuation and phase-batched review. The evidence above is retained unchanged. Any earlier statement that a separate reviewer must accept before a dependent technical task can begin is superseded by [execution policy](../EXECUTION-POLICY.md). No final acceptance, human gate, educational approval, rights clearance or publication is implied. Phase review remains pending.
