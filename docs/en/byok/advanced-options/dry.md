---
title: DRY
---

# DRY (`dry_multiplier`, `dry_base`, `dry_allowed_length`, `dry_sequence_breakers`)

DRY (Don't Repeat Yourself) detects **repeating patterns** — token sequences that have already appeared repeatedly in the history — then penalizes continuations that match the pattern. Its four keys:

- `dry_multiplier` — range **0–1**, step **0.01**, default **0** (community recommendation 0.8)
- `dry_base` — range **0–6**, step **0.01**, default **0** (recommendation 1.75)
- `dry_allowed_length` — range **0–10**, step **1**, default **0** (recommendation 2)
- `dry_sequence_breakers` — list, default `[]`

Unlike `repetition_penalty`/`frequency_penalty`, which punish individual words: DRY punishes PATTERNS — phrases, sentence structures, dialogue formulas. All four are in the **Local** category.

## How It Works

While generation runs (per kalomaze's explanation and the KoboldCpp wiki):

1. DRY finds the longest sequence that matches the preceding text.
2. The longer the match, the larger the penalty — exponential, controlled by `dry_base`.
3. `dry_allowed_length` = how many tokens of the match are ALLOWED through before the penalty kicks in (2 = short, natural repetitions still pass).
4. `dry_sequence_breakers` = separator strings (e.g. `"###"`, `"\n\n"`, quotation marks) that break pattern matching — important so DRY doesn't punish conversational structure that legitimately repeats (character names, dialogue formatting).

::: info 💡 Quick analogy
`repetition_penalty` punishes every word that sounds the same; DRY punishes the "song" — the melody of a phrase starting to play for the third time.
:::

## What the Numbers Mean

| Value | Effect |
| --- | --- |
| `dry_multiplier` `0` | Mikazuki default — DRY off. |
| `dry_multiplier` `0.8` | Community recommendation; clear effect without damaging style. |
| `dry_base` `1.75` | Community recommendation — curvature of the penalty curve. |
| `dry_allowed_length` `2` | Community recommendation; 2-token repetitions still forgiven. |
| `dry_allowed_length` `0` | UI default — penalty starts from the first match; too harsh for chat. |
| `dry_sequence_breakers` `[]` | Default — no breakers; add `"\n\n"` and quotation marks when enabling. |

When it's worth touching: when answers start "humming" — the same sentence structure repeating even though the words differ. Raise/lower `dry_multiplier` first; the other three fields rarely need moving away from the recommendations.

::: tip 🎯 Ready-to-use community preset
Multiplier 0.8, base 1.75, allowed_length 2, breakers `["\n\n", "\"", "###"]`. Keep `repetition_penalty` at the base panel's default 1.1; DRY replaces its role for pattern cases.
:::

## If the Slider Has No Effect

DRY is a Local-only parameter: it's sent as DRY fields that only certain koboldcpp/ooba/tabby/llama.cpp backends read. Other backends and providers silently ignore it — values are sent, model behavior doesn't change. Check your backend's docs, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Repetition Penalty](../options/repetition-penalty) — the individual-word penalty DRY replaces for pattern cases.
- [Frequency Penalty](../options/frequency-penalty) — `repetition_penalty`'s companion in the base panel.
