---
title: Tips Power User
---

# Tips Power User

Sudah nyaman dengan dasar-dasarnya? Halaman ini berisi fitur-fitur pengaturan lanjutan yang sering dilewatkan — semuanya tersedia untuk semua pengguna kecuali disebutkan lain.

## Regex scripts: ubah tampilan pesan

**Regex scripts** memungkinkan kamu mengubah **tampilan** pesan dengan pola regex — misalnya menyembunyikan tag, menambah gaya, atau memformat ulang teks tertentu.

Yang penting dipahami: regex script **hanya memengaruhi tampilan**. Balasan aslinya tetap tersimpan utuh — kalau scriptnya kamu matikan, teks asli langsung terlihat kembali. Tidak ada data yang benar-benar diubah atau hilang.

## Opsi format prompt di Pengaturan → Engine

Di **Pengaturan → Engine** kamu menemukan opsi **format prompt** — cara pesanmu disusun sebelum dikirim ke model. Kalau kamu datang dari SillyTavern, opsi-opsi ini memberi **paritas gaya**: kamu bisa meniru susunan prompt yang sama seperti di sana, sehingga karakter yang sama berperilaku konsisten di kedua aplikasi.

Bagi pengguna baru: biarkan bawaannya dulu — opsi ini paling berguna kalau kamu sudah paham cara kerja prompt karakter.

## System note: aturan permanen, maksimal 1000 karakter

**[System note](/fitur/persona-system-note)** adalah instruksi yang selalu ikut di setiap prompt. Gunakan untuk **aturan yang harus selalu aktif**: gaya narasi, aturan dunia, format keluaran, larangan tertentu.

- Batasnya **1000 karakter** — singkat dan tegas bekerja lebih baik daripada panjang dan melebar.
- Bedakan dengan **persona**: persona menjelaskan *siapa* karakternya, system note mengatur *bagaimana* cerita berjalan. Aturan yang hanya berlaku untuk satu chat bisa ditulis di system note per-chat, bukan di persona global.
- Pengetahuan fakta (daftar tempat, item, sejarah dunia) lebih cocok di **[lorebook](/fitur/data-karakter)**, yang hanya dimuat saat relevan.

## Persona global vs per-chat

**Persona global** berlaku di semua chat — identitasmu sebagai pengguna (nama, gaya bicara, latar). **Persona per-chat** menimpanya hanya di satu percakapan, berguna saat satu karakter perlu konteks berbeda.

## Makro `{{user}}` dan `{{char}}`

Di persona, deskripsi karakter, dan system note, kamu bisa memakai makro:

- `{{user}}` — otomatis diganti dengan namamu.
- `{{char}}` — otomatis diganti dengan nama karakter.

Contoh: tulis `{{char}} selalu menyapa {{user}} dengan penuh semangat` dan aplikasi menggantinya secara otomatis saat prompt disusun. Pakai makro alih-alih menulis nama langsung — definisimu tetap benar meski nanti ganti nama atau pakai karakter lain.

## Ringkasan perjalanan otomatis

Satu lagi yang wajib kamu tahu sebagai power user: kamu tidak perlu mengelola ingatan jangka panjang secara manual. Sistem meringkas perjalanan chatmu ke **[Peristiwa Lampau](/fitur/memori-dan-ringkasan)** secara otomatis di server — dan kamu tetap bisa mengedit atau meresetnya dari sana.
