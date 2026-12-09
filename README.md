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
│   │   ├── main.js       ← thanh menu tự thu gọn
│   │   └── calendar.js   ← vẽ lịch từ data/events.json
│   └── img/              ← ảnh đại diện, ảnh project
├── data/
│   └── events.json       ← hoạt động trên lịch
├── CAN-BO-SUNG.md        ← danh sách những gì còn thiếu
└── .nojekyll             ← để GitHub Pages phục vụ file y nguyên
```

## Cập nhật nội dung

- **Kiến thức, project, thành tích, hành trình, liên hệ:** sửa thẳng trong `index.html`. Mỗi mục có ghi chú mẫu để chép thêm một dòng.
- **Ô trống** là phần tử có `data-slot`. Có tư liệu thì thay vào, rồi gạch mục tương ứng trong `CAN-BO-SUNG.md`.
- **Lịch:** thêm một phần tử vào `data/events.json`:

```json
{
  "title": "Lab OSPF nhiều vùng",
  "start": "2026-12-03T19:00",
  "end": "2026-12-03T21:00",
  "loai": "lab",
  "ghi_chu": "Packet Tracer, chuyên đề 05",
  "link": ""
}
```

`loai` là một trong: `hoc`, `lab`, `project`, `su-kien`. Giờ theo múi giờ Việt Nam.

## Xem trên máy

Lịch đọc file JSON, nên cần mở qua một máy chủ nhỏ thay vì bấm đúp `index.html`:

```bash
python -m http.server 8000
```

Rồi mở http://localhost:8000.

## Đăng lên GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch: `personal-website`, thư mục `/ (root)`. Địa chỉ: https://duckluyencode.github.io/Duck-course/
