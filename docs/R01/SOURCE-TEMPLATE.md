# Mẫu sổ nguồn và phiếu bằng chứng — R01

## A. Bản ghi nguồn (mỗi tài liệu một ID)

| Trường | Giá trị cần điền |
|---|---|
| source_id / revision | VN-TOPIC-XXX / 1 |
| title / publisher | Tên đúng nguyên bản / đơn vị ban hành |
| publication_date / edition | Ngày hoặc năm, null nếu chưa xác minh; số hiệu |
| url / checked_on | URL chính xác, ngày truy cập |
| provenance | official_registry / official_legal_text / official_material / official_summary / official_article / secondary_republication / corporate_material / other |
| access_status | metadata_only / landing_only / relevant_html_section_checked / full_text_checked / inaccessible |
| audience / scope | Nhóm lớp, loại tình huống, giới hạn nguồn |
| locator | Điều/khoản, mục, trang, hoặc đoạn; không bịa trang |
| validity_check | Tình trạng hiệu lực/cập nhật, văn bản thay thế hoặc pending |
| rights_status | reference_only_until_cleared / licensed / written_permission / blocked |
| license_evidence / attribution | URL điều khoản, chủ thể quyền, phạm vi dịch/chuyển thể/phân phối; null khi chưa xác minh |
| reviewer / review_status | Reviewer thật và revision; not_reviewed mặc định |
| next_action | Việc cần làm, lý do chặn nếu có |

## B. Phiếu bằng chứng cho một mục tiêu học tập

- Scenario ID / revision / nhóm tuổi / topic:
- Mục tiêu quan sát được:
- Source ID + locator chính xác + ngày kiểm tra:
- Nguyên tắc an toàn diễn đạt bằng lời mới; ghi điều kiện áp dụng và ngoại lệ:
- Đối chiếu nguồn thứ hai nếu cần; mâu thuẫn / cách giải quyết:
- Câu hỏi nguyên gốc, bối cảnh và 2–4 lựa chọn:
- Đáp án hoặc tập hành động chấp nhận được; lý do từng lựa chọn; khi nào cần hỏi người lớn:
- Mini-game và fallback accessibility, không thưởng hành vi mạo hiểm:
- Gợi ý trao đổi với phụ huynh/giáo viên; không hướng trẻ tự thực hành nguy hiểm:
- Review chuyên môn / sư phạm / quyền tài sản / QA, ID review và revision tương ứng:
- Trạng thái: draft mặc định, blocked khi thiếu căn cứ hoặc có mâu thuẫn.

## C. Cổng chấp thuận

[ ] Đã đọc phần gốc liên quan và đối chiếu phiên bản hiện hành.  
[ ] Nguồn phù hợp độ tuổi và tình huống.  
[ ] Quyền sử dụng được xác định; nội dung diễn đạt nguyên gốc.  
[ ] Có chuyên gia và reviewer sư phạm độc lập, duyệt đúng revision.  
[ ] QA an toàn và accessibility; bài nháp không nằm trong pack public.  

Không nhập tên, ảnh, câu chuyện thật hoặc thông tin liên hệ riêng tư của trẻ vào repo.
