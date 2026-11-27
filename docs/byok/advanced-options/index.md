---
title: Opsi Parameter Lanjutan
---

# Opsi Parameter Lanjutan

Tab **Samplers & Toggles** di pengaturan engine (`/settings/engine`) menyimpan kumpulan parameter sampling lanjutan yang diwarisi dari ekosistem *local LLM* (koboldcpp, oobabooga, llama.cpp, Aphrodite, tabbyAPI). Semua parameternya off (atau netral) secara default — artinya kamu bisa mengeksplorasi tanpa merusak perilaku chat yang sudah berjalan.

Dua kelompok besar:

- **Universal** — diterima hampir semua provider, termasuk endpoint OpenAI-compatible di cloud. Hanya dua parameter: `min_p` dan `top_k`.
- **Local** — hanya diproses backend tertentu (koboldcpp / ooba / llamacpp / Aphrodite / tabby). Provider cloud umumnya mengabaikan atau menolak parameter ini, jadi fungsinya sebagai "simpanan" saat kamu pindah ke model lokal.

| # | Parameter | Keys | Rentang | Default | One-liner |
| --- | --- | --- | --- | --- | --- |
| 1 | [`Min P`](./min-p) | `min_p` | 0-1 | 0 | Ambang dinamis proporsional peluang token teratas |
| 2 | [`Top K`](./top-k) | `top_k` | 0-100 | 0 (= off) | Batasi kandidat ke K kata teratas |
| 3 | [`Top A`](./top-a) | `top_a` | 0-1 | 0 (= off) | Potong kandidat di atas A×peluang teratas kuadrat |
| 4 | [`Typical P`](./typical-p) | `typical_p` | 0-1 | 1 (= off) | Filter kandidat yang peluangnya "terlalu biasa" |
| 5 | [`Tail Free Sampling`](./tail-free-sampling) | `tail_free_sampling` | 0-1 | 1 (= off) | Buang "ekor" distribusi setelah dataran kedua |
| 6 | [`Smoothing`](./smoothing) | `smoothing_factor`, `smoothing_curve` | 0-10 / 1-5 | 0 / 1 | Ratakan kurva peluang token agar kreatif tapi tetap masuk akal |
| 7 | [`ETA & Epsilon Cutoff`](./cutoffs) | `eta_cutoff`, `epsilon_cutoff` | 0-20 / 0-9 | 0 / 0 | Dua cara ilmiah membuang kandidat peluang rendah |
| 8 | [`Penalty Alpha`](./penalty-alpha) | `penalty_alpha` | 0-5 | 0 | Contrastive search: seimbangkan eksplorasi vs tetap di jalur |
| 9 | [`Mirostat`](./mirostat) | `mirostat`, `mirostat_tau`, `mirostat_eta` | off/on | off | Kontrol "kejutan" jawaban secara otomatis dengan umpan balik |
| 10 | [`DRY`](./dry) | `dry_multiplier`, `dry_base`, `dry_allowed_length`, `dry_sequence_breakers` | 0-1 / 0-6 / 0-10 / list | 0 / 0 / 0 / `[]` | Anti-repetisi yang menghukum pola, bukan kata |
| 11 | [`XTC`](./xtc) | `xtc_threshold`, `xtc_probability` | 0-1 / 0-1 | 0 / 0 | Buang token ter-likely agar model mengambil rute tak terduga |
| 12 | [`DynaTemp`](./dynatemp) | `dynatemp_range`, `dynatemp_exponent` | 0-20 / 0-20 | 0 / 1 | Temperature yang bergetar di sekitar nilainya |
| 13 | [`Token Healing`](./token-healing) | `token_healing` | on/off | Aktif | Perbaiki token yang "terbelah" di batas prompt/generasi |
| 14 | [`BOS & EOS Token`](./bos-eos-tokens) | `add_bos_token`, `ban_eos_token` | on/off | Aktif / Mati | Kontrol token pembuka dan penutup generasi |
| 15 | [`Skip Special Tokens`](./skip-special-tokens) | `skip_special_tokens` | on/off | Aktif | Sembunyikan token kontrol dari teks jawaban |
| 16 | [`DO Sample`](./do-sample) | `do_sample`, `early_stopping` | on/off | Aktif / Mati | Saklar induk sampling + berhenti dini beam search |
| 17 | [`Temperature Last`](./temperature-last) | `temperature_last` | on/off | Mati | Pindahkan temperature ke akhir rantai sampler |
| 18 | [`CFG Scale & Negative Prompt`](./cfg) | `cfg_scale`, `negative_prompt` | 1-3 / 4000 char | 1 / (kosong) | Arahkan jawaban menjauhi deskripsi negatif |

::: tip 🎯 Mulai dari mana
Kamu hampir tidak pernah butuh 18 parameter ini sekaligus. Untuk roleplay sehari-hari, tiga yang paling sering memberi efek nyata adalah [Min P](./min-p), [Top K](./top-k), dan [Frequency Penalty](../options/frequency-penalty) di panel dasar. Selebihnya: biarkan di default sampai kamu punya alasan spesifik.
:::

## Nilai default tidak dikirim

Parameter yang kamu biarkan di nilai default **tidak dikirim** dalam request sama sekali (no-op drop). Artinya provider yang tidak mengenal parameter lanjutan tidak melihatnya — tidak ada yang bocor, tidak ada yang ditolak. Begitu kamu menggeser slider dari default, nilai itu baru ikut payload.
