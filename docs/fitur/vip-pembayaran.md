---
title: VIP & Pembayaran
---

# VIP & Pembayaran

Mikazuki AI bisa dipakai gratis selamanya, dan status **VIP** membuka pengalaman yang lebih lengkap. Perbedaan paling terasa ada di "jalur" AI yang kamu pakai: pengguna gratis berbagi pool AI yang ramai sehingga respon kadang terasa lama, sementara pengguna VIP diarahkan ke pool AI yang lebih cepat dan responsif. VIP juga membuka fitur tambahan seperti **Group Chat**, **Kirim Foto** di chat, **Memori Global**, **Pencarian web dengan AI**, dan **Tanpa Iklan**.

> Halaman [VIP & Backup](/fitur/membership-backup) membahas sisi fitur Cadangan Cloud; halaman ini fokus pada pembelian VIP dan kode redeem.

## Pilihan Paket

Semua paket membuka fitur VIP yang sama - yang membedakan hanya durasinya. Pilihannya ada di halaman **Keanggotaan** (`/membership`):

| Paket | Durasi | Harga |
| --- | --- | --- |
| Harian | 1 hari | Rp5.000 |
| Mingguan *(Terbaik)* | 7 hari | Rp35.000 |
| Bulanan | 30 hari | Rp125.000 |
| Tahunan | 365 hari | Rp1.500.000 |

Bagi pengguna di luar Indonesia, harga ditampilkan dalam mata uang wilayahmu secara otomatis (misalnya USD untuk kartu internasional). Meski begitu, versi USD juga dibulatkan rapi: **$1 / $5 / $20 / $200** mengikuti urutan paket di atas.

Paket **Mingguan** diberi badge **"Terbaik"** dan menjadi pilihan bawaan di halaman Keanggotaan.

## Cara Membeli VIP

1. Buka halaman **Keanggotaan** dari aplikasi.
2. Pilih paket durasi yang kamu inginkan, lalu tekan **"Lanjut ke Pembayaran"**.
3. Kamu dibawa ke halaman **Checkout** yang merangkum pesanan: paket, durasi, total, dan status **"Menunggu pembayaran"**.
4. Centang persetujuan ketentuan layanan, lalu tekan **"Bayar"**. Kamu diarahkan ke gerbang pembayaran (hosted checkout) dengan pilihan metode: **KaseraPay (QRIS & VA)** atau **Kartu Internasional**.
5. Selesaikan pembayaran sebelum batas waktu - halaman checkout menampilkan **countdown** ("Bayar dalam") dan sesi bayar berlaku sekitar 60 menit.
6. Kembali ke halaman checkout dan tekan **"Cek Pembayaran"** - status pesanan diperiksa otomatis. Begitu lunas, muncul halaman **"Pembayaran berhasil"** dan VIP-mu aktif sampai tanggal yang tertera (`vip_expires_at`).

<!-- TODO: screenshot: halaman membership -->
<!-- TODO: screenshot: halaman checkout -->

Beberapa hal yang berguna diketahui:

- **Bila halaman checkout tertutup**, buka lagi halaman checkout yang sama dari aplikasi - ada tombol **"Lanjutkan Pembayaran"** untuk melanjutkan sesi bayar yang tersimpan, tanpa membuat pesanan baru.
- **Pesanan kedaluwarsa** tidak bisa dibayar lagi; tombol **"Beli Lagi"** membuat pesanan baru.
- **Kegagalan membuka gerbang bayar** (misalnya gateway sedang tidak tersedia) tidak membatalkan pesananmu - pesanan tetap menunggu dan bisa dicoba lagi.

::: warning Pembayaran lewat Account Center sudah tidak berlaku
Sejak 18 November 2026, pembayaran VIP **tidak lagi** diproses melalui Mikazuki Account Center. Semua pembelian VIP kini dilakukan langsung dari aplikasi melalui halaman Checkout seperti dijelaskan di atas. Panduan lama yang mengarahkan ke Account Center sudah kedaluwarsa.
:::

## Kode Redeem

Punya kode redeem? Di bagian bawah halaman Keanggotaan ada kartu **"Punya kode redeem?"**. Masukkan kode (format `MK-XXXX-XXXX-XXXX`), tekan **"Tukar kode"**, dan masa aktif VIP-mu bertambah sesuai nilai kode - tanggal berakhirnya VIP diperbarui otomatis dan ditampilkan setelah berhasil.

Perlu diingat:

- **Satu kode hanya bisa ditukar satu kali per akun.**
- Aplikasi otomatis mengubah huruf jadi kapital dan membuang spasi; perbaikan kecil atas huruf yang tertukar juga dilakukan di server.
- Akun yang sedang dibekukan (banned) tidak bisa menukar kode sampai bekunya berakhir.
- Kode tidak bisa dipakai untuk memperpanjang masa aktif yang sudah lewat secara retroaktif - cukup tukar kapan saja selama kamu ingin VIP aktif.
