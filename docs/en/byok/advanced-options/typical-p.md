---
title: Typical P
---

# Typical P (`typical_p`)

`typical_p` filters candidates not from the TOP, but based on how "typical" they are for the distribution. The concept comes from the paper *"Locally Typical Sampling"* (arXiv:2202.00666). Accepted range is **0 to 1** with a step of **0.01**, and the Mikazuki default is **1 (= off)**. This is a **Local** parameter.

## How It Works

Every time the model is about to write one token:

1. Compute the entropy of the candidate distribution.
2. Keep the candidates whose negative-log probability mass is closest to that entropy — the "most typical possible" candidates.
3. Candidates that are too surprising AND candidates that are too clichéd are both filtered out.
4. The remainder is renormalized and sampled as usual.

::: info 💡 Quick analogy
Like filtering a sentence: drop the words that are too weird and the words that are too on-autopilot, keep the balanced ones.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `1.0` | Mikazuki default — off (no typicality filter). |
| `0.9`–`0.95` | Light filter, common community setting. |
| `< 0.5` | Aggressive; the model loses many perfectly reasonable candidates and answers can get weird. |

Special note: **this filter's direction is inverted** compared to the other parameters on this tab — you lower the value from the default to turn it on.

::: tip 🎯 Leave it at 1.0
The effect is subtle and backend-dependent. Leave it at `1.0` unless you are deliberately experimenting.
:::

## If the Slider Has No Effect

As a Local parameter, `typical_p` is unknown to cloud providers — if sent, it will be **silently ignored**: the slider moves, the value is transmitted, and the model's behavior does not change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Tail Free Sampling](./tail-free-sampling) — the other local pruner that reads the shape of the probability curve.
- [Top P](../options/top-p) — the classic cumulative-mass pruner.
