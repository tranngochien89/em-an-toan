# R03 acceptance — candidate

| Gate | Trạng thái |
|---|---|
| Monorepo, web, API, engine và schema | Đã soạn code ứng viên |
| 6 mini-game lab hình học | Đã soạn; chưa kiểm thử browser |
| Release metadata/hash/graph, unit tests | Đã soạn; chưa có kết quả CI |
| Node 24 dependency resolution/lockfile | Pending |
| Lint, typecheck, build, static export | Pending |
| API smoke, Playwright desktop/mobile | Pending |
| MariaDB migration local/test | Pending; không đụng production |
| Bảo mật, accessibility, review học liệu | Pending |
| Deploy R03 lên Pages | HOLD; giữ HTML demo |

R03.01: chạy CI, khắc phục lỗi, commit lockfile đã kiểm tra; R03.02: QA MariaDB trên schema chuyên dụng, mở rộng kiểm thử release gate và game; R03.03: hoàn thiện thiết kế, adapter thật, admin CMS/auth nếu chốt phạm vi; R01/R02 song song: nguồn, thẩm định 12 bài, review với người lớn trước pilot trẻ. Chỉ đề xuất thay demo sau nghiệm thu. Không tuyên bố R03 hoàn thành hoặc học liệu đã duyệt khi chưa đủ bằng chứng.

R03.01 reconciliation: baseline CI #46911825668 is PASS for its commit; the stabilization candidate and remaining gates are tracked in [R03.01-QA.md](R03.01-QA.md). This supersedes the earlier pending baseline entries without declaring overall acceptance.

R03.02: R03.01 CI #46913578039 completed PASS; exact lockfile recovered and included. New MariaDB, content-build, runtime and audit acceptance is tracked in [R03.02-QA.md](R03.02-QA.md). Overall HOLD until exact-commit CI and review.

R03.02 observed exact-commit evidence: run #46917519934 PASS (3/3 jobs), unit 19/19, dev E2E 10 pass and 2 intentional skips, static 12/12, MariaDB PASS, audit 0 high/critical and 3 Moderate. R03.03A is a new candidate with separate CI and visual review. No child content release.

## 2026-12-03 candidate evidence

R03.03B-D #47006262152 PASS; R03.04 #47006939168 PASS; R03.05 #47007146427 PASS; R04 concept art #47007413294 PASS. Integrated candidate still HOLD for human content/rights review, v2 adapter mapping, G02–G06 offline, real device/accessibility, pilot, owner release, dependency acceptance. See [R05 matrix](../QA/R05-ACCEPTANCE-PLAN.md) and [R07 checklist](../release/R07-RELEASE-CHECKLIST.md).
