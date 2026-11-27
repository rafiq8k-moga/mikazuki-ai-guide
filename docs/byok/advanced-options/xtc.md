---
title: XTC
---

# XTC (`xtc_threshold`, `xtc_probability`)

XTC (*Exclude Top Choices*) bekerja lewat dua slider: `xtc_threshold` dengan rentang **0 sampai 1** (step **0.01**, default Mikazuki **0** — rekomendasi komunitas **0.1**), dan `xtc_probability` dengan rentang **0 sampai 1** (step **0.01**, default Mikazuki **0** — rekomendasi komunitas **0.5**). Keduanya berlaku di scope **Local**.

## Cara Kerja

Berdasarkan dokumentasi SillyTavern (konsep asli dari Kalomaze): setiap token, DENGAN peluang `xtc_probability`, XTC membuang semua kandidat yang peluangnya di ATAS `xtc_threshold` KECUALI kandidat terakhir yang masih di atas ambang itu. Efeknya: token paling *likely* "dilarang" secara acak, sehingga model dipaksa memilih rute yang tidak biasa. Trik ini ternyata sangat bagus untuk menembak kebiasaan roleplay — salutation formula ("Selamat pagi, bagaimana harimu?"), metafora klise, dan pola kalimat berulang.

::: info 💡 Analogi cepat
Seperti memberi diri-sendiri tantangan "hari ini kata 'kabut' dilarang" — bukan karena kata itu buruk, tapi karena model menyandarkannya terlalu sering.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `xtc_probability` `0` | Default Mikazuki — XTC tidak pernah memicu (off). |
| `xtc_probability` `0.5` | Rekomendasi komunitas — setengah token mengalami larangan top-choice. |
| `xtc_threshold` `0.1` | Rekomendasi komunitas — kandidat dengan peluang > 10% yang jadi korban larangan. |
| `xtc_threshold` tinggi (mis. `0.5`) | Hanya pemenang dominan yang dibuang; efek halus. |

Kapan XTC layak disentuh? Ketika jawaban terasa "formulaik" padahal [temperature](../options/temperature) sudah dinaikkan — XTC menargetkan kebiasaan struktur, bukan sekadar menambah acakan.

::: tip 🎯 Preset komunitas: threshold 0.1, probability 0.5
Mulai dari kombinasi `xtc_threshold` **0.1** dan `xtc_probability` **0.5**. Jangan nyalakan saat butuh jawaban presisi (koding, faktual) — larangan acak menurunkan akurasi.
:::

## Kalau Slider Tidak Berdampak

XTC berlaku di scope **Local** — provider cloud OpenAI-compatible umumnya tidak mengenalnya dan akan **mengabaikannya diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi provider kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [DynaTemp](./dynatemp) — pendekatan lain untuk melawan jawaban yang monoton.
- [Smoothing](./smoothing) — alternatif penyeimbang distribusi kandidat.
- [Temperature](../options/temperature) — slider dasar yang paling sering dipadukan dengan XTC.
