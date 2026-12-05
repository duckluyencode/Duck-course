<p align="center">
  <img src="docs/cover.png" alt="Tripzy" width="100%">
</p>

# Tripzy

<img src="../../assets/sticker-kinh-ram.svg" width="80" align="right" alt="">

> **{Một câu: project giải quyết vấn đề gì, cho ai.}**
>
> Project cá nhân, tự xây dựng.

## Vấn đề

<!-- 2–3 câu: bối cảnh và vấn đề cụ thể. -->
{…}

## Giải pháp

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
| Nền tảng | ![](https://img.shields.io/badge/Android-minSdk_26-2F6B3F?style=flat-square) |
| Ngôn ngữ | ![](https://img.shields.io/badge/Kotlin-5BAA6A?style=flat-square) |
| Giao diện | ![](https://img.shields.io/badge/Jetpack_Compose-Material_3-8CCB8F?style=flat-square&labelColor=2F6B3F) |
| Build | ![](https://img.shields.io/badge/Gradle-Kotlin_DSL-2F6B3F?style=flat-square) |

## Cơ sở lý thuyết

| Chủ đề | Tài liệu |
|---|---|
| {Chủ đề lý thuyết} | [theory/](theory/) |

## Thực hiện

```
Tripzy/
├── README.md
├── theory/      ← cơ sở lý thuyết
├── src/         ← project Android (mở thư mục này bằng Android Studio)
│   ├── app/     ← mã nguồn ứng dụng, package com.tripzy.app
│   └── gradle/  ← Gradle wrapper, danh sách thư viện (libs.versions.toml)
├── report/      ← báo cáo
└── docs/        ← ảnh bìa cover.png, ảnh demo
```

**Chạy thử:**

Mở thư mục `src/` bằng Android Studio rồi bấm Run, hoặc build bằng dòng lệnh:

```bash
cd projects/Tripzy/src
./gradlew assembleDebug      # Windows: gradlew.bat assembleDebug
```

## Report

| Tài liệu | Mô tả |
|---|---|
| {Báo cáo} | {…} |

## Kết quả và bài học

- **Kết quả:** {…}
- **Mình học được:** {…}

## Hướng phát triển

- [ ] {…}

---

<p align="center">
  <img src="../../assets/duck-footer.svg" width="360" alt=""><br>
  <sub>Duck Course · Đỗ Duy Đức · 2026</sub>
</p>
