---
title: DO Sample
---

# DO Sample (`do_sample`, `early_stopping`)

Dua kontrol yang paling menentukan "mode decoding" seluruh tab sampler ini: toggle `do_sample` (default **aktif (true)**) dan toggle `early_stopping` (default **mati (false)**). Keduanya mengikuti konvensi backend **Local** (ooba/HF). `do_sample` adalah saklar induk — kalau dia mati, hampir semua parameter lain di bagian ini jadi tidak relevan.

## Cara Kerja

`do_sample` adalah saklar induk antara dua mode decoding:

- **Aktif = sampling** — token dipilih dari distribusi peluang dengan bantuan `temperature`/`top_p`/`top_k`. Inilah mode yang dipakai chat harian.
- **Mati = greedy decoding** — selalu token peluang tertinggi, semua parameter sampling jadi tidak relevan.

`early_stopping` hanya relevan di mode beam search (non-sampling): kalau aktif, generasi berhenti segera saat semua beam menemukan EOS, bukan menunggu beam terbaik selesai.

::: info 💡 Analogi cepat
`do_sample` aktif = lelang bertiket (ada kejutan terkontrol). Mati = selalu pilih pemenang tercepat — jawaban konsisten tapi kaku dan rawan loop.
:::

## Arti Nilai

| Toggle | Nilai | Efek |
| --- | --- | --- |
| `do_sample` | Aktif (default) | Sampling aktif — temperature, top_p, top_k, dan seluruh halaman di bagian ini bekerja. |
| `do_sample` | Mati | Greedy; semua slider sampling diabaikan — jawaban repetitif. |
| `early_stopping` | Mati (default) | Beam search menunggu beam terbaik selesai; output rapi. |
| `early_stopping` | Aktif | Generasi berhenti lebih cepat di beam search; hanya relevan saat sampling mati + backend beam. |

::: tip 🎯 Jangan sentuh
Biarkan `do_sample` aktif. Matikan hanya untuk menguji "apakah masalah ini dari sampling atau dari model".
:::

## Kalau Toggle Tidak Berdampak

Kedua toggle mengikuti konvensi ooba/HF. Provider cloud tidak mengeksposnya secara langsung, tapi punya padanan implisit yang selalu-on (sampling selalu aktif), sehingga mematikan `do_sample` di UI tidak mengubah apa pun di sisi provider. Kalau kamu menyalakan `early_stopping` tanpa mematikan `do_sample`, backend sampling biasa mengabaikannya — itu perilaku normal. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Temperature](../options/temperature) — parameter sampling utama yang bekerja hanya saat `do_sample` aktif.
- [Top K](./top-k) — pemotong kandidat lain yang juga bergantung pada `do_sample`.
