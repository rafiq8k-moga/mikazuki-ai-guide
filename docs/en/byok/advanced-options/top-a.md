---
title: Top A
---

# Top A (`top_a`)

`top_a` is the experimental cousin of `min_p`. Accepted range is **0 to 1** with a step of **0.01**, and the Mikazuki default is **0 (= off)**. This is a **Local** parameter — only local backends recognize it.

## How It Works

Every time the model is about to write one token:

1. All candidates are sorted from most likely to least likely.
2. Compute the threshold: `top_a × p(token #1)²` — note the squared term.
3. All candidates with probability below that threshold are discarded.
4. The remainder is renormalized and sampled as usual.

Because the threshold is squared against the top token's probability, the effect is **far more aggressive** than `min_p` at values that look identical: the more dominant the winner, the more brutal the sweep. This formula was popularized by kalomaze's gist in the local LLM community.

::: info 💡 Quick analogy
Like `min_p` but with the cut line squared — the more dominant the winner, the more brutal the sweep.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `0` | Mikazuki default — off. |
| `0.05`–`0.1` | Common community working point (small values already bite because of the squared effect). |
| `0.3`+ | Very aggressive pruning; answers tend to become monotone. |

::: tip 🎯 Set and forget
`top_a` is only relevant on local backends that support it (Aphrodite/exllamav2 derivatives). If `min_p` already feels right, there is usually no reason to touch `top_a`.
:::

## If the Slider Has No Effect

As a Local parameter, `top_a` is unknown to cloud providers — if sent, it will be **silently ignored**: the slider moves, the value is transmitted, and the model's behavior does not change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Min P](./min-p) — the non-squared version of the same ratio-threshold idea.
- [Top K](./top-k) — prunes by candidate count.
- [Top P](../options/top-p) — the ancestor of the distribution-pruning family.
