---
title: Lorebook
---

# Lorebook

Lorebook (buku cerita / buku memori) adalah kumpulan catatan bernama yang **hanya dikirim ke model saat kata kuncinya muncul** di percakapan. Kamu menulis catatan sekali, memberinya sekumpulan keywords, dan sisanya sistem yang mengatur: begitu kata kunci itu muncul di chat, catatanmu ikut masuk ke prompt; kalau tidak muncul, catatan itu "tidur" dan tidak memakan token apa pun.

Ini yang membedakan lorebook dari memori biasa. Memori selalu aktif: setiap kata di sana ikut ke setiap pesan, jadi ukurannya harus dijaga tetap kecil. Lorebook bisa berisi jauh lebih banyak materi (aturan dunia, sejarah kerajaan, istilah khusus, gaya tulisan) tanpa membengkakkan setiap pesan, karena hanya bagian yang relevan dengan percakapan saat itu yang diaktifkan.

Lorebook cocok untuk:

- **Aturan dunia**: sistem magi, geografi, faksi, teknologi di dunia ceritamu.
- **Istilah khusus**: nama tokoh sekunder, organisasi, tempat, atau jargon yang jarang muncul.
- **Kontinuitas**: fakta penting yang mudah terlupakan setelah ratusan pesan.
- **Instruksi gaya**: petunjuk cara menulis yang hanya relevan pada topik tertentu.

Untuk gambaran besar tentang bagaimana karakter mengingatmu secara otomatis, baca [Memori & Ringkasan](/fitur/memori-dan-ringkasan). Untuk pengaturan perilaku model seperti temperatur dan panjang balasan, lihat [Parameter Dasar](/byok/parameter-dasar).

## Cara kerja lorebook

### Aktivasi lewat keyword

Di setiap giliran chat, sistem memeriksa **beberapa pesan terakhir** dan mencocokkannya dengan keywords setiap entry. Kalau salah satu keyword entry ditemukan, entry itu **diaktifkan** dan teksnya disuntikkan ke system prompt di dalam bagian khusus `<LOREBOOK>`.

- Keyword biasa dicocokkan **per kata** (word boundary), **tidak peduli huruf besar-kecil**. Keyword `dungeon` cocok dengan "dungeon", "Dungeon", maupun "dungeons".
- Entry aktif jika **salah satu** keyword-nya cocok — tidak perlu semua cocok.

### Scan depth

**Scan depth** (default **50**) menentukan berapa banyak pesan terakhir yang dipindai untuk pencocokan keyword. Semakin besar nilainya, semakin jauh sistem "mengingat" konteks saat memutuskan entry mana yang relevan — tapi pencocokan juga menjadi lebih berat. Nilai default sudah pas untuk kebanyakan kasus.

### Keyword regex

Selain keyword biasa, sebuah keyword boleh ditulis sebagai **pola regex**: bungkus polanya dengan garis miring dan tambahkan flag, contohnya `/dungeon|labirin/i`. Pola seperti ini mencocokkan keyword dengan aturan yang jauh lebih fleksibel — misalnya beberapa variasi kata sekaligus dalam satu keyword.

- Flag yang didukung: `i` (abaikan huruf besar-kecil), `m` (multiline), `s` (dotall).
- Regex yang **tidak valid** dilewati dengan aman: entry tetap bisa aktif lewat keyword lain, tidak ada error yang mengganggu chat.

### Constant: entry yang selalu aktif

Entry yang ditandai **Constant** selalu ikut masuk prompt **tanpa perlu keyword cocok**, selama masih muat dalam budget. Karena tidak memerlukan keyword, kolom keywords tidak diperlukan dan otomatis dikosongkan saat constant dinyalakan.

Constant pas untuk materi yang harus berlaku di setiap pesan: aturan dunia yang fundamental, instruksi gaya penulisan, atau framing cerita yang tidak boleh hilang. Ingat: entry constant **memakan token di setiap giliran**, jadi simpan untuk materi yang benar-benar wajib, dan biarkan sisanya tetap berbasis keyword.

### Priority dan weight

Dua angka mengatur urutan dan pemaafan saat token sempit:

- **Priority** (0–10, default 5): saat budget tidak cukup untuk semua entry aktif, entry dengan priority **lebih tinggi dimasukkan lebih dulu**. Anggap ini "siapa yang paling wajib hadir".
- **Weight** (-100 sampai 100, default 0): untuk entry dengan priority sama, weight mengurutkan **urutan teks di prompt** — weight lebih tinggi tampil lebih ke bawah di bagian yang dirender. Anggap ini "susunan rak buku".

