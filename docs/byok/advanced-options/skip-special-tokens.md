---
title: Skip Special Tokens
---

# Skip Special Tokens (`skip_special_tokens`)

Toggle (default **aktif/true**) yang mengatur apakah token kontrol tokenizer disembunyikan dari teks jawaban yang kamu lihat. Termasuk kategori **Local** — hanya backend lokal yang memprosesnya.

## Cara Kerja

Tokenizer punya token kontrol — BOS/EOS, padding, markup internal — yang bukan teks sebenarnya. Toggle ini mengatur apakah token kontrol yang lolos ke hasil generasi **disembunyikan** dari teks jawaban yang kamu lihat:

- **Aktif**: jawaban bersih, tanpa token kontrol.
- **Mati**: token kontrol mentah ikut muncul — berguna untuk debugging format generasi.

::: info 💡 Analogi cepat
Seperti subtitle film: aktif, kamu hanya melihat dialog; mati, catatan teknik produksinya juga ikut tampil.
:::

## Arti Nilai

| Nilai | Efek |
| --- | --- |
| Aktif (default) | Teks jawaban bersih dari token kontrol. |
| Mati | Token kontrol (mis. `<s>`, `</s>`) muncul di teks — mode debug, bukan mode harian. |

::: tip 🎯 Biarkan aktif
Matikan hanya kalau sedang menyelidiki kenapa format generasi terasa aneh — misalnya ingin memastikan apakah backend mengirim token kontrol ke hasil akhir.
:::

## Kalau Toggle Tidak Berdampak

Toggle ini hanya bekerja di backend **Local**. Backend lain dan semua provider cloud mengabaikannya: toggle dinyalakan, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [BOS & EOS Token](./bos-eos-tokens) — token kontrol yang paling sering muncul di output saat toggle ini mati.
- [OpenAI Compatible](../../providers/openaicompat) — catatan perilaku provider non-native.
