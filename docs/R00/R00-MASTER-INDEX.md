# R00 — Product Discovery & Open Source Project Blueprint

Phiên bản 0.1 | 02/12/2026 | **Ứng viên để duyệt**

## Phạm vi

Đã thống nhất: tên tạm Em An Toàn; cấp 1–2 trước; bốn chủ đề; 60 tình huống mục tiêu; game-based learning, đồ họa bắt mắt; phát triển cộng đồng mã nguồn mở. Không quảng cáo, không bắt buộc tài khoản, hỗ trợ offline là định hướng MVP.

| Tài liệu | Nội dung | Trạng thái |
|---|---|---|
| [R00.01](R00.01-PRODUCT-VISION.md) | Tầm nhìn, đối tượng, phạm vi | Draft |
| [R00.02](R00.02-CURRICULUM.md) | Khung năng lực, 60 chủ đề tình huống | Draft |
| [R00.03](R00.03-LEARNING-UX.md) | Game design, UI/UX, mỹ thuật | Draft |
| [R00.04](R00.04-ARCHITECTURE.md) | Kiến trúc, offline, QA | Draft |
| [R00.05](R00.05-GOVERNANCE.md) | Quản trị, kiểm duyệt, giấy phép | Draft |
| [R00.06](R00.06-ROADMAP.md) | Milestones, backlog, nghiệm thu | Draft |
| [Content Standard](../standards/CONTENT-STANDARD.md) | Định dạng, thẩm định, tiêu chí phát hành | Draft |
| [Safety & Privacy](../standards/SAFETY-PRIVACY.md) | Bảo vệ trẻ, xử lý sự cố | Draft |
| [Art Direction](../standards/ART-DIRECTION.md) | Visual, audio, asset pipeline | Draft |
| [References](REFERENCES.md) | Nguồn tham khảo và giới hạn | Draft |

## Quyết định cần chủ dự án duyệt

- D01: Next.js + PWA, TypeScript, nội dung JSON; không backend/database trong MVP.
- D02: 2D, ưu tiên HTML/CSS/SVG; thử Phaser chỉ nếu game cần thiết; không bắt buộc 2.5D.
- D03: 15 tình huống/chủ đề, 8 thiên về tiểu học, 7 thiên về THCS; cấp 1 có biến thể lớp 1–2 và lớp 3–5.
- D04: MIT + CC BY 4.0 sau xác nhận quyền; đề xuất có bộ quy tắc đóng góp riêng cho học liệu.
- D05: mục tiêu kiểm thử, hiệu năng, ngân sách và lịch chỉ là đề xuất, điều chỉnh sau prototype và nhân lực.

## Cổng R00 → R01

- [ ] Chủ dự án duyệt D01–D05 và phạm vi.
- [ ] Chỉ định người phụ trách nội dung và tìm chuyên gia phù hợp từng chủ đề.
- [ ] Thống nhất quy trình thẩm định, quyền tài sản và bảo vệ trẻ.
- [ ] Tạo GitHub repo, branch tài liệu, review và hợp nhất có kiểm soát.

Không cần đợi 60 tình huống được viết mới thử engine; prototype nội bộ dùng dữ liệu giả lập hoặc bản nháp được cách ly. Không công bố cho trẻ trước kiểm duyệt nội dung.
