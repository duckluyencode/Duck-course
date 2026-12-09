# Website cá nhân · Đỗ Duy Đức

Nhật ký công việc, viết bằng HTML, CSS và JavaScript thuần. Không framework, không bước build. Đăng bằng GitHub Pages từ nhánh `personal-website`.

## Cấu trúc

```
.
├── index.html            ← toàn bộ nội dung trang, mỗi mục là một <section> có id
├── assets/
│   ├── css/
│   │   ├── tokens.css    ← màu, font, cỡ chữ, khoảng cách (sửa giao diện ở đây trước tiên)
│   │   ├── base.css      ← quy tắc nền chung, không cần sửa
│   │   └── site.css      ← giao diện riêng của từng mục
│   ├── js/
│   │   └── main.js       ← thanh menu tự thu gọn
│   └── img/              ← ảnh đại diện, ảnh project
├── CAN-BO-SUNG.md        ← danh sách những gì còn thiếu
└── .nojekyll             ← để GitHub Pages phục vụ file y nguyên
```

## Cập nhật nội dung

- Mọi nội dung nằm trong `index.html`. Mỗi mục có ghi chú mẫu để chép thêm một dòng.
- Ô trống có viền đứt nét (`class="fill"`) hoặc chữ nghiêng xám là chỗ còn thiếu. Có tư liệu thì thay vào, rồi gạch mục tương ứng trong `CAN-BO-SUNG.md`.
- Mỗi lần sửa, đổi ngày "Cập nhật lần cuối" ở cuối trang.

## Xem trên máy

Bấm đúp `index.html` là xem được. Hoặc chạy máy chủ nhỏ:

```bash
python -m http.server 8000
```

Rồi mở http://localhost:8000.

## Đăng lên GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `personal-website`, thư mục `/ (root)`. Địa chỉ: https://duckluyencode.github.io/Duck-course/
