---
title: Penalty Alpha
---

# Penalty Alpha (`penalty_alpha`)

`penalty_alpha` activates **contrastive search**, a decoding algorithm from the HF documentation. The accepted range is **0 to 5** with a step of **0.01**, and Mikazuki's default is **0 (= off)**. This parameter is **local-only**.

## How It Works

Contrastive search balances two pulls when picking a token:

1. **Coherence** — how similar the candidate is to the existing context.
2. **Degeneration avoidance** — how different the candidate is from the candidates already chosen before.

`penalty_alpha` sets the **weight** of the degeneration-avoidance side. The larger the value, the stronger the penalty against candidates resembling previous choices.

**Hard requirement: `top_k` > 1.** Top K acts as the pool of candidates that contrastive search evaluates. If `top_k` is 0/off, the effect of `penalty_alpha` never appears.

::: info 💡 A quick analogy
Like picking a travel route: stay in a sensible corridor (coherence), but don't take a road you've already driven twice (penalty).
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `0` | Mikazuki's default — off, normal decoding. |
| `0.5`–`0.6` | The HF-recommended values alongside `top_k` 4; consistent but not repetitive. |
| `> 1` | Penalty dominates; answers can drift away from the context. |

Mandatory note: set `top_k` to 4 (or any other value > 1) on the [Top K](./top-k) page for the effect to be visible. Without it, this slider is pure decoration.

::: tip 🎯 For experiments, not daily use
Values of 0.5–0.6 with `top_k` 4 are the starting point from the HF documentation — useful for experimenting with a "coherent without looping" style. This is not an everyday roleplay parameter; `repetition_penalty` is usually enough.
:::

## If the Slider Has No Impact

Contrastive search is a **local-only** parameter (HF/transformers-style implementations). Cloud providers and other backends silently ignore it: the slider moves, the value gets sent, the model's behavior doesn't change. Also remember the `top_k` > 1 requirement — the most common reason this slider "does nothing" is that Top K is still 0.

To reduce repetition in a more universal way, see [Repetition Penalty](../options/repetition-penalty).

## See Also

- [Top K](./top-k) — the mandatory partner; contrastive search is inactive without `top_k` > 1.
- [Repetition Penalty](../options/repetition-penalty) — the standard way to reduce repetition.
