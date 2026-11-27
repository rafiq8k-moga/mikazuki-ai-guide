---
title: CFG Scale & Negative Prompt
---

# CFG Scale & Negative Prompt (`cfg_scale`, `negative_prompt`)

This page covers two controls that work as a pair: the `cfg_scale` slider (range **1 to 3**, step **0.05**, Mikazuki default **1**) and the `negative_prompt` text field (max **4000 characters**, default `''` — empty). Both are only processed by **Local** backends that support CFG: tabbyAPI, ExLlamaV2, and vLLM.

## How It Works

Classifier-Free Guidance (CFG) is a technique from the image generation world, ported over to text. Once `cfg_scale` is raised above 1, the model performs a double generation: the answer is generated once with your prompt, and once more with the negative prompt. The scale then controls how hard the answer is pushed **away from** that negative description.

`negative_prompt` (max 4000 characters) describes what you **don't** want in the answer. While `cfg_scale` stays at **1**, it's off — no double generation, and the negative prompt is ignored.

::: info 💡 Quick analogy
Like giving a writer two instructions: "write it like this" (the prompt) and "but never like this" (the negative prompt). The CFG scale is how hard the warning sign gets waved.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `cfg_scale` `1` | Mikazuki default — off; negative_prompt is ignored. |
| `cfg_scale` `1.5` | Light negative push; a safe starting point. |
| `cfg_scale` `2`–`3` | Strong push; at high values text can feel "strangled" or lose coherence (a common text-CFG artifact). |
| `negative_prompt` empty | Default — no prohibitions; only meaningful with `cfg_scale` > 1. |
| `negative_prompt` filled (≤ 4000 chars) | A list of styles/phrases/behaviors to avoid, separated by commas or new lines. |

When is this pair worth touching? When there's a bad habit you can't fix via the system prompt without side effects — for example the phrases "*giggles*" or "shivers down her spine" that keep showing up. Writing them as negatives is cheaper than listing prohibitions in the main prompt.

::: tip 🎯 Start at 1.5
Set `cfg_scale` to `1.5` and write a short, specific negative prompt — the exact phrases you hate, not a paragraph of advice. Make sure your backend supports CFG: tabbyAPI, ExLlamaV2, or vLLM.
:::

## If the Slider Has No Effect

This pair is **Local-only**. Cloud endpoints (OpenAI-compatible providers) ignore it: the slider moves, the value is sent, the model's behavior doesn't change. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior. If the bad habit shows up on a cloud endpoint, address it via the [System Prompt](../options/system-prompt).

## See Also

- [System Prompt](../options/system-prompt) — the right place for prohibitions on cloud endpoints.
- [OpenAI Compatible](../../providers/openaicompat) — parameter behavior on non-native endpoints.
