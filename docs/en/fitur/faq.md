---
title: FAQ
---

# FAQ — Frequently Asked Questions

Short answers to the most commonly asked questions. If your question isn't here, check the related feature page — every answer links to one.

## My chats disappeared after switching browsers or devices

Your chats are stored **on your device** (browser IndexedDB), not on the server — so chats from one browser don't automatically appear in another. The fix: enable **backup**, then restore it on the new device. Full details in [VIP & Backup](/en/fitur/vip-backup).

## Storage full (QuotaExceededError)

Browsers cap the IndexedDB size per site. If you see `QuotaExceededError`, your local storage quota is full. What to do:

1. Delete old chats you no longer need.
2. Or run a **backup** first, then clear the old data.

## A reply stopped mid-way

Streaming occasionally drops mid-sentence — a connection change, a busy server, or a provider hiccup. Try **regenerating** that message first. If it keeps happening, let [Error Doctor](/en/fitur/error-doctor) analyze it — it shows error metadata and fix suggestions without ever reading your chat contents.

## How do I switch between dark and light mode?

Open **Settings → Appearance**. Choose dark, light, or follow your system theme. Other display options (text size, auto-translation) live on the same page — see [Translation & Appearance](/en/fitur/translation-appearance).

## How do I change the app language?

Open **Settings**, then pick your language in the app settings section. This guide's language can be switched via the language link in the top navigation.

## Why is there a "thinking" step before the reply?

Certain AI models show their reasoning process before answering — that's a feature, not a hang. You can expand it, collapse it, or hide it. Full explanation in [Reasoning Steps](/en/fitur/reasoning-steps).

## Why are Group Chat and photo upload locked?

Both are **VIP** features. Group chat needs more server resources, and photo upload has a 5 MB limit for VIP members. How to subscribe and current prices are in [VIP & Payment](/en/fitur/vip-payment) — starting from Rp5,000/day.

## Why am I asked to confirm my age?

Mikazuki AI gates 18+ content behind an age-consent check. You must confirm that you are **13 years or older**; without confirmation, chatting is blocked with the `428 needs_consent` error. The full rules and how to complete it are in [Age Consent](/en/fitur/age-consent).

## Who can read my chats?

Your chat content lives on your device and is read by no one. Server-side processes only work with metadata (for example [Error Doctor](/en/fitur/error-doctor) and automatic summaries). The details are in [Safety](/en/fitur/safety).
