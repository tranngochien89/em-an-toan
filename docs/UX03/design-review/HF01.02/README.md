# EAT-UX03-HF01.02 — 15 artboard landscape

Bản duyệt thiết kế dành cho người lớn, 03/12/2026.

- `screens/`: 15 ảnh PNG riêng biệt, 1440 × 810 (16:9), không phải ảnh cắt từ bảng tổng hợp.
- `index.html`: danh mục duyệt, mở từng ảnh ở kích thước gốc.
- `01-welcome.html` đến `15-adult.html` và `design.css`: artboard nguồn, các điều khiển chỉ minh họa.
- `assets/`: 9 WebP dùng cho mẫu duyệt, kế thừa từ HF02/UX03; quyền sử dụng chờ kiểm tra.
- `MANIFEST.json`: SHA-256 của từng PNG và WebP.
- `render-check.json`: kết quả xuất ảnh và kiểm tra hình học nút trên Chromium.

Mở `index.html` sau khi giải nén. Có thể xem PNG trực tiếp. Không có tài khoản, không cần database. Font hệ thống được dùng tại lúc xuất ảnh; không đóng gói font.

## Chất lượng và giới hạn

Tất cả 15 ảnh được xuất độc lập và kiểm tra trực quan qua ba bảng tổng hợp; sửa chồng nhân vật S01 và thêm nút bỏ qua S09 rồi xuất lại. Chromium: 15/15 artboard đúng kích thước, hình ảnh tải đủ, không phát hiện nút nhỏ hơn 44×44 CSS px hoặc nằm ngoài viewport; không ghi nhận page error. Đây không phải kiểm tra accessibility đầy đủ hoặc kiểm thử gameplay.

Các bảng ghép do công cụ sinh ảnh tạo ra không đáp ứng yêu cầu riêng biệt và có nội dung không đúng hợp đồng nên đã loại khỏi bộ duyệt. Phương án thay thế là artboard HTML/CSS mới dùng tài sản đã có, không tuyên bố 15 tranh mới hoàn toàn. Chưa có các sprite biểu cảm, tư thế và vật thể vẽ tay cuối cùng; S06/S10–S13 có các hình vector thay thế. S11 chỉ minh họa ghép cặp G03 và sáu lựa chọn, chưa phải sáu mockup trò chơi độc lập.

Không có bài học an toàn chính thức hoặc hướng dẫn ứng phó sự cố chưa thẩm định; số liệu nhật ký, vật phẩm, puzzle là minh họa. Không có tiền, thời gian đếm ngược, xếp hạng hoặc khóa kiến thức. Chưa có nghiệm thu mỹ thuật cuối, portrait, quyền sử dụng, người dùng trẻ em hay triển khai production.
