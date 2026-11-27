---
title: Tail Free Sampling
---

# Tail Free Sampling (`tail_free_sampling`)

`tail_free_sampling` (TFS) membaca **bentuk kurva** peluang kandidat, bukan persen massa tetap. Rentang yang diterima **0 sampai 1** dengan step **0.001**, dan default Mikazuki adalah **1 (= off)**. Ini parameter **Local**.

## Cara Kerja

Setiap kali model mau menulis satu kata:

1. Semua kandidat diurutkan dari yang paling mungkin sampai yang paling tidak mungkin.
2. Cari "dataran kedua" — titik di mana peluang berhenti turun tajam dan mulai landai.
3. Buang semua kandidat di bawah titik itu.
4. Sisanya dinormalisasi dan diundi seperti biasa.

Parameter mengontrol berapa banyak "ekor" yang disimpan setelah titik belok kedua. Logika tebing-kedua ini juga populer lewat gist kalomaze di komunitas local LLM.

::: info 💡 Analogi cepat
Seperti menonton kurva peluang menurun: ada dua tebing, TFS memotong setelah tebing kedua, bukan pada persen massa tetap.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `1.0` | Default Mikazuki — off. |
| `0.95` | Umum di komunitas; membuang ekor panjang kandidat hampir tak menang. |
| `< 0.9` | Potong terlalu dalam; variasi jadi kaku. |

::: tip 🎯 Set and forget
TFS adalah precusor lama dari `top_p`/`min_p`. Di era sekarang, `min_p` umumnya lebih dipilih. Kalau kamu baru menyetel tab ini, mulai dari sana.
:::

## Kalau Slider Tidak Berdampak

Sebagai parameter Local, `tail_free_sampling` tidak dikenal provider cloud — dikirim pun akan **diabaikan diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Typical P](./typical-p) — pemotong local lain yang berbasis bentuk distribusi.
- [Min P](./min-p) — penerus de facto TFS di backend lokal.
