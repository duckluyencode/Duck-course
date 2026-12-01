<!--
  TEMPLATE 02 · Danh sách khoá học (đặt tại: courses/README.md)
-->

<img src="../assets/status-doing.svg" width="88" align="right" alt="">

# Khoá học

![](https://img.shields.io/badge/số_khoá-{n}-5BAA6A?style=flat-square)
![](https://img.shields.io/badge/cập_nhật-{tháng/năm}-FFD84D?style=flat-square&labelColor=2F6B3F)

<!-- 1–2 câu: bạn học theo cách nào, vì sao lưu lại ở đây. -->
{Giới thiệu ngắn.}

## Danh sách

| Khoá học | Nguồn | Số chuyên đề | Trạng thái |
|---|---|---|---|
| [{Tên khoá}]({ten-khoa}/) | {Nguồn học} | {x}/{y} | <img src="../assets/status-doing.svg" width="20" alt="Đang học"> |
| [{Tên khoá}]({ten-khoa}/) | {Nguồn học} | {x}/{y} | <img src="../assets/status-idea.svg" width="20" alt="Chưa bắt đầu"> |

## Cấu trúc một khoá

```
courses/{ten-khoa}/
├── README.md                     ← giới thiệu khoá, lộ trình chuyên đề
└── {01-ten-chuyen-de}/
    ├── README.md                 ← tổng quan chuyên đề
    ├── {bai-viet-chu-de}.md      ← tài liệu học thuật viết lại theo phong cách của mình
    ├── docs/                     ← slide, PDF bài giảng
    ├── books/                    ← sách, chương sách
    ├── links.md                  ← link học
    └── labs/                     ← lab (nếu có)
```

---

<p align="center">
  <img src="../assets/duck-footer.svg" width="360" alt=""><br>
  <sub>Duck Course · {Tên} · {năm}</sub>
</p>
