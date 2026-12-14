---
title: Pencarian Web
---

# Pencarian Web

Model bahasa punya batas pengetahuan: tanggal berhenti latihannya, dan tidak ada akses internet bawaan. Fitur **pencarian web** memberi AI jendela ke internet — ketika pertanyaanmu butuh informasi terkini, AI bisa mencari web dulu sebelum menjawab.

## Cara mengaktifkan

1. Buka chat yang ingin diberi akses pencarian.
2. Nyalakan **toggle pencarian web** di pengaturan chat. Pilihan tersimpan **per chat** di perangkatmu, jadi chat lain tidak ikut berubah.
3. Mulai dari sekarang, AI boleh memanggil alat pencarian web saat memang relevan.

Toggle dalam keadaan mati (default) berarti AI tidak pernah mencari web — balasan murni dari pengetahuannya sendiri.

## Kapan pencarian dipicu

Pencarian tidak dijalankan di setiap balasan. AI memutuskan sendiri, dan cenderung memicunya saat:

- kamu bertanya tentang **peristiwa atau data terkini** yang di luar pengetahuan latihannya,
- kamu minta AI **memeriksa atau mencarikan** sesuatu di internet,
- ia butuh fakta yang tidak yakin untuk menjawab dengan benar.

## Batas dan cadangan

- **Maksimal 2 putaran pencarian per balasan.** Setelah batas itu, AI menyusun jawaban dari apa yang sudah didapat.
- Setiap pencarian punya batas waktu (15 detik).
- **Bila layar pencarian gagal** — timeout, error, atau hasil kosong — AI tetap diberi tahu dan **balasan tetap jalan tanpa hasil web**: ia melanjutkan dari pengetahuannya sendiri atau mencoba ulang dengan kata kunci yang diperbaiki. Chat tidak pernah berhenti hanya karena pencarian gagal.
- Di chat grup, pencarian web tidak tersedia.

::: tip Cek langkah mencari
Saat pencarian berjalan, kamu melihatnya di indikator langkah balasan — lihat [Tahap Berpikir](/fitur/tahap-berpikir). Langkah pencarian bisa dibuka untuk melihat kata kunci yang dipakai.
:::

<!-- TODO: screenshot: langkah mencari -->
