---
title: Typical P
---

# Typical P (`typical_p`)

`typical_p` memfilter kandidat bukan dari ATAS, tapi berdasarkan "kebiasaan" distribusi. Konsepnya dari paper *"Locally Typical Sampling"* (arXiv:2202.00666). Rentang yang diterima **0 sampai 1** dengan step **0.01**, dan default Mikazuki adalah **1 (= off)**. Ini parameter **Local**.

## Cara Kerja

Setiap kali model mau menulis satu kata:

1. Hitung entropi distribusi kandidat.
2. Pertahankan kandidat yang massa peluang negatif log-nya paling dekat ke entropi — kandidat "se-typical mungkin".
3. Kandidat yang terlalu tak terduga DAN yang terlalu klise sama-sama tersaring keluar.
4. Sisanya dinormalisasi dan diundi seperti biasa.

::: info 💡 Analogi cepat
Seperti menyaring kalimat: buang kata yang terlalu aneh dan kata yang terlalu nge-voice otomatis, sisakan yang seimbang.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `1.0` | Default Mikazuki — off (tidak ada filter typicality). |
| `0.9`–`0.95` | Filter ringan, gaya komunitas umum. |
| `< 0.5` | Agresif; model kehilangan banyak kandidat wajar, jawaban bisa aneh. |

Perhatian khusus: **arah filter ini terbalik** dengan parameter lain di tab ini — nilainya justru diturunkan dari default untuk mengaktifkan.

::: tip 🎯 Biarkan 1.0
Efeknya subtle dan bergantung backend. Biarkan di `1.0` kecuali kamu sedang bereksperimen sengaja.
:::

## Kalau Slider Tidak Berdampak

Sebagai parameter Local, `typical_p` tidak dikenal provider cloud — dikirim pun akan **diabaikan diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Tail Free Sampling](./tail-free-sampling) — pemotong local lain yang membaca bentuk kurva peluang.
- [Top P](../options/top-p) — pemotong massa kumulatif klasik.
