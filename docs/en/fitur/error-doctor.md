---
title: Error Doctor
---

# Error Doctor

Chat suddenly failing, or the AI message stopping halfway? **Error Doctor** is a built-in Mikazuki AI tool that analyzes the cause of chat errors and explains it in plain language — complete with suggestions on what you can do. No need to guess what a technical error message means; let Error Doctor read it for you.

## When to Use It

Error Doctor appears **when a chat fails**: the AI response is cut off, the stream errors, or the request to the server is rejected. When the error sheet shows up, look for the **"Find out what caused this error"** button (a question-mark icon) inside it — that's the entrance to Error Doctor.

## How to Open It

1. When an error sheet appears in chat, press the **"Find out what caused this error"** button.
2. Error Doctor sends the error data for analysis and shows the result in the **"Error Diagnosis"** window.
3. Result unclear or the error keeps recurring? Press **"Ask again"** to request a fresh diagnosis.

<!-- TODO: screenshot: sheet error doctor -->

## What Gets Analyzed

Only **error metadata** is sent for analysis, such as:

- The error message text and its code (for example, an HTTP code).
- The mode currently in use (free, VIP, or BYOK), the AI provider, and the model.
- Part of the request configuration such as `temperature` and `max_tokens`.

**Your conversation contents are never sent** — your chat messages stay on your device. Secrets such as API keys (BYOK) are also automatically stripped on the server side before the data is used, so no key leaks anywhere.

## Reading the Diagnosis

The diagnosis result appears as a short explanation in your language, usually containing:

- **Cause** — what made the request fail (for example, quota exhausted, wrong API key, model busy, or connection lost).
- **Suggestions** — steps you can try, depending on the error type:
  - *Quota / rate limit* → wait a moment, then try resending the message.
  - *BYOK: invalid key* → double-check the API key and model in [Settings](/en/fitur/settings-account).
  - *Connection lost* → check your network, then resend the last message.
  - *Server / gateway error* → try again in a bit; if it persists, report it via the Help menu.

The same diagnosis result is cached for a short while, so reopening an identical error doesn't repeat the analysis from scratch. If the diagnosis service happens to be unavailable, Error Doctor says so plainly and directs you to report the error via the **Help** menu.

::: tip Bring the information when you report
If you decide to report the error to the admin, copy the Error Doctor diagnosis first — the error message, code, and mode in use. A complete report is traced far faster.
:::
