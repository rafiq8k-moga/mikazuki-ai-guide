---
title: Impor Karakter
---

# Impor Karakter

Punya kartu karakter dari tempat lain? Kamu bisa **mengimpornya ke Mikazuki AI** — lengkap dengan nama, deskripsi, kepribadian, contoh dialog, sapaan, dan book lorebook yang menempel di kartu. Karakter hasil impor tersimpan sebagai **karakter lokal** di perangkatmu.

## Format yang didukung

| Format | Keterangan |
|--------|------------|
| Kartu **V3** (`chara_card_v3`) | Deteksi dari field `spec` di JSON |
| Kartu **V2** (`chara_card_v2`) | Deteksi dari field `spec` di JSON |
| Kartu **V1** (legacy) | JSON dengan `name` + `description` |
| **PNG** dengan data `chara` | Kartu tertanam di chunk `tEXt` gambar PNG |
| **CharX** (`.charx`, ZIP) | Harus berisi `card.json` di dalam arsipnya |

**Urutan deteksi otomatis** (korek pertama yang menang): V3 → V2 → V1 → PNG `chara` → CharX. Kamu tidak perlu memilih format — cukup pilih berkasnya.

## Cara impor

1. Buka halaman **buat karakter** (bagian karakter lokal).
2. Buka **dialog impor** dan pilih berkas (`.json`, `.png`, atau `.charx`).
3. Sistem mendeteksi format otomatis dan menampilkan **pratinjau**: avatar, nama, jumlah sapaan (termasuk *alternate greetings*), dan jumlah entry book yang ditemukan.
4. Periksa pratinjau dan **konfirmasi**. Tidak ada yang ditulis ke penyimpanan sebelum kamu mengonfirmasi.

## Apa yang terjadi saat disimpan

- **Book di kartu** (`character_book`) dipisah menjadi lorebook tersendiri yang terikat ke karakter itu — otomatis tersambung, dan bisa diedit lewat editor lorebook biasa.
- Field yang tidak dikenal kartu V2/V3 tetap **disimpan apa adanya** di bagian extensions, tidak dibuang diam-diam.
- Avatar yang ukurannya melebihi batas karakter lokal diganti dengan peringatan di pratinjau.

## Keterbatasan

::: warning Format Risu belum didukung
Berkas `.risu`, `.rcc`, dan `.risup` **belum bisa diimpor** — decoder format Risu belum tersedia dan impor langsung ditolak dengan pesan yang jelas.
:::

- **CharX terenkripsi** tidak didukung.
- **PNG tanpa chunk `chara`** ditolak — itu PNG biasa, bukan kartu karakter.
- Kartu **V1** tidak membawa *alternate greetings* maupun book; keduanya diisi kosong dengan peringatan.
- Berkas yang korup ditolak dengan pesan per-format, dan berkas aslimu tetap utuh.

Untuk mengelola karakter buatanmu sendiri setelah impor, lihat [Karakter Buatanmu](/fitur/karakter-buatanmu) dan [Data Karakter](/fitur/data-karakter).

<!-- TODO: screenshot: dialog import -->
