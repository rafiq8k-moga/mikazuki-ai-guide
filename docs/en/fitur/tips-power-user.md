---
title: Power User Tips
---

# Power User Tips

Comfortable with the basics? This page covers the advanced settings that often go unnoticed — all available to every user unless noted otherwise.

## Regex scripts: transform how messages look

**Regex scripts** let you transform the **display** of messages with regex patterns — hiding tags, adding styling, or reformatting specific text.

The key thing to understand: a regex script **only affects the display**. The original reply stays stored intact — switch the script off and the original text is immediately visible again. Nothing is truly altered or lost.

## Prompt formatting options in Settings → Engine

Under **Settings → Engine** you'll find **prompt formatting** options — how your messages are assembled before being sent to the model. If you're coming from SillyTavern, these options give you **style parity**: you can mirror the same prompt layout as there, so the same character behaves consistently in both apps.

For newcomers: keep the defaults for now — these options matter most once you understand how character prompts work.

## System note: permanent rules, 1000 character cap

The **[system note](/en/fitur/persona-system-note)** is an instruction included in every prompt. Use it for **rules that must always be active**: narration style, world rules, output format, restrictions.

- The cap is **1000 characters** — short and firm works better than long and rambling.
- Distinguish it from the **persona**: the persona describes *who* the character is, the system note governs *how* the story runs. Rules that apply to only one chat belong in that chat's system note, not your global persona.
- Factual knowledge (places, items, world history) fits better in a **[lorebook](/en/fitur/character-data)**, which is loaded only when relevant.

## Global persona vs per-chat persona

The **global persona** applies to every chat — your identity as a user (name, speech style, background). A **per-chat persona** overrides it for a single conversation, useful when one character needs different context.

## The `{{user}}` and `{{char}}` macros

In personas, character descriptions, and system notes, you can use macros:

- `{{user}}` — automatically replaced with your name.
- `{{char}}` — automatically replaced with the character's name.

Example: write `{{char}} always greets {{user}} enthusiastically` and the app substitutes both automatically when the prompt is assembled. Prefer macros over hard-coded names — your definition stays correct even if you rename yourself or reuse it on another character.

## Automatic journey summaries

One more thing every power user should know: you don't need to manage long-term memory by hand. The system summarizes your chat's journey into **[Past Events](/en/fitur/memories-summaries)** automatically on the server — and you can still edit or reset it from there.
