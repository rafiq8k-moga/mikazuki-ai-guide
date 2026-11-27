---
title: Mirostat
---

# Mirostat (`mirostat`, `mirostat_tau`, `mirostat_eta`)

Mirostat is a **feedback-based perplexity controller** from the paper *"Mirostat: a Neural Text Decoding Software that Controls Perplexity"* (arXiv:2007.14966). Its three controls: the `mirostat` toggle (default **off**), the `mirostat_tau` slider (range **0–6**, step **0.01**, default **0**), and the `mirostat_eta` slider (range **0–1**, step **0.01**, default **1**). It belongs to the **Local** category — only the llama.cpp backend processes it.

Unlike the other samplers in this tab, which prune candidates once per token, mirostat works like a control loop: it **measures the "surprise" of the text being generated**, then tunes the next sampling step so the surprise level settles at the target.

## How It Works

When the toggle is enabled on the llama.cpp backend:

1. At each generation step, mirostat measures the "surprise" (perplexity) of the token it just picked.
2. It compares the measured surprise against the target — surprise that is too high means the text is getting wild; too low means it is getting boring.
3. The next sampling values are adjusted automatically based on that difference. Repeat, continuously.

The three controls:

- The `mirostat` toggle — activation switch.
- `mirostat_tau` — the **surprise target**. Higher means more creative/chaotic.
- `mirostat_eta` — the **learning rate**: how fast it adapts to the difference.

While active, mirostat **overrides** `temperature`/`top_p`/`top_k` on the llama.cpp backend — all three are ignored while the control loop runs.

::: info 💡 Quick analogy
Cruise control for the "madness" of the answer — you set the target, mirostat constantly accelerates and brakes, instead of you adjusting temperature manually all the time.
:::

## What the Values Mean

| Value | Effect |
| --- | --- |
| `mirostat` off | Mikazuki default — mirostat inactive; the other parameters do the work. |
| `mirostat` on | Mirostat takes over surprise control; temperature/top_p/top_k are ignored by the backend. |
| `mirostat_tau` `0` | Mikazuki UI default — note: in vanilla llama.cpp the default is **5.0**; the 0 in the UI is not a "zero target" that makes mirostat stable, it is simply an untouched slider value. When enabling mirostat, set tau deliberately (the community commonly uses 3–5). |
| `mirostat_tau` `3`–`5` | The sweet range: lively text that still makes sense (the paper suggests 5 as a starting point). |
| `mirostat_eta` `1` | Mikazuki UI default — note: the vanilla llama.cpp default is **0.1**; a value of 1 makes the correction very aggressive. If the output feels unstable, lower it to 0.1. |

When it is worth touching: long experiments (a novel, multi-hour sessions) where a static temperature starts to feel "wrong" in the middle of the session — mirostat keeps the tone consistent without you moving sliders mid-story.

::: tip 🎯 Set tau & eta first, then switch it on
Mirostat only works on the llama.cpp backend. Before enabling the toggle, set `mirostat_tau` explicitly to 3–5 and `mirostat_eta` to 0.1 — remember, the UI defaults (0 and 1) are not llama.cpp's recommended choices, just neutral "untouched" positions.
:::

## If the Toggle Has No Effect

Mirostat is llama.cpp-specific. Other backends (ooba, Aphrodite, tabby) and all cloud providers ignore it: the toggle is on, the values are sent, the model's behavior does not change. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Temperature](../options/temperature) — ignored by the backend while mirostat is active; try it first before trying mirostat.
- [Smoothing](./smoothing) — another way to flatten the probability curve, without a feedback loop.
- [Min P](./min-p) — a more predictable comparison point among Local/Universal parameters.
