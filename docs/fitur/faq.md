---
title: FAQ
---

# FAQ — Pertanyaan yang Sering Diajukan

Kumpulan jawaban singkat untuk masalah yang paling sering ditanyakan. Kalau jawabanmu tidak ada di sini, coba halaman fitur terkait — setiap pertanyaan punya tautannya.

## Chat hilang setelah ganti browser atau perangkat

Chatmu tersimpan **di perangkat** (IndexedDB browser), bukan di server — jadi chat yang ada di satu browser tidak otomatis muncul di browser lain. Solusinya: aktifkan **backup** lalu pulihkan di perangkat baru. Detail lengkap di [VIP & Backup](/fitur/membership-backup).

## Penyimpanan penuh (QuotaExceededError)

Browser membatasi ukuran IndexedDB per situs. Kalau muncul `QuotaExceededError`, artinya kuota penyimpanan lokal sudah penuh. Solusinya:

1. Hapus chat lama yang tidak lagi kamu perlukan.
2. Atau jalankan **backup** dulu, lalu bersihkan data lama.

## Balasan berhenti di tengah

Streaming kadang terputus di tengah jalan — koneksi berubah, server sibuk, atau provider bermasalah. Coba **regenerasi** pesan itu dulu. Kalau terus terjadi, biarkan [Error Doctor](/fitur/error-doctor) menganalisis — ia menampilkan metadata error dan saran perbaikan, tanpa membaca isi chatmu.

## Bagaimana cara ganti mode gelap/terang?

Buka **Pengaturan → Tampilan**. Kamu bisa memilih gelap, terang, atau mengikuti tema sistem. Opsi tampilan lain (ukuran teks, terjemahan otomatis) ada di halaman yang sama — lihat [Terjemahan & Tampilan](/fitur/terjemahan-tampilan).

## Bagaimana cara mengganti bahasa aplikasi?

Buka **Pengaturan**, lalu pilih bahasa di bagian pengaturan aplikasi. Bahasa dokumen panduan ini bisa diganti lewat tautan bahasa di navigasi atas.

## Kenapa ada langkah "berpikir" sebelum balasan?

Model AI tertentu menampilkan proses penalarannya (reasoning) sebelum menjawab — itu fitur, bukan macet. Kamu bisa membukanya, melipatnya, atau menyembunyikannya. Penjelasan lengkap di [Tahap Berpikir](/fitur/tahap-berpikir).

## Kenapa Group Chat dan upload foto terkunci?

Keduanya adalah fitur **VIP**. Group chat butuh sumber daya server lebih besar, dan upload foto punya batas 5 MB untuk pengguna VIP. Cara berlangganan dan harganya ada di [VIP & Pembayaran](/fitur/vip-pembayaran) — mulai dari Rp5.000/hari.

## Kenapa saya diminta konfirmasi usia?

Mikazuki AI mengatur akses konten 18+ dengan gerbang persetujuan usia. Kamu harus mengonfirmasi bahwa kamu berusia **13 tahun atau lebih**; tanpa konfirmasi, chat diblokir dengan error `428 needs_consent`. Aturan lengkap dan cara menyelesaikannya di [Persetujuan Usia](/fitur/persetujuan-usia).

## Chat saya dibaca siapa?

Isi chat tersimpan di perangkatmu dan tidak dibaca oleh siapa pun. Proses di server hanya bekerja dengan metadata (misalnya [Error Doctor](/fitur/error-doctor) dan ringkasan otomatis). Rinciannya di [Keamanan](/fitur/keamanan).
