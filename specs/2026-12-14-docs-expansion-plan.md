# Docs Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 16 doc pages (ID+EN), update 2 stale pages, and restructure the VitePress sidebar of `mikazuki-ai-guide` into audience-scaled sections.

**Architecture:** Content-only work in a VitePress site. Pages are plain markdown under `docs/` (Indonesian) and `docs/en/` (English). Sidebar lives manually in `.vitepress/config.ts` under `locales.en.themeConfig.sidebar` and `root.themeConfig.sidebar`. Sidebar entries are added in the same task batch as their pages so no commit contains a dead link. Verification is the VitePress production build (dead-link detection), not unit tests.

**Tech Stack:** VitePress (markdown + Vue SFC-free content), Node, npm.

**Spec:** `specs/2026-12-14-docs-expansion-design.md` (same repo)

## Global Constraints

- Both locales written together per page. Indonesian in `docs/`, English in `docs/en/`.
- Existing page URLs never change. `docs/fitur/membership-backup.md` and `docs/en/fitur/vip-backup.md` are updated in place.
- Every screenshot slot is the literal comment `<!-- TODO: screenshot: <what to capture> -->`.
- Page shape: H1 → 1-paragraph intro (basic audience) → numbered steps and/or facts table (power-user depth) → `::: tip`/`::: warning` where non-obvious.
- Every factual claim must trace to the code survey or a spot-check in `/home/rafiq8k/Documents/HSAI/code_lama/Mikazuki_AI`. Unverifiable claims are not written.
- Never document internals: tombstone mechanics (describe as "hapus tetap terhapus setelah restore"), worker pipeline, kill switch, staff-only features (Create/Local).
- Do not edit BYOK or Providers sections/pages.
- Verified facts available for reuse (exact values): pin limit **5**; group max replies **1–3**; photo upload **5 MB** to Cloudflare R2 (VIP-only); system note cap **1000 chars**; appeal signed URL **30 days**; web search max **2 tool rounds**; consent gate API status **428 `needs_consent`**; VIP via Account Center removed **2026-11-18** (payment now internal via Kasera webhook, HMAC-SHA256 + dedupe).
- Build command for verification (run from guide repo root): `npm run docs:build 2>&1 | tail -20` (if `docs:build` script missing, use `npx vitepress build`).
- Commit message style: `docs: <what>` (matches `e1d3089 docs: add expansion design spec`).

---

### Task 1: Batch A — Akun & VIP, Indonesian pages

**Files:**
- Create: `docs/fitur/vip-pembayaran.md`
- Create: `docs/fitur/persetujuan-usia.md`
- Create: `docs/fitur/banding-ban.md`
- Create: `docs/fitur/impor-halostory.md`
- Create: `docs/fitur/error-doctor.md`

**Interfaces:**
- Produces: Indonesian routes `/fitur/vip-pembayaran`, `/fitur/persetujuan-usia`, `/fitur/banding-ban`, `/fitur/impor-halostory`, `/fitur/error-doctor` — consumed by sidebar entries in Task 3.

- [ ] **Step 1: Spot-check facts in the app repo** (`/home/rafiq8k/Documents/HSAI/code_lama/Mikazuki_AI`): read `app/Http/Controllers/MembershipController.php`, `CheckoutController.php`, `RedeemController.php` for tier names, prices, and payment methods; read `app/Http/Controllers/ConsentController.php` for the consent flow wording. Adjust outlines below if reality differs.

- [ ] **Step 2: Write `docs/fitur/vip-pembayaran.md`**

Required sections (Indonesian):
1. Intro: apa itu VIP, perbedaan pool AI free (Nvidia) vs VIP (Z.ai).
2. Tabel tier: free / VIP / VIP-Plus (nama, harga, durasi — dari `/membership`).
3. Cara beli: `Membership` → pilih paket → `Checkout` → pilih metode bayar → bayar → halaman status polling otomatis → VIP aktif (`vip_expires_at`). `<!-- TODO: screenshot: halaman membership -->`, `<!-- TODO: screenshot: halaman checkout -->`.
4. Kode redeem: di mana memasukkan, perilaku masa aktif.
5. Apa yang VIP dapatkan: pool AI lebih cepat, group chat, upload foto, kuota backup — rujuk halaman lain dengan link relatif (`./group-chat`, `./photo-upload` belum ada di batch ini → hindari link ke halaman yang belum ada; tulis nama fitur sebagai teks, link ditambahkan di Task 5/6 bila perlu).
6. `::: warning` pembayaran VIP lewat Account Center sudah tidak berlaku sejak 18 Nov 2026.

