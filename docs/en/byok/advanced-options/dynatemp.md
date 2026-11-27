---
title: DynaTemp
---

# DynaTemp (`dynatemp_range`, `dynatemp_exponent`)

DynaTemp (*Dynamic Temperature*) works through two sliders: `dynatemp_range` with a range of **0 to 20** (step **0.01**, Mikazuki's default **0**), and `dynatemp_exponent` with a range of **0 to 20** (step **0.01**, default **1**). Both apply at the **Local** scope.

## How It Works

Based on the KoboldCpp wiki: Dynamic Temperature makes the effective temperature FLUCTUATE between tokens — from `temperature - range` to `temperature + range` — with a fluctuation pattern that follows the context's entropy: a confident distribution → temperature drops toward the bottom; a hesitant distribution → rises toward the top (or the other way around, depending on the curve). `dynatemp_exponent` shapes the curve of how aggressive the fluctuation is.

::: info 💡 A quick analogy
A static temperature is an engine running at a fixed RPM; dynatemp is an engine whose accelerator follows the terrain — steady on the straight, bold on the climb.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `dynatemp_range` `0` | Mikazuki's default — off, static temperature. |
| `dynatemp_range` `0.5`–`1` | Light fluctuation around the panel's base temperature; common community spot. |
| `dynatemp_range` `> 2` | Big swings; answers become token-by-token lucky draws. |
| `dynatemp_exponent` `1` | Default — a linear fluctuation curve. |
| `dynatemp_exponent` `> 1` | Fluctuation leans toward the confident direction (more consistent); `< 1` leans creative. |

When is DynaTemp worth touching? When you experience "great start, boring ending" (or the reverse) within one long answer — dynatemp makes the energy change across the generation instead of staying uniform from beginning to end.

::: tip 🎯 Start at range 0.5
Start with `dynatemp_range` **0.5** on top of the default temperature of **0.85**. [Smoothing](./smoothing) is an alternative with a similar goal but different mechanics — try both, pick whichever suits your model.
:::

## If the Slider Has No Impact

DynaTemp applies at the **Local** scope (supported by backends such as KoboldCpp and ooba). OpenAI-compatible cloud providers generally don't know it and will **silently ignore it**: the slider moves, the value gets sent, the model's behavior doesn't change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Temperature](../options/temperature) — the base slider whose value becomes the center point of dynatemp's fluctuation.
- [Smoothing](./smoothing) — an alternative with a similar goal, different mechanics.
- [XTC](./xtc) — another approach against monotonous answers.
