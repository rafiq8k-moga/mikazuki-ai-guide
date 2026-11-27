---
title: Mirostat
---

# Mirostat (`mirostat`, `mirostat_tau`, `mirostat_eta`)

Mirostat adalah pengontrol **perplexity berbasis umpan balik** dari paper *"Mirostat: a Neural Text Decoding Software that Controls Perplexity"* (arXiv:2007.14966). Tiga kontrolnya: toggle `mirostat` (default **off**), slider `mirostat_tau` (rentang **0–6**, step **0.01**, default **0**), dan slider `mirostat_eta` (rentang **0–1**, step **0.01**, default **1**). Termasuk kategori **Local** — hanya backend llama.cpp yang memprosesnya.

Berbeda dari sampler lain di tab ini yang memotong kandidat sekali per token, mirostat bekerja seperti loop kontrol: ia **mengukur kejutan teks yang sedang dihasilkan**, lalu menyetel sampling berikutnya supaya tingkat kejutannya stabil di target.

## Cara Kerja

Saat toggle diaktifkan di backend llama.cpp:

1. Setiap langkah generasi, mirostat mengukur "kejutan" (surprise/perplexity) dari token yang baru dipilih.
2. Selisih antara kejutan terukur dan target dibandingkan — kejutan terlalu tinggi artinya teks mulai liar; terlalu rendah artinya membosankan.
3. Nilai sampling berikutnya disetel otomatis berdasarkan selisih itu. Ulang terus-menerus.

Tiga kontrolnya:

- Toggle `mirostat` — saklar aktifasi.
- `mirostat_tau` — **target kejutan**. Makin tinggi, makin kreatif/chaotic.
- `mirostat_eta` — **learning rate**: seberapa cepat ia menyesuaikan diri terhadap selisih.

Saat aktif, mirostat **menimpa** `temperature`/`top_p`/`top_k` di backend llama.cpp — ketiganya diabaikan selama loop kontrol berjalan.

::: info 💡 Analogi cepat
Cruise control untuk "kegilaan" jawaban — kamu set targetnya, mirostat yang gas-rem terus-menerus, bukan kamu mengatur temperature manual tiap saat.
:::

## Arti Nilai

| Nilai | Efek |
| --- | --- |
| `mirostat` off | Default Mikazuki — mirostat tidak aktif, parameter lain yang bekerja. |
| `mirostat` on | Mirostat mengambil alih kontrol kejutan; temperature/top_p/top_k diabaikan backend. |
| `mirostat_tau` `0` | Default UI Mikazuki — perhatian: di llama.cpp asli default-nya **5.0**; angka 0 di UI bukan "target nol" yang berarti mirostat stabil, melainkan nilai slider belum disentuh. Saat mengaktifkan mirostat, set tau secara sadar (komunitas umumnya 3–5). |
| `mirostat_tau` `3`–`5` | Rentang manis: teks hidup tapi tetap masuk akal (paper menyarankan 5 sebagai titik awal). |
| `mirostat_eta` `1` | Default UI Mikazuki — perhatian: default asli llama.cpp **0.1**; nilai 1 membuat koreksi sangat agresif. Kalau jawaban terasa tidak stabil, turunkan ke 0.1. |

Kapan layak disentuh: percobaan panjang (novel, sesi berjam-jam) di mana temperature statis terasa "salah moder" di bagian tengah sesi — mirostat menjaga rasa tetap konsisten tanpa kamu menggeser slider di tengah cerita.

::: tip 🎯 Set tau & eta dulu, baru nyalakan
Mirostat hanya bekerja di backend llama.cpp. Sebelum mengaktifkan toggle, set `mirostat_tau` secara eksplisit ke 3–5 dan `mirostat_eta` ke 0.1 — ingat, angka default UI (0 dan 1) bukan pilihan yang disarankan llama.cpp, melainkan posisi netral "belum disentuh".
:::

## Kalau Toggle Tidak Berdampak

Mirostat khusus llama.cpp. Backend lain (ooba, Aphrodite, tabby) dan semua provider cloud mengabaikannya: toggle dinyalakan, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Temperature](../options/temperature) — diabaikan backend selama mirostat aktif; coba dulu sebelum mencoba mirostat.
- [Smoothing](./smoothing) — cara lain meratakan kurva peluang, tanpa loop umpan balik.
- [Min P](./min-p) — parameter Local/Universal pembanding yang lebih mudah diprediksi.
