# R03 — Professional Source Code Foundation

Ứng viên phát triển, chưa phải bản phát hành. R00/R01 và gh-pages prototype được giữ nguyên. Kiến trúc monorepo npm workspaces, Node 24, TypeScript. Next.js static export cho web; NestJS/MariaDB tách riêng, mặc định không cần DB. Không gửi dữ liệu trẻ lên backend.

## Cấu trúc

- apps/web: giao diện, 4 vùng, 3 nhóm lớp, local progress, manifest, cache asset opt-in, Phaser lab và 6 cơ chế game mẫu.
- apps/api: API đọc catalog/health, MariaDB tùy chọn, migration registry dành riêng môi trường dev/test.
- packages/content-sdk: schema v1, kiểm tra graph và release metadata.
- packages/scenario-engine: state machine thuần, phản hồi/thử lại.
- packages/game-engine: lựa chọn, ghép, sắp xếp và cơ chế dùng lại.
- content/release: allowlist, denylist, verified sources; ban đầu rỗng. R00 draft schema được giữ làm tham chiếu, không đưa vào pack.
- tests, scripts, infra: unit/e2e, export check, PowerShell, compose local.

## Chạy local Windows

Cài Node 24 và npm >=10. Từ root: npm install (khi có lockfile dùng npm ci); npm run dev; mở http://localhost:3000. Hoặc chạy .\\scripts\\dev.ps1. API riêng: npm run dev:api, GET http://127.0.0.1:3001/api/v1/health. DB mặc định tắt. Khi cần DB local, đặt biến môi trường mật khẩu và chạy docker compose -f infra/compose.dev.yml up -d, cấu hình DB_HOST/DB_PORT/DB_NAME/DB_USER/DB_PASSWORD và EAT_DB_ENABLED=true; chỉ migration trên schema chuyên dụng eat_dev/eat_test_* hoặc eat_ci. Không chạy production migration ở phase này.

## Kiểm thử và deploy

npm run check; npx playwright install chromium; npm run test:e2e. CI build static export với EAT_BASE_PATH=/em-an-toan, tạo artifact để duyệt; không tự deploy. Lần đầu cài dependency cần tạo và rà package-lock.json rồi commit; chuyển CI sang npm ci bắt buộc. Không có bằng chứng build PASS cho đến khi CI chạy thành công.

## An toàn

Catalog chính thức rỗng vì chưa có reviewer thật. Dữ liệu hình học là lab kỹ thuật, không tính tiến độ học liệu. Không phát hành nội dung R02 chưa duyệt. Cổng release kiểm tra metadata, hash, revision và 3 vai trò review; không xác minh danh tính bằng mật mã. Cần review người thật và branch protection trước phát hành. Service worker chỉ cache CSS/font/image tĩnh; không phải PWA offline đầy đủ. Không có auth/admin CMS, không có chức năng ghi API. Phaser mới ở lab; game mẫu HTML không phải sáu adapter hoàn chỉnh. Giấy phép vẫn chờ chủ dự án xác nhận.

## R03.01 stabilization

See [technical QA evidence](R03.01-QA.md). The static export is prepared with .nojekyll and tested on the /em-an-toan base path separately from dev. On Windows run `$env:EAT_BASE_PATH='/em-an-toan'; npm run build; npm run verify:export; $env:EAT_TEST_EXPORT='1'; npm run test:e2e:export` after installation and Chromium setup. Clear both environment variables afterwards. The lockfile is still required before acceptance; do not replace gh-pages automatically.

## R03.02 database and runtime QA

See [R03.02 QA](R03.02-QA.md). Use npm ci with the recovered exact lockfile. MariaDB tests run in an ephemeral CI service with a separate reader. Never run destructive test:db against eat_dev or production. Official catalog remains empty.

## R03.03A visual candidate

See [visual foundation](R03.03A-ART-UX.md), [master roadmap](../PM/MASTER-ROADMAP.md) and task registry. Mascot and four world scenes are original SVG UI artwork, no external assets. CI uploads static-export screenshots for review; release remains HOLD.

## R03.03B–D game rehearsal

See [candidate notes](R03.03BCD-CANDIDATE.md). New neutral adventure preview is separate from published content; original geometry labs remain for regression. All real learning content remains gated.

## R03.04 authoring

[Local draft-only toolkit](R03.04-AUTHORING.md) supports validation, HTML review preview, hash-based review requests and revision copies. No draft-to-published action. Run `npm run authoring:validate`.

## R03.05 offline

Static export includes isolated approved-only G01 offline reader: `.../offline/index.html`. See [offline/security candidate](R03.05-OFFLINE-SECURITY.md). Current official catalog empty. No automatic download, no child cloud data.

## R03.03 HF01 — Illustrated mission studio

See [experience and art direction](R03.03-EXPERIENCE-HF01.md). Neutral technical preview, grade-specific layouts, illustrated game surfaces, actual fictional route graph. Not a child release.

## Rich content runtime v2

[Schema and online/offline reader](R03.04-RICH-RUNTIME-V2.md). G01 v1 retained; G02–G06 v2 typed payloads use the same review/hash boundary. No official lessons or automatic draft conversion.
