---
title: Min P
---

# Min P (`min_p`)

`min_p` adalah versi modern dari `top_p`, diperkenalkan lewat paper *"Turning Up the Heat: Min-p Sampling"* (arXiv). Rentang yang diterima **0 sampai 1** dengan step **0.01**, dan default Mikazuki adalah **0 (= off)**.

Bedanya dengan `top_p`: `top_p` memotong pada massa probabilitas kumulatif **TETAP**, sedangkan `min_p` memakai ambang **DINAMIS** — ambangnya = `min_p × peluang token teratas`. Kalau token teratas sangat yakin (mis. 90%), ambang jadi tinggi → kandidat jauh cepat dibuang. Kalau token teratas ragu-ragu (mis. 20%), ambang ikut rendah → kandidat-kandidat lain tetap hidup.

`min_p` adalah salah satu dari dua parameter **Universal** di tab ini — diterima hampir semua provider, termasuk endpoint OpenAI-compatible di cloud.

## Cara Kerja

Setiap kali model mau menulis satu kata:

1. Semua kandidat diurutkan dari yang paling mungkin sampai yang paling tidak mungkin.
2. Hitung ambang: `min_p × p(token #1)`.
3. Semua kandidat dengan peluang di bawah ambang itu dibuang.
4. Sisanya dinormalisasi dan diundi seperti biasa.

::: info 💡 Analogi cepat
`top_p` itu garis potong tetap: "ambil sampai 95% total peluang". `min_p` itu garis yang mengikuti suasana — saat pemenang dominan, garis naik dan menyapu kandidat lemah; saat pemenang diperebutkan ketat, garis turun dan lomba tetap ramai.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `0` | Default Mikazuki — off, tidak memotong apa pun. |
| `0.05`–`0.1` | Nilai komunitas umum untuk roleplay: buang gangsir tanpa mengubah rasa. |
| `0.3` | Ketat — kandidat di bawah 30% × pemenang dibuang; jawaban konsisten. |
| `0.7`+ | Sangat agresif; hampir hanya token teratas yang lolos, mendekati greedy. |

Kapan `min_p` layak disentuh? Ini gantian yang natural untuk `top_p` di model yang mendukungnya. Karena `min_p` berskala relatif terhadap keyakinan model, kamu tidak perlu menyetel ulang tiap kali mengganti `temperature` — ambangnya menyesuaikan sendiri. Itulah alasan komunitas *local LLM* sering memakainya sebagai pengganti `top_p`.

::: tip 🎯 Mulai dari 0.1
Default 0 berarti off — tidak dikirim sama sekali. Kalau mau mencoba, mulai dari `0.1` lalu turunkan ke `0.05` kalau masih terlalu agresif. `min_p` bisa dipadukan dengan [Top K](./top-k) karena keduanya bekerja di dimensi berbeda: `min_p` di ambang rasio peluang, `top_k` di hitungan kandidat.
:::

## Kalau Slider Tidak Berdampak

Sebagai parameter Universal, `min_p` umumnya diterima provider OpenAI-compatible. Tapi backend yang tidak mendukungnya akan **mengabaikannya diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Top K](./top-k) — pasangan Universal satunya, memotong berdasarkan jumlah kandidat.
- [Top P](../options/top-p) — pendahulu `min_p` dengan garis potong tetap.
- [Temperature](../options/temperature) — slider dasar yang paling sering dipadukan dengan `min_p`.
