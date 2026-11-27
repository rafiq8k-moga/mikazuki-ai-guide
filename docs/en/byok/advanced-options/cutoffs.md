---
title: ETA & Epsilon Cutoff
---

# ETA & Epsilon Cutoff (`eta_cutoff`, `epsilon_cutoff`)

Two **local** parameters (supported by Aphrodite/llama.cpp) that trim candidates based on raw absolute probability: `eta_cutoff` with a range of **0 to 20**, a step of **0.0001**, and Mikazuki's default of **0 (= off)**; and `epsilon_cutoff` with a range of **0 to 9**, a step of **0.0001**, and a default of **0**.

## How It Works

Both come from the *truncation sampling* papers — two scientific functions working at the level of raw probabilities, not ratios or cumulative mass.

- `epsilon_cutoff`: discard candidates whose absolute probability falls below the value **ε**. A fixed cutting line.
- `eta_cutoff`: the **adaptive** version — the ε threshold moves with the distribution's entropy. A confident distribution → small threshold. A flat distribution → the threshold rises.

The step of **0.0001** exists because both operate on very small raw probabilities — differences at the fourth decimal genuinely matter at this scale.

::: info 💡 A quick analogy
Epsilon = a super-thin fixed cutting line, pinned in the same spot forever. Eta = a line that reads "how contested is the race" first, then sets its own position based on the mood.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `0` | Mikazuki's default — both off. |
| `epsilon_cutoff` `0.0002`–`0.0005` | The paper-recommended values; discard only the most extreme outliers. |
| `eta_cutoff` `0.00003`–`0.00006` | The paper values; a light effect that adapts to entropy. |

When is this worth touching? Almost never — these are research parameters. If the goal is "discard outliers", [Min P](./min-p) is far easier to read because its threshold scales relative to the top token.

::: tip 🎯 Leave them at 0
The default of 0 means neither is sent at all. The paper values only matter for Aphrodite/llama.cpp users who know exactly what they're tuning — for everyday roleplay needs, nothing is lost by leaving them at 0.
:::

## If the Slider Has No Impact

Both are **local-only** and supported only by a subset of backends (Aphrodite/llama.cpp). Other backends silently ignore them: the slider moves, the value gets sent, the model's behavior doesn't change. Check your backend's documentation before setting values here.

## See Also

- [Min P](./min-p) — dynamic-threshold trimming that is far easier to read.
- [Top A](./top-a) — trimming based on the squared top-token probability, part of the same family.
