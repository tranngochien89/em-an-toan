# Art direction — 2D Vietnamese adventure

## Phong cách

Minh họa 2D vector/bitmap mềm, hình khối rõ, nét bo tròn, màu sáng vừa phải, nhân vật đa dạng và bối cảnh Việt Nam. Không dùng thương hiệu nhân vật nổi tiếng hoặc tài sản không rõ quyền. Màu vùng đề xuất: sông nước xanh lam #2478BA, thoát hiểm cam #C75A18, bản thân xanh ngọc #197C69, giao thông tím lam #5358B2; màu chữ/nền cần kiểm tra tương phản thực tế. Không dùng màu duy nhất để báo đúng/sai.

## Bộ asset MVP

Một mascot, 4 khu vực, 8–12 nền cảnh tái sử dụng (trường, nhà, đường, bến nước, hồ bơi, chung cư...), 12–20 sprite nhân vật/đồ vật, icon chỉ dẫn, 4 huy hiệu vùng, bộ UI/button, âm thanh phản hồi nhẹ và giọng kể tiếng Việt tùy chọn. Số lượng là mục tiêu thiết kế, chưa có asset thực tế.

## Quy tắc UI/animation/audio

Nút cảm ứng ưu tiên >=44px; chữ rõ; mỗi màn hình một hành động trọng tâm; khung cảnh không che thông tin. Giảm chuyển động, nút tắt âm, phụ đề; không nhấp nháy gây khó chịu, không âm thanh báo động đột ngột. Hình ảnh hiểm nguy chỉ đủ nhận diện, không gây sốc. Không minh họa hành động sai một cách hấp dẫn như phần thưởng.

## Pipeline

Brief → storyboard → sketch → review chuyên môn/sư phạm (khi asset ảnh hưởng ý nghĩa an toàn) → final SVG/WebP/PNG → tối ưu → kiểm tra trên thiết bị → manifest quyền. Mỗi asset có id, tác giả, nguồn, license, attribution, revision, alt text, trạng thái. Không phát hành asset AI chưa rà quyền và sai lệch nội dung; không đưa ảnh trẻ thật vào pipeline. Thiết kế có fallback tĩnh để dùng offline.
