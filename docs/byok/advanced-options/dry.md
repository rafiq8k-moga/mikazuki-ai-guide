---
title: DRY
---

# DRY (`dry_multiplier`, `dry_base`, `dry_allowed_length`, `dry_sequence_breakers`)

DRY (Don't Repeat Yourself) mendeteksi **pola pengulangan** — urutan token yang sudah muncul berulang di riwayat — lalu menghukum kelanjutan yang cocok dengan pola itu. Empat key-nya:

- `dry_multiplier` — rentang **0–1**, step **0.01**, default **0** (rekomendasi komunitas 0.8)
- `dry_base` — rentang **0–6**, step **0.01**, default **0** (rekomendasi 1.75)
- `dry_allowed_length` — rentang **0–10**, step **1**, default **0** (rekomendasi 2)
- `dry_sequence_breakers` — list, default `[]`

Bedanya dengan `repetition_penalty`/`frequency_penalty` yang menghukum kata individual: DRY menghukum POLA — frasa, struktur kalimat, formula dialog. Semuanya termasuk kategori **Local**.

## Cara Kerja

Saat generasi berjalan (menurut penjelasan kalomaze dan wiki KoboldCpp):

1. DRY mencari sekuens terpanjang yang cocok dengan teks sebelumnya.
2. Makin panjang kecocokan, makin besar hukumannya — eksponensial, dikendalikan `dry_base`.
3. `dry_allowed_length` = berapa token kecocokan yang DIBIARKAN lewat sebelum hukuman mulai (2 = pengulangan pendek wajar masih boleh).
4. `dry_sequence_breakers` = string pemisah (mis. `"###"`, `"\n\n"`, tanda kutip) yang memutus pencocokan pola — penting agar DRY tidak menghukum struktur percakapan yang memang harus berulang (nama karakter, format dialog).

::: info 💡 Analogi cepat
`repetition_penalty` itu menghukum setiap kata yang bunyi sama; DRY itu menghukum "lagu" — melodi frasa yang mulai terdengar untuk ketiga kalinya.
:::

## Arti Angka

| Nilai | Efek |
| --- | --- |
| `dry_multiplier` `0` | Default Mikazuki — DRY off. |
| `dry_multiplier` `0.8` | Rekomendasi komunitas; efek jelas tanpa merusak gaya. |
| `dry_base` `1.75` | Rekomendasi komunitas — kelengkungan kurva hukuman. |
| `dry_allowed_length` `2` | Rekomendasi komunitas; pengulangan 2 token masih diampuni. |
| `dry_allowed_length` `0` | Default UI — hukuman mulai dari kecocokan pertama; terlalu galak untuk chat. |
| `dry_sequence_breakers` `[]` | Default — tidak ada pemutus; tambahkan `"\n\n"` dan tanda kutip saat mengaktifkan. |

Kapan layak disentuh: saat jawaban mulai "berdengung" — struktur kalimat yang sama berulang meski katanya beda. Turunkan/naikkan `dry_multiplier` dulu; tiga field lain jarang perlu digeser dari rekomendasi.

::: tip 🎯 Preset komunitas siap pakai
Multiplier 0.8, base 1.75, allowed_length 2, breakers `["\n\n", "\"", "###"]`. Biarkan `repetition_penalty` di default 1.1 panel dasar; DRY menggantikan perannya untuk kasus pola.
:::

## Kalau Slider Tidak Berdampak

DRY adalah parameter Local-only: dikirim sebagai field DRY yang hanya dibaca koboldcpp/ooba/tabby/llama.cpp tertentu. Backend atau provider lain mengabaikannya diam-diam — nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [Repetition Penalty](../options/repetition-penalty) — hukuman kata individual yang DRY gantikan untuk kasus pola.
- [Frequency Penalty](../options/frequency-penalty) — pasangan `repetition_penalty` di panel dasar.
