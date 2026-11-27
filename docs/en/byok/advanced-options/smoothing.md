---
title: Smoothing
---

# Smoothing (`smoothing_factor`)

Smoothing is a family of **local** parameters that flattens the shape of the token probability distribution before sampling. Two keys work as a pair: `smoothing_factor` with a range of **0 to 10**, a step of **0.01**, and Mikazuki's default of **0 (= off)**; and `smoothing_curve` with a range of **1 to 5**, a step of **0.01**, and a default of **1**.

## How It Works

The technique was popularized through Kalomaze's implementation (exllamav2/koboldcpp), based on an exponent from the *transformer temperature paper*. The core idea: apply a curve that **FLATTENS** the shape of the distribution — small candidates' probabilities get raised, large candidates' probabilities get lowered.

The result has two sides: answer variety widens because fringe candidates come back to life, but outlier "junk" candidates still don't get a chance to win, because the peak of the distribution doesn't disappear — it only softens.

- `smoothing_factor` controls the **strength** of the effect. The larger the value, the flatter the distribution.
- `smoothing_curve` shapes the **curvature** of the curve — how the flattening is applied across the distribution.

::: info 💡 A quick analogy
Like pressing the `temperature` heat curve until it smooths out: the peak doesn't sag, the valleys lift along with it. Mid-tier candidates get a stage without the winner being dethroned.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `smoothing_factor` `0` | Mikazuki's default — off. |
| `smoothing_factor` `0.5`–`1.5` | The common range: creativity rises, coherence stays safe. |
| `smoothing_factor` `> 3` | Distribution too flat; answers get lively but messy. |
| `smoothing_curve` `1` | Default — the standard curve shape. |
| `smoothing_curve` `2`–`3` | Gentler curvature, usually paired with a low factor. |

## If the Slider Has No Impact

Smoothing is a **local-only** parameter — only the exllamav2/koboldcpp implementations apply it. Cloud providers and other backends will **silently ignore it**: the slider moves, the value gets sent, the model's behavior doesn't change.

For a similar flattening effect that is more universal, start with [Temperature](../options/temperature); for variety through dynamic trimming, see the companion page [Dynatemp](./dynatemp).

## See Also

- [Temperature](../options/temperature) — the base slider most often paired with smoothing.
- [Dynatemp](./dynatemp) — another approach to shaping the heat curve dynamically.
- [Min P](./min-p) — dynamic-threshold trimming, an alternative way to raise variety.
