---
title: Temperature Last
---

# Temperature Last (`temperature_last`)

Toggle yang mengatur **urutan eksekusi** temperature dalam rantai sampler backend. Default **mati (false)**. Termasuk kategori **Local** — hanya backend ooba/tabby yang memprosesnya.

## Cara Kerja

Rantai sampler punya URUTAN. Default: temperature dieksekusi lebih dulu, lalu pemotong-pemotong (`top_p`, `top_k`, `min_p`, dst.). Saat toggle diaktifkan, temperature dipindah ke **AKHIR** rantai.

Efek praktis: pemotongan terjadi pada distribusi MENTAH (angka peluang asli model), dan temperature baru meremix hasil potongan — kontrol masing-masing jadi lebih murni dan prediktabel. Kombinasi ini populer di komunitas untuk mendamaikan `top_p` rendah dengan temperature tinggi.

::: info 💡 Analogi cepat
Di urutan default, temperature menggarami sup dulu lalu disaring; temperature-last menyaring dulu, menggarami kemudian — rasa garamnya tidak ikut terbuang saringan.
:::

## Arti Nilai

| Nilai | Efek |
| --- | --- |
| Mati (default) | Urutan sampler standar backend; perilaku seperti dokumentasi umum. |
| Aktif | Temperature dieksekusi setelah top_p/top_k/min_p; kombinasi potong-remix lebih prediktabel. |

::: tip 🎯 Relevan hanya untuk pemakai slider potongan
Toggle ini relevan hanya kalau kamu aktif memakai slider potongan (min_p/top_p). Kalau semuanya masih default, efeknya tidak terlihat.
:::

## Kalau Toggle Tidak Berdampak

Toggle ini Local-only: hanya ooba/tabby yang memprosesnya. Backend lain mengabaikannya — toggle dinyalakan, nilai terkirim, perilaku model tidak berubah. Provider cloud juga tidak punya padanannya. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Temperature](../options/temperature) — parameter yang urutannya diatur oleh toggle ini.
- [Top P](../options/top-p) — pemotong yang paling sering dikombinasikan dengan temperature-last.
- [Min P](./min-p) — pemotong lain yang terdampak urutan eksekusi.
