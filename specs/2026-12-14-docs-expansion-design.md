# Docs Expansion Design — Mikazuki AI Book

**Date:** 2026-12-14
**Repo:** `mikazuki-ai-guide` (VitePress, `srcDir: docs`, bilingual ID + EN)
**Status:** Approved by user via brainstorming session (Q&A log below)

## Goal

Close the gap between the Mikazuki AI application's actual feature set (verified
via a full code survey of `Mikazuki_AI`) and its user documentation. Add 16 new
doc pages in both locales, update 1 stale page, and restructure the sidebar into
audience-scaled sections.

## Decisions (from grilling)

| # | Question | Decision |
|---|---|---|
| 1 | Audience | Both: newcomers (simple walkthroughs) AND power users (advanced depth). Sections split by level. |
| 2 | Language | Both locales written together per page (`docs/` Indonesian, `docs/en/` English). No stubs. |
| 3 | Scope | 8 must-have + 8 recommended features. PWA/offline page explicitly excluded. Changelog excluded (deferred by user). |
| 4 | Visuals | Text-only now; every screenshot slot marked `<!-- TODO: screenshot: <desc> -->`. Screenshots are captured manually later. |
| 5 | Sidebar | Option C: restructure into leveled sections (URLs unchanged). |
| 6 | VIP content | Full pricing/payment details from `/membership` (option A). User accepts prices may change and docs will be updated alongside future feature changes. |

## New Pages (16 × 2 locales = 32 files)

### Batch A — Akun & VIP (most stale, first)

1. **vip-payment** — VIP tiers, internal Kasera checkout flow (purchase → pay → status polling → webhook activation), redeem codes, `vip_expires_at`. Facts sourced from `/membership`, `CheckoutController`, `RedeemController`, `KaseraWebhookController`. Note: VIP via Account Center was removed 2026-11-18 — the new page replaces that information wherever it lingers.
2. **vip-backup (update, not new)** — strip payment content → point to `vip-payment`; revise backup section: client-side encryption, chunked cloud upload (chunks/assemble), tombstone behavior in user-facing terms ("chat yang kamu hapus tidak hidup lagi saat restore").
3. **age-consent** — mandatory 18+ consent gate before AI generation; API returns `428 needs_consent`; where the consent prompt appears.
4. **ban-appeal** — why an account can be banned, the ban screen, appeal via signed URL valid 30 days, no login required.
5. **halostory-import** — migration path for HaloStory users: OTP verification, profile/bond import, `.hs` backup and `.hsai` import during setup.
6. **error-doctor** — Error Doctor diagnoses chat failures from metadata only; conversation content never leaves the device; how to open and read the result.

### Batch B — Chat Lanjutan

7. **message-versions** — swipe between regenerated answer versions, `msgUuid`/`clientMsgId` semantics in user terms, regeneration history preserved per bubble.
8. **reasoning-steps** — the "berpikir / mencari / menulis" step indicators, collapsible reasoning block, what each phase means.
9. **emotion-images** — how characters change expression automatically via AI-emitted `<Emotion="tag">` tags, no second LLM call, RisuAI-style packs, where admins upload packs.
10. **web-search** — AI web search tool: max 2 tool rounds, TinyFish backend with fallback, when it triggers, toggle in preferences.
11. **photo-upload** — VIP-only photo upload (5 MB, stored on Cloudflare R2), AI vision captioning of the image.
12. **character-import** — import formats: card V1/V2/V3, PNG `chara` chunk, CharX (ZIP), detection order fixed; local stub note for risu.
13. **lorebook (+ wizard section, update)** — existing lorebook page gains a Lorebook Wizard section: AI-generated draft from a description, review then approve; entry point via Data tab URL.

### Batch C — Bond & Bantuan

14. **advanced-delete** — deletes chat AND resets the bond as a ROW (bot returns to "Belum direkrut"), also deletes server-side summary; distinct from ordinary chat deletion.
15. **faq-troubleshooting** — IndexedDB quota errors, browser cache issues, stream failures, BYOK common errors, "chat hilang setelah ganti browser" (expected: data is client-side).
16. **tips-power-user** — regex scripts (display-only transforms), prompt formatting options (Settings/Engine, SillyTavern parity), system note cap 1000 chars, persona `{{user}}` macros.

## Sidebar Restructure

Both locales in `.vitepress/config.ts`. Text labels per locale; link paths unchanged.

```
Memulai        : introduction/pengenalan, basic-chat, persona-system-note, translation-appearance
Chat Lanjutan  : message-versions, reasoning-steps, emotion-images, web-search, photo-upload,
                 group-chat, character-import, character-data, your-characters, lorebook
Bond & Event   : bond-calendar, advanced-delete
Akun & VIP     : vip-payment, vip-backup, settings-account, safety, age-consent,
                 ban-appeal, halostory-import, error-doctor
Bantuan        : faq-troubleshooting, tips-power-user
BYOK           : unchanged
Providers      : unchanged
```

Sidebar entries are added **in the same batch as their pages** so no dead links
exist at any commit boundary.

## Page Format Convention

1. H1 + one-paragraph intro (what the user gets — basic audience)
2. Numbered steps and/or a facts table (power-user depth below the fold)
3. `::: tip` / `::: warning` notes where behavior is non-obvious
4. Screenshot slots: `<!-- TODO: screenshot: <what to capture> -->`
5. Indonesian pages use Indonesian filenames/dirs, English pages use English names — following the existing per-locale convention
6. No internal implementation details (tombstones internals, worker pipeline, kill switch, staff-only features like Create/Local) except where they change user-visible behavior; security guarantees summarized in one plain sentence

## Accuracy Rule

Every factual claim (limits, statuses, flows) must trace to the code survey or
a spot-check of the app code at writing time. Examples already verified: pin
limit 5, group max replies 1–3, photo upload 5 MB / R2, system note cap 1000
chars, appeal URL 30 days. Unverifiable claims are not written.

## Verification

After each batch: run the VitePress build (`npm run docs:build` or equivalent
in the guide repo) to catch dead links and broken sidebar entries, before
committing.

## Out of Scope

- Changelog pages (deferred by user)
- Screenshots (manual, later)
- Any application-code changes
- URL/slug restructuring of existing pages
- BYOK and Providers sections (already complete)

## Execution Order

1. Batch A (6 pages ID+EN + vip-backup update + sidebar section A)
2. Batch B (7 pages/updates ID+EN + sidebar section B)
3. Batch C (3 pages ID+EN + sidebar sections C/D)
4. Final: full build + link check + user review pass