- [ ] **Step 3: Write `docs/fitur/persetujuan-usia.md`**

Sections: intro (mengapa ada gate 18+); kapan prompt muncul (setelah setup, sebelum generasi pertama); apa yang terjadi jika menolak (fitur AI generation terkunci; server menolak dengan kode 428); cara mengubah kesimpulan/consent dari Pengaturan; `::: warning` kejujuran usia adalah tanggung jawab pengguna. `<!-- TODO: screenshot: halaman consent -->`.

- [ ] **Step 4: Write `docs/fitur/banding-ban.md`**

Sections: alasan umum akun diblokir (rujuk `Keamanan` dengan link `/fitur/keamanan`); tampilan layar ban; cara banding: link banding berlaku **30 hari**, tidak perlu login; apa yang terjadi setelah dikirim (ditinjau admin); `::: tip` simpan URL banding. `<!-- TODO: screenshot: layar ban -->`.

- [ ] **Step 5: Write `docs/fitur/impor-halostory.md`**

Sections: untuk siapa (pengguna lama HaloStory); langkah: mulai setup → verifikasi OTP → impor profil & bond → impor backup `.hs`/`.hsai`; apa saja yang ikut terimpor (profil, bond, backup percakapan); `::: warning` proses sekali jalan di tahap setup. `<!-- TODO: screenshot: wizard import -->`.

- [ ] **Step 6: Write `docs/fitur/error-doctor.md`**

Sections: apa itu Error Doctor; kapan dipakai (chat gagal/error stream); cara membuka (dari sheet error chat); apa yang dianalisis (metadata saja — isi percakapan tidak pernah dikirim); cara membaca hasil diagnosa; saran umum per jenis error. `<!-- TODO: screenshot: sheet error doctor -->`.

- [ ] **Step 7: Build check**

Run: `npm run docs:build 2>&1 | tail -20` — Expected: success, no dead-link errors (new pages not yet in sidebar, that is fine).

- [ ] **Step 8: Commit**

```bash
git add docs/fitur/vip-pembayaran.md docs/fitur/persetujuan-usia.md docs/fitur/banding-ban.md docs/fitur/impor-halostory.md docs/fitur/error-doctor.md
git commit -m "docs(id): add batch A pages — vip payment, consent, ban appeal, halostory import, error doctor"
```

---

### Task 2: Batch A — Akun & VIP, English pages

**Files:**
- Create: `docs/en/fitur/vip-payment.md`
- Create: `docs/en/fitur/age-consent.md`
- Create: `docs/en/fitur/ban-appeal.md`
- Create: `docs/en/fitur/halostory-import.md`
- Create: `docs/en/fitur/error-doctor.md`

**Interfaces:**
- Consumes: Indonesian versions from Task 1 as the source of truth for facts.
- Produces: English routes `/en/fitur/vip-payment`, `/en/fitur/age-consent`, `/en/fitur/ban-appeal`, `/en/fitur/halostory-import`, `/en/fitur/error-doctor` — consumed by sidebar entries in Task 3.

- [ ] **Step 1: Write the 5 English pages** — faithful translations of Task 1 pages (same sections, same facts, same TODO screenshot comments). Internal links point to `/en/fitur/...` equivalents; link to `/en/fitur/safety` for the safety page.

- [ ] **Step 2: Build check**

Run: `npm run docs:build 2>&1 | tail -20` — Expected: success.

- [ ] **Step 3: Commit**

```bash
git add docs/en/fitur/vip-payment.md docs/en/fitur/age-consent.md docs/en/fitur/ban-appeal.md docs/en/fitur/halostory-import.md docs/en/fitur/error-doctor.md
git commit -m "docs(en): add batch A pages — vip payment, consent, ban appeal, halostory import, error doctor"
```

---

### Task 3: vip-backup update + sidebar restructure (both locales)

**Files:**
- Modify: `docs/fitur/membership-backup.md`
- Modify: `docs/en/fitur/vip-backup.md`
- Modify: `.vitepress/config.ts` (root locale sidebar + `en` locale sidebar)

**Interfaces:**
- Consumes: routes from Tasks 1–2.
- Produces: sidebar sections "Memulai" / "Chat Lanjutan" / "Bond & Event" / "Akun & VIP" (ID) and "Getting Started" / "Advanced Chat" / "Bond & Events" / "Account & VIP" (EN). "Bantuan"/"Help" sections come later (Tasks 5–6); Task 4 page links may not exist yet — do not add them now.

