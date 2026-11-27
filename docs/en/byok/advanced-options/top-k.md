---
title: Top K
---

# Top K (`top_k`)

`top_k` trims the candidate words by **COUNT**, not by probability mass: only the top K words may join the roll. The accepted range is **0 to 100** with a step of **1**, and Mikazuki's default is **0 (= off)**.

`top_k` is one of the two **Universal** parameters in this tab — accepted by nearly every provider, including cloud OpenAI-compatible endpoints.

## How It Works

Every time the model is about to write one word, all candidates are sorted from most to least likely, and only the **top K** are kept — the rest are discarded no matter their probability. The surviving candidates are then renormalized and rolled as usual.

::: info 💡 A quick analogy
Not "take until 90% of the total probability" like `top_p`, but "take the top 40 people on the list, however small the score gap". Rank 41 is out, even if its score is a hair below rank 40's.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `0` | Mikazuki's default — off. |
| `20`–`40` | The classic local LLM community range (e.g. 40): healthy variety, outliers thrown away. |
| `80`–`100` | Very loose; practically the same as off for most distributions. |

When is `top_k` worth touching? Treat it as an extra safety net on top of [Temperature](../options/temperature) and [Top P](../options/top-p): candidates below rank K can never win, even when a high `temperature` loosens the distribution. It fits well when you're pushing creativity but still want to veto the most far-fetched candidates.

::: tip 🎯 20–40 is the safe spot
If you enable it, `20`–`40` is the safe range. Don't swap the concept with `top_p`: `top_k` **counts candidates**, `top_p` **counts the percentage** of probability mass. Two different axes — one stops at a number, one stops at a cumulative percentage.
:::

## If the Slider Has No Impact

`top_k` is also Universal, but with a caveat: some cloud endpoints only accept `top_k` on certain models (e.g. reasoning variants) and ignore it on others. If the slider moves but you feel no effect, check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Min P](./min-p) — the other Universal parameter, trimming by a probability-ratio threshold.
- [Top P](../options/top-p) — probability-mass-based trimming, often confused with `top_k`.
