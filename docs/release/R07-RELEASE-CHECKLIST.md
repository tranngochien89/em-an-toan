# R07 — Open source v1.0 release preparation

Status **HOLD**. Technical source and draft materials exist, but official published catalog contains zero reviewed lessons. No tag v1.0, no deployment replacement, no automatic merge. The existing GitHub Pages prototype remains at https://tranngochien89.github.io/em-an-toan/ (not the new candidate).

## Gates in order
1. Confirm copyright ownership of original code/content/art, licenses and contributor terms. Proposed MIT code and CC BY 4.0 original cleared content; no license for third-party materials unless rights independently established.
2. Complete all 60 approved revision records, including exact expert, pedagogy and rights review, asset attribution, official supported adapter payloads; validate source currency. Draft authoring and art must stay out of export.
3. Complete R05 manual safety, privacy, accessibility/device/performance QA and dependency triage; R06 supervised pilot and corrective review.
4. Resolve stacked drafts PR #1 → #2 → #3; PR #12 content review (exact blobs currently integrated into PR #3 for testing), PR #13 separate TypeORM experiment. Reconcile duplicates/updates, review diffs, retarget correctly and re-run CI on actual integration head. Do not merge automatically.
5. Obtain maintainer/owner release evidence, actual root LICENSE, content/LICENSE, attribution inventory, private reporting channel, branch protection and real reviewer assignments. `npm run release:check` is fail-closed structural preflight, not proof of authentic review. Review all evidence manually.
6. On approved main candidate run `npm ci`, `npm run check`, `npm run release:check`, full CI. Record exact SHA and artifacts. Review static export and approved manifest; verify offline expiry/withdrawal behavior.
7. Choose deployment source. Current Pages uses existing branch; changing to GitHub Actions or a new branch is owner-controlled. Save the current gh-pages SHA and backup artifact, prepare rollback. Only publish verified static export after explicit approval; optional NestJS/MariaDB backend hosted separately if needed, not on Pages.
8. Verify live URL, content hash, no draft paths, no third-party tracking, hosting log policy; tag `v1.0.0` only after successful owner release. Publish changelog and community contribution guide. If unsafe content or privacy breach: stop/withdraw, rebuild denylist pack, communicate offline limitation.

## Release mechanics
Static build: `EAT_BASE_PATH=/em-an-toan` (PowerShell: `$env:EAT_BASE_PATH='/em-an-toan'`), `npm run build`, `npm run verify:export`. Output apps/web/out; preserve .nojekyll, _next, offline assets. Deploy through approved Pages source only. The CI artifact is a review candidate, not deployment. No production DB needed for static web. Keep original gh-pages until owner changes source.

## Rollback / withdrawal
Keep last accepted immutable source SHA, content manifest and deployment artifact; do not overwrite/release unreviewed drafts. Revert to verified prior deployment only if content remains safe; otherwise remove affected lessons/disable distribution. Offline devices may retain packs until reconnect/expiry. Record incident and revision/hash; no sensitive reports in public issues.
