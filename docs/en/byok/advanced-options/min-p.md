---
title: Min P
---

# Min P (`min_p`)

`min_p` is the modern version of `top_p`, introduced in the paper *"Turning Up the Heat: Min-p Sampling"* (arXiv). The accepted range is **0 to 1** with a step of **0.01**, and Mikazuki's default is **0 (= off)**.

The difference from `top_p`: `top_p` cuts at a **FIXED** cumulative probability mass, while `min_p` uses a **DYNAMIC** threshold — the threshold = `min_p × the top token's probability`. If the top token is very confident (say 90%), the threshold becomes high → distant candidates get discarded quickly. If the top token is hesitant (say 20%), the threshold stays low → the other candidates stay alive.

`min_p` is one of the two **Universal** parameters in this tab — accepted by nearly every provider, including cloud OpenAI-compatible endpoints.

## How It Works

Every time the model is about to write one word:

1. All candidates are sorted from most to least likely.
2. Compute the threshold: `min_p × p(token #1)`.
3. Every candidate with a probability below that threshold is discarded.
4. The survivors are renormalized and rolled as usual.

::: info 💡 A quick analogy
`top_p` is a fixed cutting line: "take until 95% of the total probability." `min_p` is a line that follows the mood — when the winner dominates, the line rises and sweeps away weak candidates; when the win is contested, the line drops and the race stays lively.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `0` | Mikazuki's default — off, nothing gets trimmed. |
| `0.05`–`0.1` | Common community values for roleplay: discard outliers without changing the flavor. |
| `0.3` | Strict — candidates below 30% × the winner are discarded; consistent answers. |
| `0.7`+ | Very aggressive; almost only the top token survives, approaching greedy. |

When is `min_p` worth touching? It's the natural replacement for `top_p` on models that support it. Because `min_p` scales relative to the model's confidence, you don't need to re-tune it every time you change `temperature` — the threshold adjusts itself. That's why the *local LLM* community often uses it as a `top_p` replacement.

::: tip 🎯 Start at 0.1
The default of 0 means off — the value isn't sent at all. If you want to try it, start at `0.1` and drop to `0.05` if it still feels too aggressive. `min_p` pairs well with [Top K](./top-k) because they work in different dimensions: `min_p` on a probability-ratio threshold, `top_k` on a candidate count.
:::

## If the Slider Has No Impact

As a Universal parameter, `min_p` is generally accepted by OpenAI-compatible providers. But backends that don't support it will **silently ignore it**: the slider moves, the value gets sent, the model's behavior doesn't change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Top K](./top-k) — the other Universal parameter, trimming by candidate count.
- [Top P](../options/top-p) — `min_p`'s predecessor with a fixed cutting line.
- [Temperature](../options/temperature) — the base slider most often paired with `min_p`.