- [ ] **Step 1: Update `docs/fitur/membership-backup.md`** — remove payment/pricing content, replace with one sentence + link `[lihat halaman VIP & Pembayaran](./vip-pembayaran)`. Revise backup section to state in user terms: backup terenkripsi di sisi perangkat, diunggah ke cloud secara terpotong (chunked) lalu disatukan, dan chat yang sengaja dihapus tidak akan hidup kembali saat restore backup lama.

- [ ] **Step 2: Update `docs/en/fitur/vip-backup.md`** — same changes in English; payment content → link to `./vip-payment`.

- [ ] **Step 3: Restructure the Indonesian sidebar** (`root.themeConfig.sidebar`). Replace the existing single "Memulai" section (13 items) with:

```
Memulai       : Pengenalan(/pengenalan), Chat Dasar(/fitur/chat-dasar),
                Persona & System Note(/fitur/persona-system-note), Terjemahan & Tampilan(/fitur/terjemahan-tampilan)
Chat Lanjutan : Group Chat(/fitur/group-chat), Data Karakter dan Memori(/fitur/data-karakter),
                Karakter Buatanmu(/fitur/karakter-buatanmu), Lorebook(/fitur/lorebook)
Bond & Event  : Bond & Kalender(/fitur/bond-dan-kalender)
Akun & VIP    : VIP & Pembayaran(/fitur/vip-pembayaran), VIP & Backup(/fitur/membership-backup),
                Pengaturan & Akun(/fitur/pengaturan), Keamanan(/fitur/keamanan),
                Persetujuan Usia(/fitur/persetujuan-usia), Banding Ban(/fitur/banding-ban),
                Impor HaloStory(/fitur/impor-halostory), Error Doctor(/fitur/error-doctor)
```

- [ ] **Step 4: Restructure the English sidebar** (`locales.en.themeConfig.sidebar`, "Getting Started" section) with the same grouping: Getting Started (Introduction, Basic Chat, Persona & System Note, Translation & Appearance), Advanced Chat (Group Chat, Character Data, Your Characters, Lorebook), Bond & Events (Bond & Calendar), Account & VIP (VIP & Payment `/en/fitur/vip-payment`, VIP & Backup `/en/fitur/vip-backup`, Settings & Account, Safety, Age Consent, Ban Appeal, HaloStory Import, Error Doctor).

- [ ] **Step 5: Build check** — `npm run docs:build 2>&1 | tail -20`; Expected: success, no dead links.

- [ ] **Step 6: Commit**

```bash
git add docs/fitur/membership-backup.md docs/en/fitur/vip-backup.md .vitepress/config.ts
git commit -m "docs: split payment from backup pages, restructure sidebar (batch A)"
```

---

### Task 4: Batch B — Chat Lanjutan, Indonesian pages + lorebook wizard

**Files:**
- Create: `docs/fitur/versi-pesan.md`
- Create: `docs/fitur/tahap-berpikir.md`
- Create: `docs/fitur/gambar-emosi.md`
- Create: `docs/fitur/pencarian-web.md`
- Create: `docs/fitur/upload-foto.md`
- Create: `docs/fitur/impor-karakter.md`
- Modify: `docs/fitur/lorebook.md` (add wizard section)

**Interfaces:**
- Produces: Indonesian routes `/fitur/versi-pesan`, `/fitur/tahap-berpikir`, `/fitur/gambar-emosi`, `/fitur/pencarian-web`, `/fitur/upload-foto`, `/fitur/impor-karakter` — consumed by sidebar in Task 5.

- [ ] **Step 1: Spot-check facts**: `resources/js/composables/useChat.js` (swipe/versions), `resources/js/services/cardImport.js` (format detection order), `worker/tools.go` (search rounds). Adjust outlines if reality differs.

- [ ] **Step 2: Write `docs/fitur/versi-pesan.md`** — intro (tiap regenerasi disimpan sebagai versi); cara swipe antar versi pada bubble; versi tersimpan per pesan; `::: tip` swipe tidak menghapus versi lama. `<!-- TODO: screenshot: bubble dengan panah swipe -->`.

- [ ] **Step 3: Write `docs/fitur/tahap-berpikir.md`** — indikator fase (berpikir / mencari / menulis); blok penalaran yang bisa dibuka-tutup; fase bervariasi per model/provider; bukan pembatasan konten. `<!-- TODO: screenshot: steps indicator -->`.

