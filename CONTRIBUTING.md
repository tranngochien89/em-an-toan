# Đóng góp cho Em An Toàn

Người lớn có thể đóng góp code, minh họa, kiểm thử, bản địa hóa hoặc học liệu. Đọc [chuẩn học liệu](docs/standards/CONTENT-STANDARD.md), [an toàn](docs/standards/SAFETY-PRIVACY.md) và [quản trị](docs/R00/R00.05-GOVERNANCE.md).

1. Mở issue với mục tiêu và phạm vi, không chứa dữ liệu cá nhân trẻ.
2. Fork/branch; với học liệu dùng thư mục `content/drafts/`, ID mới hoặc revision mới, kèm nguồn, quyền asset và mục tiêu giáo dục.
3. PR nêu thay đổi, bằng chứng test, nguồn, rủi ro và các review cần có.
4. Chờ CI và review; tác giả không tự duyệt. Nội dung chưa duyệt không được publish.

Chỉ đóng góp tài sản có quyền hợp pháp. Điều khoản giấy phép sẽ được maintainer chốt trước tiếp nhận đóng góp chính thức; hiện đây là blueprint chưa phát hành. Không dùng GitHub để trao đổi riêng với trẻ hoặc đăng ảnh trẻ. Lỗi bảo mật/an toàn nghiêm trọng báo riêng qua kênh maintainer sẽ công bố, không đăng chi tiết nhạy cảm.

## Candidate authoring workflow

Use `content/authoring/scenarios.json` (draft-only v2) and `npm run authoring:validate`; local review preview and revision tools in [R03.04](docs/R03/R03.04-AUTHORING.md). Art concepts in `content/authoring/art-drafts` and manifest, no external asset permission implied. Do not create publish/approval metadata yourself. Submit original contributions only after owner confirms license and contributor policy; real independent reviewer required. Technical-only PRs may use synthetic fixtures. [Community starter kit](docs/release/COMMUNITY-STARTER-KIT.md).