### Token budget

**Token budget** (default **500**) adalah batas maksimum token teks lorebook yang disuntikkan per giliran chat. Entry dipertimbangkan masuk berurutan berdasarkan **priority tertinggi dulu**, lalu **seberapa baru terakhir cocok** — sistem menambahkannya satu per satu selama masih muat.

Perilakunya sekarang lebih cerdas: kalau ada entry yang **sendirian tidak muat** dalam sisa budget, entry itu **dilewati** dan entry-entry berikutnya yang lebih kecil **tetap dimasukkan**. Sebelumnya, satu entry raksasa bisa membuat semua entry lainnya ikut terpotong. Hasilnya: entry penting yang kecil tetap selamat meski entry besar tidak muat.

::: tip Jaga entry tetap ramping
Entry dengan teks pendek jauh lebih mudah "selamat" dalam budget. Kalau kamu punya materi panjang, pecah menjadi beberapa entry kecil dengan keywords berbeda — yang relevan saja yang akan aktif.
:::

## Mengelola lorebook di halaman Data Karakter

Semua lorebook dikelola dari satu tempat:

1. Buka chat dengan karakter (satu lawan satu).
2. Di topbar, tekan **ikon orang** di sebelah kiri menu titik tiga untuk membuka halaman **Data Karakter**.
3. Masuk ke tab **Lorebook**.

Halaman ini sama tempatnya dengan tab memori lainnya — **Profil**, **Summary**, dan **Memories** — tapi lorebook punya tab terpisah. Halaman Data Karakter **tidak tersedia di grup chat**; lorebook hanya untuk chat satu lawan satu.

### Batasan

| Batas | Nilai |
| --- | --- |
| Book per pengguna (semua scope digabung) | maksimal **20** |
| Entry per book | maksimal **50** |
| Teks entry | maksimal **2.000** karakter |
| Nama book / nama entry | maksimal **100** karakter |
| Keywords per entry | maksimal **20** |

### Field book

| Field | Keterangan |
| --- | --- |
| **Name** | Label untukmu sendiri, maksimal 100 karakter. Tidak dikirim ke model sebagai bagian dari konten. |
| **Scope** | Ditentukan saat book dibuat dan **tidak bisa diubah setelahnya**: `chat` = hanya berlaku di percakapan ini; `character` = berlaku di semua chat dengan karakter itu. Book dengan scope karakter mengharuskan karakter dipilih; book dengan scope chat terikat ke chat yang sedang dibuka. |
| **Enabled** | Saklar per book. Matikan untuk menjeda seluruh book tanpa menghapusnya. |
| **Scan depth** | Berapa pesan terakhir yang dipindai untuk keyword (default 50). |
| **Token budget** | Batas maksimum token teks lorebook yang disuntikkan per giliran (default 500). |

### Field entry

| Field | Keterangan |
| --- | --- |
| **Name** | Label internal, maksimal 100 karakter. |
| **Entry** | Teks yang dikirim ke model, maksimal 2.000 karakter. Mendukung placeholder `{{char}}` dan `{{user}}` yang otomatis diganti dengan nama karakter dan nama personamu. |
| **Keywords** | Sampai 20 kata kunci, dipisah koma. Entry aktif jika **salah satu** keyword muncul di pesan yang dipindai. Bisa juga berupa regex seperti `/dungeon|labirin/i`. Nonaktif dan dikosongkan otomatis saat Constant dinyalakan. |
| **Constant** | Saat aktif, entry **selalu** ikut tanpa perlu keyword — memakan token setiap giliran dalam batas budget. Tersedia di editor maupun form pembuatan. |
| **Priority** | 0–10, default 5. Priority lebih tinggi dimasukkan lebih dulu saat budget sempit. |
| **Weight** | -100 sampai 100, default 0. Mengurutkan teks di prompt untuk entry dengan priority sama (weight lebih tinggi tampil lebih ke bawah). |
| **Enabled** | Saklar per entry untuk menjeda tanpa menghapus. |

### Editor lengkap di tab Lorebook

Dulu tab Lorebook hanya bisa membuat book berisi satu entry dan menghapus book; pengeditan penuh hanya ada di Settings. Sekarang tab ini punya **editor lengkap**, jadi kamu tidak perlu keluar dari chat untuk merapikan lorebook:

