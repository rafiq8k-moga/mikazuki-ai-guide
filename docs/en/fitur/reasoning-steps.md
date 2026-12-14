---
title: Reasoning Steps
---

# Reasoning Steps

While the AI composes a reply, Mikazuki AI shows you **what it's working on** live: a step indicator appears above the reply bubble, and the model's reasoning process can be opened and read.

## Phase indicator

While a reply is being generated, the streaming bubble shows the steps currently running and already completed, including:

- **Thinking** — the model is reasoning before answering.
- **Searching** — the model is looking up information on the web (see [Web Search](/en/fitur/web-search)).
- **Analyzing images** — the model is reading a photo you sent (see [Photo Upload](/en/fitur/photo-upload)).
- **Composing the reply** — the stage of writing the final answer.

Each step has a status (running / done / failed), and search steps can be opened to view their details.

## Reasoning blocks

Models that support reasoning produce **reasoning blocks** separate from the final answer:

- The block is **collapsed by default** — the thinking content only appears after you click its header.
- While still thinking, the label in the block header pulses as an active indicator.
- Once finished, you can open and close it anytime to see how the model arrived at its answer.

## Phases vary per model

Not all models think the same way. Some providers have a built-in thinking mechanism (with settings like the thinking token budget in [Advanced Parameters](/byok/parameter-lanjutan)), others don't — so the phases that appear depend on the active model and provider. A chat without a reasoning model goes straight to the composing step.

::: tip This is not content restriction
Reasoning steps and reasoning blocks are part of how the model works, not a filter or content restriction. If the block doesn't appear, it means the model in use doesn't expose its reasoning process.
:::

<!-- TODO: screenshot: steps indicator -->
