---
title: Tahap Berpikir
---

# Tahap Berpikir

Saat AI menyusun balasan, Mikazuki AI menampilkan **apa yang sedang dikerjakan** secara langsung: indikator langkah muncul di atas gelembung balasan, dan proses penalaran model bisa kamu buka sendiri untuk dibaca.

## Indikator fase

Selama balasan sedang dibuat, gelembung streaming menampilkan langkah-langkah yang sedang dan sudah selesai dijalankan, antara lain:

- **Berpikir** — model sedang menalar sebelum menjawab.
- **Mencari** — model sedang mencari informasi web (lihat [Pencarian Web](/fitur/pencarian-web)).
- **Menganalisis gambar** — model sedang membaca foto yang kamu kirim (lihat [Upload Foto](/fitur/upload-foto)).
- **Menyusun balasan** — tahap menulis jawaban akhir.

Setiap langkah punya status (berjalan / selesai / gagal), dan langkah pencarian bisa dibuka untuk melihat detailnya.

## Blok penalaran

Model yang mendukung reasoning menghasilkan **blok penalaran** terpisah dari jawaban akhir:

- Bloknya **tertutup secara default** — isi berpikirnya hanya tampil setelah kamu klik headernya.
- Selama masih berpikir, label di header blok berdenyut sebagai penanda aktif.
- Setelah selesai, kamu bisa membuka dan menutupnya kapan saja untuk melihat bagaimana model sampai pada jawabannya.

## Fase bervariasi per model

Tidak semua model berpikir dengan cara yang sama. Sebagian provider punya mekanisme thinking bawaan (dengan pengaturan seperti budget token berpikir di [Parameter Lanjutan](/byok/parameter-lanjutan)), sebagian lain tidak — jadi fase yang muncul bergantung pada model dan provider yang aktif. Chat tanpa model reasoning akan langsung menampilkan langkah menyusun balasan.

::: tip Ini bukan pembatasan konten
Tahap berpikir dan blok penalaran adalah bagian dari cara model bekerja, bukan filter atau pembatasan konten. Bila blok tidak muncul, artinya model yang dipakai tidak mengekspos proses penalarannya.
:::

<!-- TODO: screenshot: steps indicator -->
