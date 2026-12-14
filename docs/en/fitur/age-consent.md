---
title: Age Consent
---

# Age Consent

Mikazuki AI is intended for users **aged 13 and above**. For that reason, every account must pass a single age-consent page: you enter your **date of birth** and tick the statement **"I confirm that I am 13 years old or older"** before you can use the app's main features. This page explains when the prompt appears, what happens if you don't complete it, and how to change your age data later.

## When the Prompt Appears

The consent prompt appears **after the setup process finishes** — precisely, on your first visit to the app after your account is created, before you can enter the Dashboard or chat. If you haven't given consent yet, all main pages automatically redirect you to the **"Age & Consent"** page (`/consent`) until you complete it.

What you fill in there:

1. **Date of birth** — must be a valid date.
2. **Consent checkbox** — confirmation that you are 13 years old or older.

Once submitted, you are taken straight to the Dashboard and the app opens fully.

<!-- TODO: screenshot: halaman consent -->

## If Your Age Is Under 13

The server verifies the date of birth you enter. If the calculation puts you under 13, consent is **rejected** and you cannot continue — the message shown is *"You must be at least 13 years old to use Mikazuki AI."*

For usage through the API or non-browser clients, the same rejection is returned as a response with code **HTTP 428** (`needs_consent`) — meaning the server refuses to process the request until age consent is given. AI generation is indeed locked without consent; this applies to every account, no exceptions.

## Changing Your Age Information

Mixed-up date of birth or a typo? Open **Settings**, find the account data section, and update your date of birth there. The change is stored on the server, so your setting follows your account — not your device — and stays in effect when you sign in from another device.

::: warning Age honesty is your responsibility
Mikazuki AI cannot independently verify your date of birth — the system trusts what you enter. Providing a fake age to get past this gate violates the Terms & Conditions and may result in an account ban. Please be honest.
:::
