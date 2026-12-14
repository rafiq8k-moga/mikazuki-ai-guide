---
title: Persetujuan Usia
---

# Persetujuan Usia

Mikazuki AI ditujukan untuk pengguna berusia **13 tahun ke atas**. Karena itu, setiap akun wajib melewati satu halaman persetujuan usia: kamu mengisi **tanggal lahir** dan mencentang pernyataan **"Saya menyatakan berusia 13 tahun atau lebih"** sebelum bisa menggunakan fitur utama aplikasi. Halaman ini menjelaskan kapan prompt itu muncul, apa yang terjadi bila kamu tidak memenuhinya, dan bagaimana mengubah data usiamu kemudian.

## Kapan Prompt Muncul

Prompt persetujuan muncul **setelah proses setup selesai** - tepatnya, pada kunjungan pertama ke aplikasi setelah akunmu dibuat, sebelum kamu bisa masuk ke Dashboard atau chat. Bila kamu belum memberikan persetujuan, semua halaman utama otomatis mengarahkanmu ke halaman **"Usia & Persetujuan"** (`/consent`) sampai kamu mengisinya.

Yang kamu isi di sana:

1. **Tanggal lahir** - harus tanggal yang valid.
2. **Checkbox persetujuan** - konfirmasi bahwa kamu berusia 13 tahun atau lebih.

Setelah dikirim, kamu langsung dibawa ke Dashboard dan aplikasi terbuka penuh.

<!-- TODO: screenshot: halaman consent -->

## Bila Usia di Bawah 13 Tahun

Server memverifikasi tanggal lahir yang kamu masukkan. Bila hasil hitungannya kamu masih di bawah 13 tahun, persetujuan **ditolak** dan kamu tidak bisa melanjutkan - pesan yang tampil adalah *"Kamu harus berusia minimal 13 tahun untuk menggunakan Mikazuki AI."*

Untuk penggunaan lewat API atau klien non-browser, penolakan yang sama dikirim sebagai respons dengan kode **HTTP 428** (`needs_consent`) - artinya server menolak memproses permintaan sampai persetujuan usia diberikan. Fitur generasi AI memang terkunci tanpa persetujuan; ini berlaku untuk semua akun, tanpa kecuali.

## Mengubah Kesimpulan Usia

Tertukar tanggal lahir atau salah ketik? Buka **Pengaturan**, temukan bagian data akun, dan perbarui tanggal lahirmu di sana. Perubahan disimpan di server, jadi setelanmu mengikuti akun - bukan perangkat - dan tetap berlaku saat kamu masuk dari perangkat lain.

::: warning Kejujuran usia adalah tanggung jawabmu
Mikazuki AI tidak bisa memverifikasi tanggal lahir secara independen - sistem percaya apa yang kamu isikan. Memberikan usia palsu untuk melewati gerbang ini melanggar Syarat & Ketentuan dan dapat berakibat pada pemblokiran akun. Isilah dengan jujur.
:::
