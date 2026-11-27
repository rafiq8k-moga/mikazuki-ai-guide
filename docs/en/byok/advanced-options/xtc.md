---
title: XTC
---

# XTC (`xtc_threshold`, `xtc_probability`)

XTC (*Exclude Top Choices*) works through two sliders: `xtc_threshold` with a range of **0 to 1** (step **0.01**, Mikazuki's default **0** — community recommendation **0.1**), and `xtc_probability` with a range of **0 to 1** (step **0.01**, Mikazuki's default **0** — community recommendation **0.5**). Both apply at the **Local** scope.

## How It Works

Based on the SillyTavern docs (original concept by Kalomaze): on every token, WITH a probability of `xtc_probability`, XTC discards all candidates whose probability is ABOVE `xtc_threshold` EXCEPT for the last candidate still above that threshold. The effect: the most *likely* tokens are randomly "banned", forcing the model to take unusual routes. This trick turns out to be excellent at breaking roleplay habits — salutation formulas ("Good morning, how are you today?"), clichéd metaphors, and repeating sentence patterns.

::: info 💡 A quick analogy
Like challenging yourself with "the word 'mist' is banned today" — not because the word is bad, but because the model leans on it too often.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `xtc_probability` `0` | Mikazuki's default — XTC never triggers (off). |
| `xtc_probability` `0.5` | Community recommendation — half of all tokens experience the top-choice ban. |
| `xtc_threshold` `0.1` | Community recommendation — candidates above 10% probability become the ban's victims. |
| High `xtc_threshold` (e.g. `0.5`) | Only a dominant winner gets discarded; subtle effect. |

When is XTC worth touching? When answers feel "formulaic" even after raising [temperature](../options/temperature) — XTC targets structural habits, not just randomness.

::: tip 🎯 Community preset: threshold 0.1, probability 0.5
Start with `xtc_threshold` **0.1** and `xtc_probability` **0.5**. Don't enable it when you need precise answers (coding, factual work) — random bans reduce accuracy.
:::

## If the Slider Has No Impact

XTC applies at the **Local** scope — OpenAI-compatible cloud providers generally don't know it and will **silently ignore it**: the slider moves, the value gets sent, the model's behavior doesn't change. Check your provider's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [DynaTemp](./dynatemp) — another approach against monotonous answers.
- [Smoothing](./smoothing) — an alternative candidate-distribution balancer.
- [Temperature](../options/temperature) — the base slider most often paired with XTC.
