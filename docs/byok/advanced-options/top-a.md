---
title: Top A
---

# Top A (`top_a`)

`top_a` adalah sepupu eksperimen dari `min_p`. Rentang yang diterima **0 sampai 1** dengan step **0.01**, dan default Mikazuki adalah **0 (= off)**. Ini parameter **Local** — hanya backend lokal yang mengenalnya.

## Cara Kerja

Setiap kali model mau menulis satu kata:

1. Semua kandidat diurutkan dari yang paling mungkin sampai yang paling tidak mungkin.
2. Hitung ambang: `top_a × p(token #1)²` — perhatikan pangkat dua.
3. Semua kandidat dengan peluang di bawah ambang itu dibuang.
4. Sisanya dinormalisasi dan diundi seperti biasa.

Karena ambangnya dikuadratkan terhadap peluang token teratas, efeknya **jauh lebih agresif** dari `min_p` pada nilai yang tampak sama: makin dominan pemenangnya, makin brutal sapuannya. Rumus ini populer lewat gist kalomaze di komunitas local LLM.

::: info 💡 Analogi cepat
Seperti `min_p` tapi garis potongnya dikuadratkan — makin dominan pemenang, makin brutal sapuannya.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `0` | Default Mikazuki — off. |
| `0.05`–`0.1` | Titik kerja komunitas umum (nilai kecil sudah terasa karena efek kuadrat). |
| `0.3`+ | Sangat memotong; jawaban cenderung monoton. |

::: tip 🎯 Set and forget
`top_a` hanya relevan di backend lokal yang mendukung (Aphrodite/exllamav2 turunan). Kalau `min_p` sudah pas, umumnya tidak ada alasan menyentuh `top_a`.
:::

## Kalau Slider Tidak Berdampak

Sebagai parameter Local, `top_a` tidak dikenal provider cloud — dikirim pun akan **diabaikan diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Min P](./min-p) — versi non-kuadratik dari ide ambang rasio yang sama.
- [Top K](./top-k) — memotong berdasarkan jumlah kandidat.
- [Top P](../options/top-p) — pendahulu keluarga pemotong distribusi.
