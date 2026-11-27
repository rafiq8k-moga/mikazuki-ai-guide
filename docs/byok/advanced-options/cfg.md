---
title: CFG Scale & Negative Prompt
---

# CFG Scale & Negative Prompt (`cfg_scale`, `negative_prompt`)

Halaman ini mencakup dua kontrol yang bekerja sebagai satu pasangan: slider `cfg_scale` (rentang **1 sampai 3**, step **0.05**, default Mikazuki **1**) dan kolom teks `negative_prompt` (maksimum **4000 karakter**, default `''` — kosong). Keduanya hanya diproses backend **Local** yang mendukung CFG: tabbyAPI, ExLlamaV2, dan vLLM.

## Cara Kerja

Classifier-Free Guidance (CFG) adalah teknik dari dunia image generation yang dipindahkan ke teks. Begitu `cfg_scale` dinaikkan di atas 1, model melakukan generasi ganda: jawaban digenerasi sekali dengan prompt kamu, dan sekali lagi dengan negative prompt. Skala kemudian mengatur seberapa keras jawaban didorong **menjauhi** deskripsi negatif itu.

`negative_prompt` (maks 4000 karakter) berisi deskripsi apa yang **tidak** kamu inginkan dari jawaban. Selama `cfg_scale` tetap di **1**, nilainya off — tidak ada generasi ganda, dan negative prompt diabaikan.

::: info 💡 Analogi cepat
Seperti memberi dua arahan ke seorang penulis: "tulis seperti ini" (prompt) dan "tapi jangan pernah seperti ini" (negative prompt). CFG scale adalah seberapa keras papan peringatannya digelantungi.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `cfg_scale` `1` | Default Mikazuki — off; negative_prompt diabaikan. |
| `cfg_scale` `1.5` | Dorongan negatif ringan; titik aman mulai. |
| `cfg_scale` `2`–`3` | Dorongan kuat; di nilai tinggi teks bisa terasa "terjerat" atau koherensinya turun (artefak umum CFG teks). |
| `negative_prompt` kosong | Default — tidak ada larangan; aktifkan hanya dengan `cfg_scale` > 1. |
| `negative_prompt` terisi (≤ 4000 char) | Daftar gaya/frasa/kelakuan yang ingin dihindari, dipisah koma atau baris. |

Kapan pasangan ini layak disentuh? Saat ada kebiasaan buruk yang tidak bisa diatasi lewat system prompt tanpa efek samping — misal frasa "*giggles*" atau "shivers down her spine" yang terus muncul. Menuliskannya sebagai negatif lebih murah daripada mendaftar larangan di prompt utama.

::: tip 🎯 Mulai dari 1.5
Setel `cfg_scale` ke `1.5` lalu isi negative prompt pendek dan spesifik — frasa persis yang kamu benci, bukan paragraf nasihat panjang. Pastikan backend kamu mendukung CFG: tabbyAPI, ExLlamaV2, atau vLLM.
:::

## Kalau Slider Tidak Berdampak

Pasangan ini **Local-only**. Endpoint cloud (provider OpenAI-compatible) mengabaikannya: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native. Kalau kebiasaan buruknya muncul di endpoint cloud, atasi lewat [System Prompt](../options/system-prompt).

## Lihat Juga

- [System Prompt](../options/system-prompt) — tempat yang tepat untuk larangan di endpoint cloud.
- [OpenAI Compatible](../../providers/openaicompat) — perilaku parameter di endpoint non-native.
