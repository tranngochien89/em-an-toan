# HF01.05 — Nhận diện Em An Toàn (ứng viên, chưa đóng băng)

![Biểu trưng và tên](lockup.svg)

Ý tưởng nguyên bản được dựng bằng đường vector trong lượt thực hiện này: sách mở, hai đường cong gợi dòng sông và mầm cây, lấy cảm hứng từ không gian miền Tây và hành trình học hỏi. Không dùng huy hiệu chứng nhận, khiên cấp độ, tài sản của SujiDo hoặc thương hiệu bên thứ ba. Đây là ứng viên thiết kế, không phải tuyên bố đăng ký nhãn hiệu hay giấy phép đã được thẩm tra.

## Tài sản nguồn

- `mark.svg`: hình vector 128×128, dùng cho biểu tượng game, favicon ứng viên, HUD hoặc avatar sản phẩm; không phải ảnh raster phóng lớn.
- `lockup.svg`: tổ hợp ngang 460×128, chữ tiếng Việt có thể chọn/chỉnh sửa, ưu tiên Andika rồi Arial/sans-serif. Chữ phụ là tùy chọn. Font phụ thuộc môi trường, không nhúng hay phân phối font; chưa xác minh quyền font để đóng gói. Trong ứng dụng ưu tiên logo SVG mark + chữ DOM.
- Chỉ lưu trong docs/design-review; không thay logo HF02, không tự đưa vào build/PWA, không quyết định thay owner tại #27.

## Quy tắc bố cục

- Khoảng trống tối thiểu quanh logo: 1/8 cạnh biểu tượng (16 đơn vị SVG, tỷ lệ thuận theo kích thước hiển thị). Không đặt lên phần tranh nhiều chi tiết.
- Dùng mark từ 32 CSS px; 24 px chỉ cho icon trang trí nhỏ, không mang nghĩa duy nhất. Nút tương tác vẫn tối thiểu 44×44 CSS px, có tên truy cập và focus rõ ràng.
- Tổ hợp ngang tối thiểu 320 CSS px để giữ chữ phụ dễ đọc; ở chỗ nhỏ hơn dùng mark + chữ DOM “Em An Toàn” hoặc chỉ mark với tên truy cập. Không kéo giãn, nghiêng, xoay, đổ bóng mạnh, đổi màu tùy ý.
- Lockup dùng trên nền giấy sáng đặc. Trên nền tối/tranh, đặt cả lockup trên panel giấy sáng với khoảng trống; mark có nền xanh nội tại. Không ghép chữ xanh trực tiếp lên nền tối.
- Logo trang trí cạnh tên DOM: alt rỗng. Logo độc lập: alt “Em An Toàn”. Nếu là nút về trang chủ thì tên truy cập “Về trang chủ Em An Toàn”. Không coi logo là chứng nhận khả năng an toàn.

## Bảng màu

| Token | Hex | Vai trò |
|---|---|---|
| forest | #173F34 | Nền HUD, chữ trên nền giấy |
| paper | #FFF3D8 | Nền giấy, chữ trên forest |
| river | #32745B | Nét sách, nền nút với chữ paper |
| muted | #365B46 | Chữ phụ trên paper |
| sunshine | #E8BD64 | Mầm cây, điểm nhấn/focus trên forest |
| leaf | #A9C88C | Mầm cây phụ trên forest |

Tỷ lệ tương phản WCAG tính từ sRGB (không phải audit toàn bộ giao diện): forest/paper 10.61:1; muted/paper 6.95:1; river/paper 5.04:1; sunshine/forest 6.62:1; leaf/forest 6.30:1. Không dùng sunshine/leaf làm chữ nhỏ trên paper; màu không phải tín hiệu duy nhất. Các màu này mở rộng có kiểm soát bảng màu artboard, không thay token runtime ở task này.

## Nguồn gốc và giới hạn

Vector tự dựng, không dùng ảnh/trích logo bên ngoài. Tên dự án được giữ nguyên; chữ phụ “Hành trình khám phá” là đề xuất thiết kế. Hình học/diacritics đã kiểm tra ở bản render local, còn kiểm tra font trên Windows/iOS/Android và nghiệm thu thương hiệu ở phase review. Bảy cổng bảo vệ, bản HF02 đang online và trạng thái 60 draft giữ nguyên.
