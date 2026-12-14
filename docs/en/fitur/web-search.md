---
title: Web Search
---

# Web Search

Language models have a knowledge limit: a training cutoff date, and no built-in internet access. The **web search** feature gives the AI a window to the internet — when your question needs up-to-date information, the AI can search the web first before answering.

## How to enable it

1. Open the chat you want to give search access to.
2. Turn on the **web search toggle** in the chat settings. The choice is stored **per chat** on your device, so other chats are unaffected.
3. From now on, the AI may call the web search tool when it's actually relevant.

With the toggle off (the default), the AI never searches the web — replies come purely from its own knowledge.

## When search is triggered

Search doesn't run on every reply. The AI decides on its own, and tends to trigger it when:

- you ask about **recent events or data** beyond its training knowledge,
- you ask the AI to **check or look up** something on the internet,
- it needs a fact it's unsure about in order to answer correctly.

## Limits and fallbacks

- **A maximum of 2 search rounds per reply.** After that limit, the AI composes its answer from what it already has.
- Each search has a timeout (15 seconds).
- **If a search fails** — timeout, error, or empty results — the AI is still informed and **the reply proceeds without web results**: it continues from its own knowledge or retries with improved keywords. A chat never stalls just because a search failed.
- In group chats, web search is not available.

::: tip Check the search step
While a search runs, you can see it in the reply's step indicator — see [Reasoning Steps](/en/fitur/reasoning-steps). Search steps can be opened to view the keywords used.
:::

<!-- TODO: screenshot: search step -->
