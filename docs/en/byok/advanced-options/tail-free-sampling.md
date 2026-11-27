---
title: Tail Free Sampling
---

# Tail Free Sampling (`tail_free_sampling`)

`tail_free_sampling` (TFS) reads the **shape of the curve** of candidate probabilities, not a fixed mass percentage. Accepted range is **0 to 1** with a step of **0.001**, and the Mikazuki default is **1 (= off)**. This is a **Local** parameter.

## How It Works

Every time the model is about to write one token:

1. All candidates are sorted from most likely to least likely.
2. Find the "second plateau" — the point where the probabilities stop dropping steeply and start leveling off.
3. Discard every candidate below that point.
4. The remainder is renormalized and sampled as usual.

The parameter controls how much "tail" is kept after the second turning point. This second-cliff logic was also popularized by kalomaze's gist in the local LLM community.

::: info 💡 Quick analogy
Like watching the probability curve descend: there are two cliffs, and TFS cuts after the second cliff — not at a fixed percentage of mass.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `1.0` | Mikazuki default — off. |
| `0.95` | Common in the community; prunes the long tail of candidates that almost never win. |
| `< 0.9` | Cuts too deep; variation becomes stiff. |

::: tip 🎯 Set and forget
TFS is the old precursor of `top_p`/`min_p`. These days `min_p` is generally the preferred choice. If you are new to this tab, start there.
:::

## If the Slider Has No Effect

As a Local parameter, `tail_free_sampling` is unknown to cloud providers — if sent, it will be **silently ignored**: the slider moves, the value is transmitted, and the model's behavior does not change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Typical P](./typical-p) — the other local pruner based on distribution shape.
- [Min P](./min-p) — TFS's de facto successor on local backends.
