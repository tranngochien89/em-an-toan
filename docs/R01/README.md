# R01.01 — Vietnam-first educational source discovery

Ngày tra cứu: 2026-12-02. Trạng thái: draft / research baseline, chưa có học liệu được duyệt. Phạm vi này là sổ nguồn, biểu mẫu và 12 đề cương bài mẫu, không phải 12 bài hoàn chỉnh.

## Hồ sơ

- [SOURCE-REGISTER.json](SOURCE-REGISTER.json): 14 bản ghi nguồn (12 nguồn theo 4 chủ đề + 2 nguồn sư phạm chung).
- [SOURCE-TEMPLATE.md](SOURCE-TEMPLATE.md): biểu mẫu nghiên cứu và ghi căn cứ cho bài học.
- [PILOT-LESSON-BRIEFS.md](PILOT-LESSON-BRIEFS.md): 12 đề cương liên kết ID trong backlog R00, 3/chủ đề, 4 đề cương cho mỗi nhóm lớp 1–2, 3–5, 6–9.
- [QA-NOTES.md](QA-NOTES.md): giới hạn và điều kiện chuyển sang R01.02.

## Ưu tiên nguồn

| Chủ đề | Nguồn ưu tiên | Việc còn thiếu |
|---|---|---|
| Đuối nước | Quyết định 1717/QĐ-TTg, thông tin về 2993/QĐ-BGDĐT, tài liệu 4704/QĐ-BGDĐT | Lấy bản gốc, xác minh hướng dẫn mới và phân biệt trẻ với người cứu hộ. |
| Cháy nổ | Thông tư 06/2022/TT-BGDĐT, Học viện PCCC, Bộ Công an | Kiểm tra hiệu lực; duyệt theo công trình, khói và lối thoát. |
| Bảo vệ bản thân | Cục Bà mẹ và Trẻ em, Tổng đài 111, tài liệu trong nước | Lấy nội dung tài liệu nhúng; chuyên gia bảo vệ trẻ rà soát. |
| Giao thông | Luật 36/2024/QH15, Nghị định 151/2024/NĐ-CP, Honda Việt Nam | Kiểm tra sửa đổi, toàn văn và tài liệu theo lớp, quyền sử dụng. |

## Quy tắc chọn nguồn

1. Nguồn Việt Nam ưu tiên: văn bản/cơ quan ban hành, hướng dẫn chuyên môn cho đúng nhóm tuổi; tiếp đó là tài liệu giáo dục có uy tín. Tin về hoạt động và trang danh mục chỉ xác nhận sự tồn tại hoặc chủ đề, không tự chứng minh đáp án. Nguồn quốc tế bổ trợ sau, cần bản địa hóa.
2. Tách publisher, provenance, accessStatus, locator, rightsStatus và reviewStatus. Truy cập được không đồng nghĩa đã đọc toàn văn, còn hiệu lực hay được cấp phép sao chép.
3. Tách kiến thức (paraphrase nguyên tắc đã được xác minh) khỏi tài sản biểu đạt (ảnh, câu hỏi, video, nhân vật). Không nhập tệp bên thứ ba vào repo public khi chưa có quyền. Mọi bản ghi hiện reference_only_until_cleared; licenseEvidence=null không được hiểu là license mở. Không gắn CC BY cho tài sản bên thứ ba.
4. Khi biên soạn: tách một kỹ năng, ghi locator và điều kiện, soạn tình huống nguyên gốc Việt Nam, tạo lựa chọn và phản hồi, xin review chuyên môn và sư phạm độc lập, kiểm quyền asset, test, chỉ publish đúng revision được duyệt. AI chỉ viết nháp.
5. Rà soát lại URL, bản gốc, ngày hiệu lực và văn bản sửa đổi trước biên soạn/phát hành. Không chuyển metadata_only hay landing_only trực tiếp thành đáp án. Nguồn mâu thuẫn phải đánh dấu blocked và chuyển chuyên gia.

## Thứ tự triển khai

R01.02: thu bản gốc và hoàn chỉnh source locator; R01.03: ma trận năng lực; R01.04: chuẩn câu hỏi; R01.05: pipeline biên soạn; R01.06: 12 bài mẫu (4 bài đầu để thử engine, 8 bài mở rộng). Đề xuất này mở rộng mốc 4 bài mẫu trong R00; cần chủ dự án duyệt khi cập nhật roadmap chính thức. Không thay đổi mục tiêu 60 tình huống. R00 vẫn đang ở draft PR #1.
