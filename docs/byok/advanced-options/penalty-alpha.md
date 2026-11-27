---
title: Penalty Alpha
---

# Penalty Alpha (`penalty_alpha`)

`penalty_alpha` mengaktifkan **contrastive search**, algoritma decoding dari dokumentasi HF. Rentang yang diterima **0 sampai 5** dengan step **0.01**, default Mikazuki **0 (= off)**. Parameter ini **local-only**.

## Cara Kerja

Contrastive search menyeimbangkan dua daya tarik saat memilih token:

1. **Koherensi** — seberapa mirip kandidat dengan konteks yang ada.
2. **Degenerasi-hindar** — seberapa beda kandidat dari kandidat-kandidat yang sudah dipilih sebelumnya.

`penalty_alpha` mengatur **bobot** sisi degenrasinya. Semakin besar nilainya, semakin kuat penalti terhadap kandidat yang mirip dengan pilihan-pilihan sebelumnya.

**Syarat wajib: `top_k` > 1.** Top K berperan sebagai kumpulan kandidat yang dievaluasi contrastive search. Kalau `top_k` 0/off, efek `penalty_alpha` tidak muncul sama sekali.

::: info 💡 Analogi cepat
Seperti memilih rute perjalanan: tetap di koridor yang masuk akal (koherensi), tapi tidak lewat jalan yang sudah dua kali dilalui (penalti).
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `0` | Default Mikazuki — off, decoding normal. |
| `0.5`–`0.6` | Nilai HF yang direkomendasikan bersama `top_k` 4; konsisten tapi tidak repetitif. |
| `> 1` | Penalti dominan; jawaban bisa menyimpang dari konteks. |

Catatan wajib: set `top_k` ke 4 (atau lainnya > 1) di halaman [Top K](./top-k) agar efek terlihat. Tanpa itu, slider ini hanya dekorasi.

::: tip 🎯 Eksperimen, bukan harian
Nilai 0.5–0.6 dengan `top_k` 4 adalah titik mulai dari dokumen HF — berguna untuk eksperimen gaya "terjaga koherensi tanpa loop". Ini bukan parameter roleplay harian; `repetition_penalty` biasanya sudah cukup.
:::

## Kalau Slider Tidak Berdampak

Contrastive search adalah parameter **local-only** (implementasi bergaya HF/transformers). Provider cloud dan backend lain mengabaikannya diam-diam: slider bergerak, nilai terkirim, perilaku model tidak berubah. Selain itu, ingat syarat `top_k` > 1 — penyebab paling umum slider ini "tidak jalan" adalah Top K masih 0.

Untuk mengurangi pengulangan dengan cara yang lebih universal, lihat [Repetition Penalty](../options/repetition-penalty).

## Lihat Juga

- [Top K](./top-k) — pasangan wajib; contrastive search tidak aktif tanpa `top_k` > 1.
- [Repetition Penalty](../options/repetition-penalty) — cara standar mengurangi pengulangan.
