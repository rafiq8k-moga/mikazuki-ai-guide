---
title: Token Healing
---

# Token Healing (`token_healing`)

Token Healing adalah toggle (default **aktif/true**) yang merapikan batas antara prompt kamu dan generasi model di tingkat tokenizer. Termasuk kategori **Local** — hanya backend lokal (keluarga exllamav2/ooba) yang memprosesnya.

## Cara Kerja

Tokenizer kadang "membelah" kata di batas antara prompt kamu dan generasi. Contoh: prompt diakhiri `http`, lalu tokenizer generasi mulai dengan token yang mengandung `://` — hasilnya teks aneh seperti `http:://`. Contoh lain: tanda kutip penutup prompt yang "menempel" ke kata pertama jawaban.

Token healing bekerja seperti ini:

1. Beberapa token terakhir prompt dimundurkan (di-undo).
2. Batas prompt/generasi di-generate ulang secara alami, seolah teks utuh dari awal.

::: info 💡 Analogi cepat
Seperti menempel dua potong kain: tanpa healing, jahitan terlihat; healing menyulam ulang sambungan supaya polanya nyambung.
:::

## Arti Nilai

| Nilai | Efek |
| --- | --- |
| Aktif (default) | Batas prompt/generasi dirapikan otomatis; aman untuk semua kasus. |
| Mati | Generasi mulai persis dari token terakhir prompt; jarang perlu, kecuali eksperimen tokenizer. |

::: tip 🎯 Biarkan aktif
Efek paling terlihat ada di prompt yang diakhiri string parsial — URL yang setengah jadi, tanda kutip, atau potongan kode. Toggle ini tidak merugikan kasus lain, jadi tidak ada alasan mematikannya di penggunaan harian.
:::

## Kalau Toggle Tidak Berdampak

Token healing hanya bekerja di backend **Local** (keluarga exllamav2/ooba). Backend lain dan semua provider cloud mengabaikannya: toggle dinyalakan, nilai terkirim, perilaku model tidak berubah. Cek dokumentasi backend kamu, atau lihat halaman [OpenAI Compatible](../../providers/openaicompat) untuk catatan perilaku endpoint non-native.

## Lihat Juga

- [BOS & EOS Token](./bos-eos-tokens) — toggle token-level lain yang juga hanya berlaku di backend Local.
- [OpenAI Compatible](../../providers/openaicompat) — catatan perilaku provider non-native.
