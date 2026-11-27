---
title: Top K
---

# Top K (`top_k`)

`top_k` memotong kandidat kata berdasarkan **JUMLAH**, bukan massa probabilitas: hanya K kata teratas yang boleh ikut diundi. Rentang yang diterima **0 sampai 100** dengan step **1**, dan default Mikazuki adalah **0 (= off)**.

`top_k` adalah salah satu dari dua parameter **Universal** di tab ini — diterima hampir semua provider, termasuk endpoint OpenAI-compatible di cloud.

## Cara Kerja

Setiap kali model mau menulis satu kata, semua kandidat diurutkan dari yang paling mungkin, lalu hanya **K teratas** yang dipertahankan — sisanya dibuang apa pun peluangnya. Setelah itu kandidat yang tersisa dinormalisasi dan diundi seperti biasa.

::: info 💡 Analogi cepat
Bukan "ambil sampai 90% total peluang" seperti `top_p`, melainkan "ambil 40 orang teratas dari daftar, seberapa pun selisih nilainya". Orang peringkat 41 tersingkir, sekalipun nilainya cuma beda tipis dengan peringkat 40.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `0` | Default Mikazuki — off. |
| `20`–`40` | Rentang klasik komunitas local LLM (mis. 40): variasi sehat, gangsir terbuang. |
| `80`–`100` | Sangat longgar; praktis seperti off untuk kebanyakan distribusi. |

Kapan `top_k` layak disentuh? Anggap dia jaring pengaman ekstra di atas [Temperature](../options/temperature) dan [Top P](../options/top-p): kandidat ke-K ke bawah tidak pernah bisa menang, sekalipun `temperature` tinggi melonggarkan distribusi. Cocok dipasang saat kamu mendorong kreativitas tapi tetap ingin membatalkan kandidat paling menyimpang.

::: tip 🎯 20–40 titik aman
Kalau mengaktifkan, `20`–`40` adalah titik aman. Jangan tukar konsepnya dengan `top_p`: `top_k` **menghitung kandidat**, `top_p` **menghitung persen** massa peluang. Dua sumbu yang berbeda — satu berhenti di angka, satu berhenti di persentase kumulatif.
:::

## Kalau Slider Tidak Berdampak

`top_k` juga Universal, tapi ada catatan: sebagian endpoint cloud hanya menerima `top_k` pada model tertentu (mis. varian reasoning) dan mengabaikannya di model lain. Kalau slider bergerak tapi tidak terasa efeknya, cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Min P](./min-p) — pasangan Universal satunya, memotong berdasarkan ambang rasio peluang.
- [Top P](../options/top-p) — pemotongan berbasis massa probabilitas, sering tertukar dengan `top_k`.
