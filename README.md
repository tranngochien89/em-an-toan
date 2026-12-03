# Em An Toàn — OpenLifeSkills Vietnam

**Chơi để học, học để tự bảo vệ mình.**

Em An Toàn là dự án mã nguồn mở hướng tới trẻ em Việt Nam, giúp học kỹ năng sống và nhận diện nguy hiểm qua thế giới phiêu lưu 2D, câu chuyện tương tác, trò chơi ngắn và phản hồi tích cực. Trẻ có thể khám phá tình huống quen thuộc ở nhà, trường học, đường phố và vùng sông nước, theo nhịp độ riêng.

Dự án hướng đến miễn phí, không quảng cáo, không bắt buộc tài khoản, không thu thập dữ liệu cá nhân của trẻ. Giáo viên, phụ huynh, chuyên gia và lập trình viên có thể cùng xây dựng kho học liệu mở. Các tình huống an toàn chỉ được phát hành sau khi thẩm định; game không thay thế hướng dẫn thực hành ngoài đời.

## Trạng thái

**Bản duyệt kỹ thuật, chưa phát hành v1.0.** Next.js/TypeScript, 6 cơ chế game trung tính, NestJS/MariaDB tùy chọn, 60 storyboard, 60 câu hỏi nháp, 60 minh họa SVG concept và trình đọc offline G01. Catalog chính thức rỗng vì chưa có bài được chuyên gia duyệt. Không sử dụng bản này làm tài liệu huấn luyện trẻ. [Demo HTML hiện tại](https://tranngochien89.github.io/em-an-toan/) là prototype cũ, chưa thay bằng source mới.

## MVP dự kiến

- Cấp 1 (lớp 1–5) và cấp 2 (lớp 6–9), với mức đọc và suy luận khác nhau.
- Bốn khu vực: Sông nước an toàn, Biệt đội thoát hiểm, Lá chắn bản thân, Thành phố an toàn.
- 60 tình huống dự kiến, sáu mẫu mini-game tái sử dụng, tiếng Việt, hỗ trợ học ngoại tuyến sau khi tải học liệu.
- Không chat công khai, không mua vật phẩm, không xếp hạng cạnh tranh hoặc phạt khi bỏ học.

## Bắt đầu

- [Mục lục R00](docs/R00/R00-MASTER-INDEX.md)
- [Tiêu chuẩn học liệu](docs/standards/CONTENT-STANDARD.md)
- [Backlog 60 tình huống](content/SCENARIO-BACKLOG.csv)
- [Backlog phát triển](docs/R00/PRODUCT-BACKLOG.csv)
- [Đóng góp](CONTRIBUTING.md) · [An toàn và bảo mật](SECURITY.md) · [Quy tắc ứng xử](CODE_OF_CONDUCT.md)

Giấy phép đề xuất: MIT cho mã nguồn, CC BY 4.0 cho học liệu nguyên gốc có quyền cấp phép. Chờ maintainer xác nhận chủ thể quyền và giấy phép trước khi công bố repository. Không mặc định cấp phép lại tài sản bên thứ ba.


## R03 — Nền tảng mã nguồn (ứng viên)

- [Kiến trúc và hướng dẫn chạy local](docs/R03/README.md)
- [Cổng nghiệm thu](docs/R03/ACCEPTANCE.md)
- Demo HTML trên gh-pages được giữ nguyên; chưa triển khai R03.

## Chạy và đóng góp (Node 24)

`npm ci`, `npm run dev` (web, không cần DB). `npm run check` để kiểm tra code và export. `npm run authoring:validate`, `npm run authoring:preview -- WATER-001` cho người lớn review cục bộ; không publish bản nháp. [Master roadmap](docs/PM/MASTER-ROADMAP.md) · [QA](docs/QA/R05-ACCEPTANCE-PLAN.md) · [Pilot](docs/pilot/R06-PILOT-PROTOCOL.md) · [Release gates](docs/release/R07-RELEASE-CHECKLIST.md). `npm run release:check` hiện phải HOLD vì chưa đủ nội dung và phê duyệt. Không tự merge/deploy.