- [ ] **Step 4: Write `docs/fitur/gambar-emosi.md`** — karakter berganti ekspresi otomatis mengikuti balasan AI; AI memilih ekspresi lewat tag emosi di balasannya (tanpa panggilan AI kedua — jelaskan sebagai "otomatis dan cepat"); siapa yang menyediakan paket gambar (admin/kreator, rujuk halaman izin `/izin-penggunaan-gambar-emosi`); apa yang terlihat user (avatar berubah, bisa dimatikan? — verifikasi di kode sebelum mengklaim). `<!-- TODO: screenshot: bubble dengan ekspresi berbeda -->`.

- [ ] **Step 5: Write `docs/fitur/pencarian-web.md`** — AI bisa mencari web saat relevan; maksimal **2** putaran pencarian per balasan; kapan dipicu; toggle di Preferensi; bila layar pencarian gagal, balasan tetap jalan tanpa hasil web. `<!-- TODO: screenshot: langkah mencari -->`.

- [ ] **Step 6: Write `docs/fitur/upload-foto.md`** — fitur VIP; unggah foto di chat (maks **5 MB**); AI membaca isi gambar (vision caption); foto disimpan aman di cloud (R2). `::: warning` butuh status VIP aktif. `<!-- TODO: screenshot: tombol upload -->`.

- [ ] **Step 7: Write `docs/fitur/impor-karakter.md`** — format yang didukung: kartu V1/V2/V3, PNG dengan data `chara`, berkas CharX (ZIP); urutan deteksi otomatis; cara impor (dari halaman buat/karakter — verifikasi lokasi tombol); keterbatasan (beberapa format risu belum didukung penuh — tulis hanya jika terverifikasi dari `cardImport.js`). `<!-- TODO: screenshot: dialog import -->`.

- [ ] **Step 8: Update `docs/fitur/lorebook.md`** — tambahkan bagian "Lorebook Wizard" di akhir: apa (AI menyusun draf lorebook dari deskripsi singkat), cara membuka (tab Data chat), alur 3 langkah (generate → rentang/review → approve), draf perlu review manusia sebelum aktif.

- [ ] **Step 9: Build check + commit**

```bash
npm run docs:build 2>&1 | tail -20
git add docs/fitur/versi-pesan.md docs/fitur/tahap-berpikir.md docs/fitur/gambar-emosi.md docs/fitur/pencarian-web.md docs/fitur/upload-foto.md docs/fitur/impor-karakter.md docs/fitur/lorebook.md
git commit -m "docs(id): add batch B pages — versions, reasoning, emotions, web search, photo upload, character import, wizard"
```

---

### Task 5: Batch B — English pages + Chat Lanjutan sidebar (both locales)

**Files:**
- Create: `docs/en/fitur/message-versions.md`
- Create: `docs/en/fitur/reasoning-steps.md`
- Create: `docs/en/fitur/emotion-images.md`
- Create: `docs/en/fitur/web-search.md`
- Create: `docs/en/fitur/photo-upload.md`
- Create: `docs/en/fitur/character-import.md`
- Modify: `docs/en/fitur/lorebook.md` (wizard section, English)
- Modify: `.vitepress/config.ts` (both locales)

**Interfaces:**
- Consumes: Task 4 pages (source of truth), Task 3 sidebar structure.
- Produces: sidebar sections "Chat Lanjutan"/"Advanced Chat" now complete (Group Chat, Message Versions, Reasoning Steps, Emotion Images, Web Search, Photo Upload, Character Import, Character Data, Your Characters, Lorebook).

- [ ] **Step 1: Write the 6 English pages + lorebook wizard section** — translations of Task 4, links in `/en/fitur/...` namespace.

- [ ] **Step 2: Add to Indonesian sidebar "Chat Lanjutan"** (after Group Chat): `Versi Pesan(/fitur/versi-pesan)`, `Tahap Berpikir(/fitur/tahap-berpikir)`, `Gambar Emosi(/fitur/gambar-emosi)`, `Pencarian Web(/fitur/pencarian-web)`, `Upload Foto(/fitur/upload-foto)`, `Impor Karakter(/fitur/impor-karakter)`.

- [ ] **Step 3: Add to English sidebar "Advanced Chat"** (after Group Chat): Message Versions, Reasoning Steps, Emotion Images, Web Search, Photo Upload, Character Import — same order, `/en/fitur/...` links.

- [ ] **Step 4: Build check** — `npm run docs:build 2>&1 | tail -20`; Expected: success.

- [ ] **Step 5: Commit**

```bash
git add docs/en/fitur .vitepress/config.ts
git commit -m "docs(en): add batch B pages, complete Advanced Chat sidebar sections"
```

