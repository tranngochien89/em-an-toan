# HF01.05 — Logo và nhận diện ứng viên

Task #22, base `5794252b9e68df0bde74fa82aef2f6fb52733549`, [base CI](https://github.com/tranngochien89/em-an-toan/actions/runs/47079396626) SUCCESS. HF01.01 PROVISIONAL_PASS. Chọn task độc lập vì #19/#20 có local executor claim (ZIP thiếu ở Windows); không sửa tài sản, task hoặc contract của lane đó.

Deliverables: [mark.svg](../../design-review/HF01.05/mark.svg), [lockup.svg](../../design-review/HF01.05/lockup.svg), [BRAND-GUIDE.md](../../design-review/HF01.05/BRAND-GUIDE.md). Hai SVG nguyên bản và guideline, không dùng bên thứ ba; không khẳng định quyền pháp lý đã duyệt.

Task-specific check đã thực hiện trực tiếp: CairoSVG 2.8.2 render cả hai SVG; xem tổ hợp 460×128 và mark 96/48/32/24 px trên nền giấy. Tên và dấu tiếng Việt hiện rõ ở lockup native; chi tiết ở 24px nhỏ nên chỉ dùng trang trí. Không thấy clipping trong preview local. Tính tương phản sRGB 5 cặp: 10.61, 6.95, 5.04, 6.62, 6.30:1; tất cả >=4.5:1 cho các cặp được chỉ định. Không đại diện kiểm thử font mọi hệ, trình duyệt, thiết bị thật hoặc accessibility đầy đủ.

SHA-256 của nguồn đã render:
- mark.svg: `93ed4e8c758d9902a7e49405741d9f61b0e677af0613d7778e5749773f6d4319`
- lockup.svg: `977181bf59f86187fc9a7656fb735e6235c13c6b839836885de0fbcff3fa40f4`

Initial candidate was REVIEW until exact CI was confirmed. Không gọi agent độc lập, không nghiệm thu phase, không sửa runtime, không phát hành. Nghiệm thu #27 và #91 vẫn cần quyết định thực tế.

## Technical acceptance — 2026-12-03

Exact deliverable commit `5e28d347ec92bbb724a98e7508afb020a8bb6962`, [CI #42](https://github.com/tranngochien89/em-an-toan/actions/runs/47080748669) completed SUCCESS; verify, mariadb and dependency-audit all SUCCESS. This confirms the candidate, not any later governance-only commit. Under PM-HOTFIX v2, HF01.05 is PROVISIONAL_PASS (technical-only); HF02.01 (#28) becomes READY. #23/#24 still require HF01.03. #19/#20 local claim respected. No phase acceptance, rights clearance, human gate, runtime or deployment change.
