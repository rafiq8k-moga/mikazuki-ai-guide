---
title: Smoothing
---

# Smoothing (`smoothing_factor`)

Smoothing adalah keluarga parameter **local** yang meratakan bentuk distribusi peluang token sebelum sampling. Ada dua key yang bekerja berpasangan: `smoothing_factor` dengan rentang **0 sampai 10**, step **0.01**, default Mikazuki **0 (= off)**; dan `smoothing_curve` dengan rentang **1 sampai 5**, step **0.01**, default **1**.

## Cara Kerja

Teknik ini dipopulerkan lewat implementasi Kalomaze (exllamav2/koboldcpp), berbasis eksponen dari *transformer temperature paper*. Ide dasarnya: terapkan kurva yang **MERATAKAN** bentuk distribusi — peluang kandidat kecil dinaikkan, peluang kandidat besar diturunkan.

Hasilnya dua sisi: variasi jawaban melebar karena kandidat pinggiran jadi hidup kembali, tapi kandidat "gangsir" tetap tidak diberi kesempatan menang karena puncak distribusi tidak hilang — hanya melandai.

- `smoothing_factor` mengatur **kekuatan** efek. Semakin besar, semakin datar distribusinya.
- `smoothing_curve` membentuk **kelengkungan** kurva — bagaimana perataan diterapkan di sepanjang distribusi.

::: info 💡 Analogi cepat
Seperti memencet kurva panas `temperature` jadi landai: puncak tidak menggunduk, lembah ikut terangkat. Kandidat tengah dapat panggung tanpa pemenang digulingkan.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `smoothing_factor` `0` | Default Mikazuki — off. |
| `smoothing_factor` `0.5`–`1.5` | Rentang umum: kreatifitas naik, koherensi aman. |
| `smoothing_factor` `> 3` | Distribusi terlalu datar; jawaban ramai tapi kacau. |
| `smoothing_curve` `1` | Default — bentuk kurva standar. |
| `smoothing_curve` `2`–`3` | Kelengkungan lebih lembut, biasanya dipasangkan dengan factor rendah. |

## Kalau Slider Tidak Berdampak

Smoothing adalah parameter **local-only** — hanya implementasi exllamav2/koboldcpp yang menerapkannya. Provider cloud dan backend lain akan **mengabaikannya diam-diam**: slider bergerak, nilai terkirim, perilaku model tidak berubah.

Untuk efek perataan serupa yang lebih universal, mulai dari [Temperature](../options/temperature); untuk variasi lewat pemotongan dinamis, lihat halaman pendamping seperti [Dynatemp](./dynatemp).

## Lihat Juga

- [Temperature](../options/temperature) — slider dasar yang paling sering dipadukan dengan smoothing.
- [Dynatemp](./dynatemp) — pendekatan lain untuk membentuk kurva panas secara dinamis.
- [Min P](./min-p) — pemotongan ambang dinamis, alternatif menaikkan variasi.
