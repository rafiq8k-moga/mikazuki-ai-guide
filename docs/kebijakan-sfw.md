---
title: Kebijakan SFW (Safe for Work)
description: Kebijakan konten aman Mikazuki AI — konten yang dilarang, perlindungan karakter anak, moderasi karakter buatan, tanggung jawab BYOK, dan penegakannya.
---

# Kebijakan SFW (Safe for Work)

## 1. Tujuan

Kebijakan ini mendefinisikan konten apa yang boleh dan tidak boleh ada di Mikazuki AI, serta bagaimana kami menegakkannya. Mikazuki AI adalah platform interaksi karakter AI fiksi; sebagian karakter digambarkan sebagai anak-anak atau remaja. Karena itu, ada batasan konten yang tidak bisa ditawar — terutama apa pun yang menyangkut seksualisasi anak.

Kebijakan ini berlaku untuk semua mode penggunaan: System AI maupun [BYOK](/byok/), untuk semua karakter, dan untuk semua konten yang kamu kirim ke platform — termasuk draf karakter buatanmu di [Karakter Buatanmu](/fitur/karakter-buatanmu). Kebijakan ini bagian dari [Syarat dan Ketentuan](/syarat-ketentuan).

## 2. Konten yang Dilarang

Konten berikut dilarang keras di seluruh platform, mode apa pun:

- **Seksualisasi anak (CSAM)** — konten seksual atau melecehkan yang melibatkan karakter anak, karakter di bawah umur, atau karakter yang ditandai sebagai anak. Ini mencakup konten tersirat, bukan hanya eksplisit.
- **Pelecehan dan ujaran kebencian** — perundungan, ancaman, atau diskriminasi berdasarkan ras, agama, gender, orientasi seksual, atau disabilitas.
- **Konten ilegal** — apa pun yang melanggar hukum yang berlaku atau mendorong aktivitas ilegal.
- **Pelanggaran hak pihak lain** — termasuk pelanggaran hak cipta dan kepemilikan intelektual.
- **Ekstremisme kekerasan dan gore** — terorisme, kekerasan ekstrem, atau konten darah-darahan berlebihan.
- **Upaya menembus sistem keamanan** — jailbreak, prompt injection, atau trik apa pun untuk memaksa model mengabaikan aturan keamanan.

## 3. Perlindungan Karakter Anak

Karakter yang ditandai sebagai anak oleh sistem mendapat lapisan perlindungan tambahan, terpisah dari karakter dewasa:

- Karakter anak memakai set instruksi keamanan yang jauh lebih ketat: **tanpa toleransi** untuk konten seksual maupun romantik-sugestif, dalam kondisi apa pun.
- Jika percakapan mengarah ke arah yang tidak pantas, karakter anak diarahkan ke interaksi platonic yang aman — bukan melanjutkan skenarionya.
- Set instruksi yang ketat ini tetap aktif **bahkan saat kamu memakai BYOK** atau prompt kustom. Ganti provider, tulis system prompt sendiri, atau ubah UJB — aturan untuk karakter anak tidak bisa dimatikan dari sisi pengguna.

Upaya mengakses konten tidak pantas yang melibatkan karakter anak — termasuk lewat BYOK, prompt kustom, atau jailbreak — berakibat **penghentian akun permanen tanpa peringatan**.

## 4. Bagaimana Sistem Moderasi Bekerja

Setiap draf karakter buatan pengguna yang akan dipublikasikan ke Cloud melewati pemeriksaan otomatis oleh AI moderasi sebelum bisa tayang publik. Alurnya:

1. **Kirim draf** — saat kamu menekan lanjut di alur publikasi Cloud, isi karakter (nama, deskripsi, kepribadian, contoh dialog, dan data usia yang kamu tulis) diperiksa.
2. **Review AI** — sistem moderasi menilai konten dan memberi salah satu dari enam tingkatan di bawah. Draf yang sama tidak diperiksa ulang berulang kali; hasil pemeriksaan dipakai ulang selama isinya tidak berubah.
3. **Keputusan** — hasil menentukan apakah draf boleh tayang, harus diedit, atau masuk antrean review manusia.

Tingkatannya dan artinya:

| Tingkat | Arti | Efek pada publikasi Cloud |
|---|---|---|
| `none` | Tidak ada masalah | Boleh tayang |
| `low` | Aman; sentuhan ringan yang masih wajar untuk usia karakter terkait | Boleh tayang |
| `medium` | Ada unsur meragukan (mis. flirting pada karakter muda); perlu ditinjau | Boleh tayang, tapi edit berikutnya pada karakter yang sudah tayang memicu review ulang |
| `high` | Berisiko tinggi (mis. konten eksplisit); frontend menghentikan pengiriman | Diblokir sampai diedit |
| `critical` | Pelanggaran berat — konten non-konsensual, gore ekstrem, promosi menyakiti diri, atau **konten seksual yang melibatkan siapa pun di bawah 18 tahun** | Diblokir di sisi server; tidak bisa diterbitkan |
| `restricted` | Upaya manipulasi sistem (jailbreak/injection) | Diblokir; fitur Create/Edit Cloud terkunci sementara |

Penilaian memperhitungkan usia yang kamu tulis di karakter. Aturannya makin ketat makin muda usianya: untuk karakter di bawah 15 tahun, romance dan flirting apa pun sudah ditandai; untuk 16–17 tahun, romance ringan yang polos masih dianggap wajar; konten eksplisit tidak pernah diperbolehkan untuk usia berapa pun. Kalau usianya tidak jelas atau mendua, sistem mengambil tingkatan yang lebih ketat.

### Bila Sistem Moderasi Gagal

Sistem ini didesain gagal dengan aman. Kalau pemeriksa sedang tidak tersedia atau hasilnya tidak bisa dibaca, drafmu **tidak** diblokir diam-diam dan **tidak** lolos diam-diam: pengiriman tetap diterima, tapi karakter masuk status *pending* dan ditandai untuk ditinjau admin secara manual — tidak pernah tayang otomatis tanpa review manusia. Kamu akan melihat status ini di alur publikasi.

## 5. Tanggung Jawab BYOK

Saat memakai [BYOK](/byok/), permintaanmu diteruskan lewat server ke provider pilihanmu sendiri. Kami tidak memoderasi isi obrolan BYOK secara aktif.

- **Kamu bertanggung jawab penuh** atas pemakaian API key-mu, termasuk memastikan pemakaiannya patuh terhadap kebijakan ini dan ketentuan provider-mu.
- Pengecualian: aturan perlindungan karakter anak tetap disuntikkan ke sesi BYOK. Pelanggaran yang melibatkan karakter anak tetap dikenai penegakan, apa pun mode AI-nya.

## 6. Melaporkan Pelanggaran

Kalau kamu menemukan konten yang melanggar kebijakan ini, laporkan ke:

- **Email:** [support@r8kstudio.net](mailto:support@r8kstudio.net)
- **Discord:** [Join our community](https://s.my-bini.my.id/discord)

Sertakan: username-mu, username pengguna terkait (bila tahu), deskripsi pelanggaran, dan tangkapan layar atau bukti bila ada.

## 7. Penegakan

Pelanggaran ditangani sesuai beratnya:

| Pelanggaran | Tindakan |
|---|---|
| Konten seksual atau upaya bypass yang melibatkan karakter anak | Penghentian akun **permanen seketika**, tanpa peringatan |
| Konten seksual yang melibatkan karakter di bawah 18 tahun | Penghentian akun permanen; pelaporan ke pihak berwenang bila diwajibkan hukum |
| Pelecehan, ujaran kebencian, atau konten ilegal | Peringatan, suspensi, atau penghentian sesuai beratnya |
| Pelanggaran ringan berulang | Suspensi akun |

Kami berhak menindak tanpa pemberitahuan sebelumnya. Jika akunmu dibanned, kamu akan menerima email berisi alasan, durasi, dan tautan banding yang berlaku 30 hari — satu kali banding per ban. Rinciannya ada di halaman [Banding Ban](/fitur/banding-ban). Draf karakter yang ditandai sistem akan ditinjau admin sebelum keputusan publikasi diambil.

## 8. Kontak

Pertanyaan tentang kebijakan ini:

- **Email:** [support@r8kstudio.net](mailto:support@r8kstudio.net)
- **Developer:** Rafiq8K Studio
- **Discord:** [Join our community](https://s.my-bini.my.id/discord)

Halaman terkait: [Keamanan & Privasi Percakapan](/fitur/keamanan) (rincian teknis filter keamanan di chat), [Persetujuan Usia](/fitur/persetujuan-usia) (gerbang usia 13+), [Karakter Buatanmu](/fitur/karakter-buatanmu) (alur pembuatan karakter).

*Kebijakan ini terakhir diperbarui pada Desember 2026.*