---

### Task 6: Batch C — Advanced Delete, FAQ, Tips (both locales) + remaining sidebar

**Files:**
- Create: `docs/fitur/hapus-lanjutan.md`, `docs/fitur/faq.md`, `docs/fitur/tips-power-user.md`
- Create: `docs/en/fitur/advanced-delete.md`, `docs/en/fitur/faq.md`, `docs/en/fitur/tips-power-user.md`
- Modify: `.vitepress/config.ts` (both locales)

**Interfaces:**
- Consumes: all earlier pages (FAQ cross-links them).
- Produces: sidebar sections "Bond & Event" (+ Hapus Lanjutan), "Bantuan"/"Help" (FAQ, Tips) — final sidebar state.

- [ ] **Step 1: Write `docs/fitur/hapus-lanjutan.md` + `docs/en/fitur/advanced-delete.md`** — intro (dua jenis hapus: hapus chat biasa vs hapus lanjutan); yang dilakukan hapus lanjutan: hapus chat **dan** menghapus hubungan/bond secara permanen (bot kembali ke status "Belum direkrut"), serta menghapus ringkasan di server; `::: warning` tidak bisa dibatalkan; kapan dipakai (mulai hubungan dari nol). `<!-- TODO: screenshot: advanced delete sheet -->`.

- [ ] **Step 2: Write `docs/fitur/faq.md` + EN** — Q&A format, minimal 8 entri: chat hilang setelah ganti browser/perangkat (data tersimpan di perangkat — gunakan backup), kuota penyimpanan penuh (QuotaExceededError — hapus chat lama atau backup lalu bersihkan), balasan berhenti di tengah (stream gagal — coba regenerasi; pakai Error Doctor), mode gelap/terang, ganti bahasa, kenapa ada langkah "berpikir" (link `./tahap-berpikir` / `/en/fitur/reasoning-steps`), kenapa grup/upload terkunci (VIP — link `./vip-pembayaran`), kenapa diminta konfirmasi usia (link `./persetujuan-usia` / `/en/fitur/age-consent`).

- [ ] **Step 3: Write `docs/fitur/tips-power-user.md` + EN** — regex scripts (transform tampilan pesan, hanya tampilan — balasan asli tetap tersimpan); opsi format prompt di Pengaturan → Engine (paritas gaya SillyTavern); system note maks **1000 karakter** dan kapan dipakai vs persona; persona global vs per-chat; makro `{{user}}`/`{{char}}`.

- [ ] **Step 4: Update Indonesian sidebar**: add to "Bond & Event": `Hapus Lanjutan(/fitur/hapus-lanjutan)`. Add new section after "Akun & VIP": `Bantuan: FAQ(/fitur/faq), Tips Power User(/fitur/tips-power-user)`.

- [ ] **Step 5: Update English sidebar**: "Bond & Events" + Advanced Delete (`/en/fitur/advanced-delete`); new "Help" section: FAQ, Power User Tips (`/en/fitur/...`).

- [ ] **Step 6: Build check** — `npm run docs:build 2>&1 | tail -20`; Expected: success.

- [ ] **Step 7: Commit**

```bash
git add docs/fitur/hapus-lanjutan.md docs/fitur/faq.md docs/fitur/tips-power-user.md docs/en/fitur .vitepress/config.ts
git commit -m "docs: add batch C pages (advanced delete, faq, tips) and final sidebar sections"
```

---

### Task 7: Final verification pass

**Files:** none created; possible fix-ups in any file from Tasks 1–6.

- [ ] **Step 1: Full build** — `npm run docs:build 2>&1 | tail -30`; Expected: clean build, zero dead links.
- [ ] **Step 2: Sidebar audit** — read `.vitepress/config.ts` fully; confirm both locales have identical structure (Memulai/Chat Lanjutan/Bond & Event/Akun & VIP/Bantuan ↔ Getting Started/Advanced Chat/Bond & Events/Account & VIP/Help), and that every new page file exists for its sidebar entry:
  `ls docs/fitur docs/en/fitur` — expected to include all 16 new pairs.
- [ ] **Step 3: Preview spot-check** — `npm run docs:dev` (or `npx vitepress dev`) briefly; open 2–3 new pages in browser; confirm rendering, tips/warning containers, no broken relative images. Stop the dev server afterwards.
- [ ] **Step 4: Fix anything found, commit, report** — final commit `docs: final pass fixes for docs expansion`, then report completion to the user with the list of 32 new files + 2 updated + sidebar restructure done.
