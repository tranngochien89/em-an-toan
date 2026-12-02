# Content standard — v0.1

## Mỗi tình huống cần có

ID, revision, ngôn ngữ, nhóm lớp, chủ đề, mức khó, mục tiêu, bối cảnh, gameType, nội dung/kịch bản, lựa chọn và phản hồi, phần ôn, lời nhắc người lớn, nguồn có ngày kiểm tra, asset ID/giấy phép, trạng thái và review theo revision.

Quy tắc: câu ngắn, không làm trẻ xấu hổ, không đổ lỗi nạn nhân, không giả định mọi người lớn đều an toàn. Không có ảnh thương tích, nội dung xâm hại chi tiết, thao tác nguy hiểm có thể bắt chước, hoặc hành động cấp cứu không được thẩm định. Nguồn phải chỉ rõ đối tượng và bối cảnh; nếu không chắc, đánh dấu needs-review. Không copy hình hoặc lời văn từ tài liệu không được cấp phép.

## Review và release gate

`draft → in_review → approved → published`, ngoài ra `withdrawn`; mọi thay đổi revision quay về draft. Tác giả không tự duyệt. Hai review độc lập: chuyên môn và sư phạm/bảo vệ trẻ; asset review đủ quyền; mọi review trỏ đúng revision/hash. Chỉ pack build từ allowlist đã được người có quyền duyệt ký/xác nhận theo quy trình CI. Cờ JSON không đủ làm bằng chứng. Không có approval, source, hash hoặc có denylist thì build fail. Học liệu cũ phải được rà soát định kỳ và khi nguồn đổi; hạn rà soát cụ thể chốt cùng chuyên gia.

## Kiểm tra runtime

Các node có ID duy nhất; mọi cạnh tới node tồn tại; kết thúc hợp lệ; không vòng lặp vô hạn; fallback cho thao tác kéo thả; feedback không chỉ màu; link ra ngoài chỉ ở góc người lớn; không HTML/JS tùy ý. Không gửi dữ liệu lựa chọn ra mạng. [Schema phác thảo](../../content/scenario.schema.json) chỉ là kiểm tra hình thức, không thay kiểm duyệt.
