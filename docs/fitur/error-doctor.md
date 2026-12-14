---
title: Error Doctor
---

# Error Doctor

Chat tiba-tiba gagal atau pesan AI berhenti di tengah jalan? **Error Doctor** adalah alat bawaan Mikazuki AI yang menganalisis penyebab error chat dan menjelaskannya dalam bahasa yang bisa dipahami - lengkap dengan saran apa yang bisa kamu lakukan. Tidak perlu menebak arti pesan error teknis sendiri; biarkan Error Doctor yang membacanya.

## Kapan Dipakai

Error Doctor muncul **saat chat gagal**: respon AI terputus, stream error, atau permintaan ke server ditolak. Saat sheet error tampil, cari tombol **"Cari tahu penyebab error ini"** (ikon tanda tanya) di dalamnya - itu pintu masuk Error Doctor.

## Cara Membuka

1. Saat muncul sheet error di chat, tekan tombol **"Cari tahu penyebab error ini"**.
2. Error Doctor mengirim data error untuk dianalisis dan menampilkan hasilnya di jendela **"Diagnosa Error"**.
3. Hasil kurang jelas atau error berulang? Tekan **"Tanya lagi"** untuk meminta diagnosa baru.

<!-- TODO: screenshot: sheet error doctor -->

## Apa yang Dianalisis

Hanya **metadata error** yang dikirim untuk dianalisis, misalnya:

- Teks pesan error dan kodenya (misalnya kode HTTP).
- Mode yang sedang dipakai (free, VIP, atau BYOK), penyedia AI, dan model.
- Sebagian konfigurasi permintaan seperti `temperature` dan `max_tokens`.

**Isi percakapanmu tidak pernah dikirim** - pesan chat kamu tetap di perangkat. Rahasia seperti kunci API (BYOK) juga dihapus secara otomatis di sisi server sebelum data dipakai, jadi tidak ada kunci yang bocor ke mana pun.

## Membaca Hasil Diagnosa

Hasil diagnosa tampil sebagai penjelasan singkat dalam bahasamu, umumnya berisi:

- **Penyebab** - apa yang membuat permintaan gagal (misalnya kuota habis, kunci API salah, model sedang sibuk, atau koneksi terputus).
- **Saran** - langkah yang bisa kamu coba, sesuai jenis errornya:
  - *Kuota / rate limit* → tunggu sebentar, lalu coba kirim ulang pesan.
  - *BYOK: kunci tidak valid* → periksa kembali API key dan model di [Pengaturan](/fitur/pengaturan).
  - *Koneksi terputus* → periksa jaringan, lalu kirim ulang pesan terakhir.
  - *Error server / gateway* → coba beberapa saat lagi; bila berlanjut, laporkan lewat menu Bantuan.

Hasil diagnosa yang sama di-cache sebentar supaya membuka ulang error yang identik tidak mengulang analisis dari nol. Bila layanan diagnosa sedang tidak tersedia, Error Doctor mengakuinya apa adanya dan mengarahkanmu melaporkan error lewat menu **Bantuan**.

::: tip Bawa informasinya saat melapor
Kalau kamu memutuskan melaporkan error ke admin, salin dulu isi diagnosa Error Doctor - pesan error, kode, dan mode yang dipakai. Laporan yang lengkap jauh lebih cepat ditelusuri.
:::
