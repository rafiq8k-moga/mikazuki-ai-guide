---
title: DynaTemp
---

# DynaTemp (`dynatemp_range`, `dynatemp_exponent`)

DynaTemp (*Dynamic Temperature*) bekerja lewat dua slider: `dynatemp_range` dengan rentang **0 sampai 20** (step **0.01**, default Mikazuki **0**), dan `dynatemp_exponent` dengan rentang **0 sampai 20** (step **0.01**, default **1**). Keduanya berlaku di scope **Local**.

## Cara Kerja

Berdasarkan wiki KoboldCpp: Dynamic Temperature membuat nilai temperature efektif BERGETAR antar token — dari `temperature - range` sampai `temperature + range` — dengan pola getar yang mengikuti entropi konteks: distribusi yang yakin → temperature turun ke bawah; distribusi yang ragu → naik ke atas (atau sebaliknya, tergantung kurva). `dynatemp_exponent` membentuk kurva seberapa agresif getarannya.

::: info 💡 Analogi cepat
Temperature statis itu mesin dengan RPM tetap; dynatemp itu mesin yang akseleratornya mengikuti medan — jalan lurus stabil, tanjakan berani.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `dynatemp_range` `0` | Default Mikazuki — off, temperature statis. |
| `dynatemp_range` `0.5`–`1` | Getar ringan di sekitar temperature panel dasar; titik komunitas umum. |
| `dynatemp_range` `> 2` | Swing besar; jawaban tergantung-lucky antar token. |
| `dynatemp_exponent` `1` | Default — kurva getar linear. |
| `dynatemp_exponent` `> 1` | Getar condong ke arah yakin (lebih konsisten); `< 1` condong kreatif. |

Kapan DynaTemp layak disentuh? Ketika kamu mengalami pengalaman "awal bagus, akhir membosankan" (atau sebaliknya) dalam satu jawaban panjang — dynatemp membuat energi berubah sepanjang generasi, bukan seragam dari awal sampai akhir.

::: tip 🎯 Mulai dari range 0.5
Mulai `dynatemp_range` **0.5** di atas temperature default **0.85**. [Smoothing](./smoothing) adalah alternatif untuk tujuan serupa dengan mekanika berbeda — coba keduanya, pilih yang cocok dengan modelmu.
:::

## Kalau Slider Tidak Berdampak

DynaTemp berlaku di scope **Local** (didukung backend seperti KoboldCpp dan ooba). Provider cloud OpenAI-compatible umumnya tidak mengenalnya dan akan **mengabaikannya diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Temperature](../options/temperature) — slider dasar yang nilainya menjadi titik tengah getaran dynatemp.
- [Smoothing](./smoothing) — alternatif dengan tujuan serupa, mekanika berbeda.
- [XTC](./xtc) — pendekatan lain untuk melawan jawaban yang monoton.