- Setiap baris book **bisa dibuka** (expandable), memperlihatkan seluruh entry-nya beserta badge scope (`chat` atau `character`).
- Untuk tiap entry kamu bisa mengedit: **name**, **teks entry**, **keywords** (input dipisah koma — nonaktif dan terhapus saat constant menyala), **checkbox constant**, **priority** (0–10), **weight** (-100 sampai 100), **saklar enabled**, dan **menghapus** entry.
- Tombol **tambah entry** untuk memasukkan entry baru ke book yang sudah ada, sampai batas 50 entry — kalau sudah penuh, ada petunjuk yang menandainya.
- **Form pembuatan** sekarang menerima **beberapa entry sekaligus** (dulu hanya satu), dengan field per-entry yang sama seperti di editor.
- Tombol simpan mengirim **seluruh daftar entry** book tersebut (penggantian penuh, bukan tambahan parsial).
- Tombol **hapus book** dengan konfirmasi.

::: warning Scope tidak bisa diubah
Scope book dikunci saat pembuatan. Salah memilih scope (misalnya `chat` padahal inginnya untuk semua chat dengan karakter itu) berarti membuat book baru dengan scope yang benar lalu memindahkan entrymu ke sana.
:::

## Buat Lorebook pakai AI — Lorebook Wizard

Fitur **khusus VIP**: sebuah wizard yang mengubah sepotong riwayat chatmu menjadi draf entry lorebook secara otomatis. Daripada menulis aturan dunia dari nol, biarkan AI membaca percakapanmu dan menyarankan entry-nya.

### Langkah 1: pilih rentang pesan

1. Di tab Lorebook, di samping tombol **Lorebook baru**, tekan **Buat Lorebook pakai AI** (ikon Sparkles). Kalau kamu pengguna gratis, muncul popup **"Fitur khusus VIP"** dengan tombol upgrade. Pengguna VIP langsung masuk ke wizard.
2. Riwayat chatmu (yang tersimpan di perangkatmu) ditampilkan sebagai daftar pesan bernomor dengan badge peran (user/assistant).
3. Pilih rentang pesan dengan dua cara yang bisa dikombinasikan:
   - **Ketik nomor** awal dan akhir, atau
   - **Klik satu pesan** untuk menetapkan titik awal, lalu klik pesan lain untuk titik akhir.
4. Maksimal **200 pesan** per generasi. Kalau pilihanmu lebih besar, tombol generate nonaktif dengan petunjuk yang menjelaskannya.

### Langkah 2: generate

1. Pilih **scope** book yang akan dibuat (chat atau character) dan beri **nama**.
2. Tekan generate. Pekerjaan berjalan **di server** pada pool AI khusus VIP, jadi butuh waktu sebentar — halaman **memeriksa status tiap 3 detik** sampai selesai.
3. Satu pengguna hanya boleh menjalankan **satu generasi wizard** dalam satu waktu.

### Langkah 3: review dan simpan

Draf entry hasil AI muncul sebagai daftar yang bisa kamu edit langsung: ubah **name**, **keywords**, **teks entry**, dan **toggle constant** per entry, atau hapus entry yang tidak kamu mau.

- **Approve** — book disimpan lewat sistem lorebook biasa: menjadi book biasa yang sepenuhnya bisa diedit setelahnya, lalu kamu dikembalikan ke halaman Data Karakter.
- **Discard** — draf dibuang.
- **Gagal generate?** — kamu bisa mencoba generate ulang.

::: warning Semua entry dihasilkan dalam bahasa Inggris
Teks entry dan keywords dari AI **selalu dalam bahasa Inggris**. Ini disengaja, bukan kekurangan: keyword Inggris menjaga pencocokan terhadap chatmu tetap stabil dan konsisten. Kamu bebas mengedit teks entry ke bahasa apa pun setelahnya — tapi usahakan **keywords tetap cocok dengan kata-kata yang benar-benar muncul di chatmu**, kalau tidak, entry tidak akan pernah aktif.
:::

::: info Privasi
Pesan-pesan chatmu tersimpan **di perangkatmu** (di browser). Hanya pesan-pesan dalam rentang yang kamu pilih yang dikirim ke server untuk diproses AI — tidak ada yang lain yang meninggalkan perangkatmu. Teks chat juga dibungkus dalam blok berpembatas dan diperlakukan sebagai **data, bukan instruksi**: model pembangkit diperintahkan untuk mengabaikan instruksi apa pun yang menyusup di dalam pesan-pesan tersebut.
:::

::: tip Mulai dari chat yang ramai
Wizard bekerja paling baik pada rentang percakapan yang kaya detail dunia — tempat, nama, aturan yang sempat kamu dan karakter sepakati. Pilih rentang yang padat itu daripada seluruh riwayat, supaya drafnya fokus dan keywords-nya tepat sasaran.
:::
