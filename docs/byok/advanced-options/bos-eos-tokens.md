---
title: BOS & EOS Token
---

# BOS & EOS Token (`add_bos_token`, `ban_eos_token`)

Dua toggle token-level di kategori **Local**: `add_bos_token` (default **aktif/true**) mengatur apakah token pembuka ditempel di depan prompt, dan `ban_eos_token` (default **mati/false**) mengatur apakah model dilarang menutup jawaban sendiri. Hanya backend lokal yang memprosesnya.

## Cara Kerja

- **BOS (begin-of-sequence)** = token pembuka yang memberi tahu model "di sini teks dimulai". Hampir semua model dilatih mengharapkannya di depan setiap input.
- **EOS (end-of-sequence)** = token penutup. Model me-nebaknya saat merasa "selesai", dan backend menghentikan generasi begitu EOS muncul.

`add_bos_token` mengatur apakah BOS ditempel di depan prompt. `ban_eos_token` **melarang** model menghasilkan EOS — jawaban tidak akan berhenti "di tengah napas" sendiri. Risikonya: karena titik selesai alami dilanggar, jawaban bisa berjalan terus sampai batas `max_tokens`.

::: info 💡 Analogi cepat
BOS = bunyi bel pembuka yang model dilatih mendengar; EOS = bel penutup — kalau belnya dilarang, orkestra terus main.
:::

## Arti Nilai

| Toggle | Nilai | Efek |
| --- | --- | --- |
| `add_bos_token` | Aktif (default) | Prompt diberi token pembuka; perilaku sesuai pelatihan model. |
| `add_bos_token` | Mati | BOS tidak dikirim; sebagian model menurun kualitasnya — tidak disarankan tanpa alasan. |
| `ban_eos_token` | Mati (default) | Model boleh menutup jawaban sendiri; perilaku normal. |
| `ban_eos_token` | Aktif | EOS dilarang; berguna untuk memaksa jawaban panjang, tapi generasi bisa berjalan melewati titik selesai alami. |

::: tip 🎯 Biarkan keduanya di default
Ban EOS hanya untuk kasus "model menutup percakapan terlalu cepat" — dan pasangkan dengan perhatian ke [Max Tokens](../options/max-tokens), karena jawaban yang tak berhenti sendiri akan berhenti di batas token kamu.
:::

## Kalau Toggle Tidak Berdampak

Kedua toggle hanya bekerja di backend **Local**. Backend lain dan semua provider cloud mengabaikannya: toggle dinyalakan, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Skip Special Tokens](./skip-special-tokens) — mengatur apakah token kontrol seperti BOS/EOS tampil di teks jawaban.
- [Max Tokens](../options/max-tokens) — batas tempat generasi berhenti saat EOS dilarang.
