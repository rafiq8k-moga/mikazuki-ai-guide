---
title: ETA & Epsilon Cutoff
---

# ETA & Epsilon Cutoff (`eta_cutoff`, `epsilon_cutoff`)

Dua parameter **local** (didukung Aphrodite/llama.cpp) yang memotong kandidat berdasarkan peluang mentah absolut: `eta_cutoff` dengan rentang **0 sampai 20**, step **0.0001**, default Mikazuki **0 (= off)**; dan `epsilon_cutoff` dengan rentang **0 sampai 9**, step **0.0001**, default **0**.

## Cara Kerja

Keduanya berasal dari paper *pelengkap sampling* — dua fungsi ilmiah yang bekerja di level peluang mentah, bukan rasio atau massa kumulatif.

- `epsilon_cutoff`: buang kandidat dengan peluang absolut di bawah nilai **ε**. Garis potong tetap.
- `eta_cutoff`: versi **adaptif** — ambang ε bergerak mengikuti entropi distribusi. Distribusi yang yakin → ambang kecil. Distribusi yang datar → ambang naik.

Satuan step **0.0001** dipilih karena keduanya bekerja pada peluang mentah yang sangat kecil — perbedaan di digit keempat memang signifikan pada skala ini.

::: info 💡 Analogi cepat
Epsilon = garis potong tetap super tipis, dipasang di posisi yang sama terus. Eta = garis yang membaca "keramaian lomba" dulu, lalu menentukan garisnya sendiri sesuai suasana.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `0` | Default Mikazuki — keduanya off. |
| `epsilon_cutoff` `0.0002`–`0.0005` | Nilai paper yang direkomendasikan; buang gangsir paling ekstrem saja. |
| `eta_cutoff` `0.00003`–`0.00006` | Nilai paper; efek ringan adaptif terhadap entropi. |

Kapan layak disentuh? Hampir tidak pernah — ini parameter riset. Kalau tujuannya "buang gangsir", [Min P](./min-p) lebih mudah dibaca karena ambangnya berskala relatif terhadap token teratas.

::: tip 🎯 Biarkan 0
Default 0 berarti keduanya tidak dikirim. Nilai-nilai paper hanya relevan untuk pengguna backend Aphrodite/llama.cpp yang tahu persis apa yang mereka setel — untuk kebutuhan roleplay harian, tidak ada yang hilang dengan membiarkannya 0.
:::

## Kalau Slider Tidak Berdampak

Keduanya **local-only** dan hanya didukung subset backend (Aphrodite/llama.cpp). Backend lain mengabaikannya diam-diam: slider bergerak, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu sebelum menaruh nilai di sini.

## Lihat Juga

- [Min P](./min-p) — pemotongan ambang dinamis yang jauh lebih mudah dibaca.
- [Top A](./top-a) — pemotongan berbasis kuadrat peluang token teratas, keluarga yang sama.
