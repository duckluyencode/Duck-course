<!--
  TEMPLATE 06 · Danh sách project (đặt tại: projects/README.md)
-->

<img src="../assets/status-done.svg" width="88" align="right" alt="">

# Projects

![](https://img.shields.io/badge/số_project-{n}-5BAA6A?style=flat-square)
![](https://img.shields.io/badge/cập_nhật-{tháng/năm}-FFD84D?style=flat-square&labelColor=2F6B3F)

<!-- 1–2 câu: các project ở đây thuộc loại gì (cá nhân, đồ án, thử nghiệm). -->
{Giới thiệu ngắn.}

## Danh sách

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="{Project-1}/"><img src="{Project-1}/docs/cover.png" alt="{Project 1}"></a>
      <h3><a href="{Project-1}/">{Project 1}</a></h3>
      <p>{Một câu mô tả.}</p>
      <p>
        <img src="https://img.shields.io/badge/{Công_nghệ_1}-2F6B3F?style=flat-square">
        <img src="https://img.shields.io/badge/{Công_nghệ_2}-5BAA6A?style=flat-square">
        <img src="../assets/status-done.svg" width="20" alt="Hoàn thành">
      </p>
    </td>
    <td width="50%" valign="top">
      <a href="{Project-2}/"><img src="{Project-2}/docs/cover.png" alt="{Project 2}"></a>
      <h3><a href="{Project-2}/">{Project 2}</a></h3>
      <p>{Một câu mô tả.}</p>
      <p>
        <img src="https://img.shields.io/badge/{Công_nghệ_1}-2F6B3F?style=flat-square">
        <img src="../assets/status-doing.svg" width="20" alt="Đang làm">
      </p>
    </td>
  </tr>
</table>

| Project | Loại | Thời gian | Vai trò | Trạng thái |
|---|---|---|---|---|
| [{Project 1}]({Project-1}/) | {Cá nhân / Đồ án môn / Nhóm} | {mm/yyyy} | {…} | <img src="../assets/status-done.svg" width="20" alt="Hoàn thành"> |
| [{Project 2}]({Project-2}/) | {…} | {mm/yyyy} | {…} | <img src="../assets/status-doing.svg" width="20" alt="Đang làm"> |

## Cấu trúc một project

```
projects/{TenProject}/
├── README.md        ← giới thiệu, demo, cách chạy, vai trò
├── theory/          ← tài liệu cơ sở lý thuyết
├── src/             ← phần thực hiện (code)
├── report/          ← báo cáo (PDF + bản gốc)
└── docs/            ← ảnh bìa cover.png, ảnh demo, sơ đồ
```

---

<p align="center">
  <img src="../assets/duck-footer.svg" width="360" alt=""><br>
  <sub>Duck Course · {Tên} · {năm}</sub>
</p>
