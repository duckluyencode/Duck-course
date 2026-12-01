<!--
  TEMPLATE 07 · Một project (đặt tại: projects/{TenProject}/README.md, vd. projects/TripFair/README.md)
  Nhà tuyển dụng thường đọc 30 giây đầu: ảnh, một câu mô tả, link demo, vai trò. Giữ phần đó gọn ở đầu trang.
-->

<p align="center">
  <img src="docs/cover.png" alt="{Tên project}" width="100%">
</p>

# {Tên project}

<img src="../../assets/status-doing.svg" width="80" align="right" alt="">

> **{Một câu: project giải quyết vấn đề gì, cho ai.}**

![](https://img.shields.io/badge/trạng_thái-{đang_làm}-FFD84D?style=flat-square&labelColor=2F6B3F)
![](https://img.shields.io/badge/thời_gian-{mm%2Fyyyy}-8CCB8F?style=flat-square&labelColor=2F6B3F)
![](https://img.shields.io/badge/vai_trò-{Vai_trò}-5BAA6A?style=flat-square)

[**Demo**]({link-demo}) · [**Report**](report/{ten-bao-cao}.pdf) · [**Video**]({link-video}) · [**Lý thuyết**](theory/)

## Vấn đề

<!-- 2–3 câu: bối cảnh và vấn đề cụ thể. -->
{…}

## Giải pháp

<!-- Ý tưởng chính và 3–5 tính năng nổi bật. -->
{…}

- **{Tính năng 1}:** {…}
- **{Tính năng 2}:** {…}

## Demo

<p align="center">
  <img src="docs/demo-1.png" width="48%" alt="{Mô tả ảnh 1}">
  <img src="docs/demo-2.png" width="48%" alt="{Mô tả ảnh 2}">
</p>

## Kiến trúc

```mermaid
%%{init: {'theme':'base','themeVariables':{'primaryColor':'#FFF8E1','primaryBorderColor':'#5BAA6A','primaryTextColor':'#2F6B3F','lineColor':'#5BAA6A','secondaryColor':'#FFD84D','tertiaryColor':'#E8F5E9'}}}%%
flowchart LR
    U["{Người dùng}"] --> F["{Frontend}"] --> B["{Backend}"] --> D[("{Cơ sở dữ liệu}")]
```

## Công nghệ

| Phần | Công nghệ |
|---|---|
| {Frontend} | ![](https://img.shields.io/badge/{…}-2F6B3F?style=flat-square) |
| {Backend} | ![](https://img.shields.io/badge/{…}-5BAA6A?style=flat-square) |
| {Khác} | ![](https://img.shields.io/badge/{…}-8CCB8F?style=flat-square) |

## Vai trò của mình

<!-- Quan trọng với project nhóm: bạn làm phần nào, quyết định gì. -->
- {…}

## Cơ sở lý thuyết

<!-- Tóm tắt 2–3 dòng, chi tiết để trong theory/. -->
| Chủ đề | Tài liệu |
|---|---|
| {Chủ đề lý thuyết} | [theory/{…}.md](theory/{…}.md) |

## Thực hiện

```
{TenProject}/
├── README.md
├── theory/      ← cơ sở lý thuyết
├── src/         ← mã nguồn
├── report/      ← báo cáo
└── docs/        ← ảnh, sơ đồ
```

**Chạy thử:**

```bash
{lệnh cài đặt}
{lệnh chạy}
```

## Report

| Tài liệu | Mô tả |
|---|---|
| [{Báo cáo}](report/{…}.pdf) | {Báo cáo cuối kỳ / đồ án} |
| [{Slide}](report/{…}.pdf) | {Slide thuyết trình} |

## Kết quả và bài học

- **Kết quả:** {số liệu, điểm, phản hồi}
- **Mình học được:** {…}
- **Nếu làm lại:** {…}

## Hướng phát triển

- [ ] {…}

---

<p align="center">
  <img src="../../assets/duck-footer.svg" width="360" alt=""><br>
  <sub>Duck Course · {Tên} · {năm}</sub>
</p>
