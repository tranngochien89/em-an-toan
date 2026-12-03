# Security & content safety (dự thảo)

Dự án chưa có bản phát hành. Khi repo được thiết lập, maintainer cần bật private vulnerability reporting nếu hỗ trợ và công bố kênh riêng cho lỗi nội dung nguy hiểm. Không đăng dữ liệu trẻ, bí mật hoặc chi tiết khai thác vào issue công khai. P0: lời khuyên có thể gây hại, lộ dữ liệu hoặc release gate bị bypass; chặn/gỡ phát hành và rà soát. P1: lỗi nghiêm trọng khác, chặn release. Không cam kết thời gian phản hồi khi chưa có đội trực. Không hướng người đang gặp sự cố khẩn cấp dùng repository thay dịch vụ hỗ trợ trực tiếp.

## Candidate controls and reporting

See [offline/privacy threat model](docs/R03/R03.05-OFFLINE-SECURITY.md) and [R05 QA](docs/QA/R05-ACCEPTANCE-PLAN.md). Private reporting channel still requires maintainer setup; do not publish vulnerabilities or identifiable child information. For urgent content harm, withdraw release and affected pack, revoke approved revision and communicate offline expiry/reconnect limit. No public release until actual reporting and safeguarding contacts verified.
