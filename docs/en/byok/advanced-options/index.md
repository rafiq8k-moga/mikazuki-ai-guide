---
title: Advanced Options
---

# Advanced Options

The **Samplers & Toggles** tab in the engine settings (`/settings/engine`) holds a set of advanced sampling parameters inherited from the *local LLM* ecosystem (koboldcpp, oobabooga, llama.cpp, Aphrodite, tabbyAPI). Every parameter is off (or neutral) by default — meaning you can explore freely without breaking the chat behavior you already have.

Two big groups:

- **Universal** — accepted by almost every provider, including OpenAI-compatible cloud endpoints. Only two parameters: `min_p` and `top_k`.
- **Local** — only processed by specific backends (koboldcpp / ooba / llamacpp / Aphrodite / tabby). Cloud providers generally ignore or reject these, so they act as a "stored preset" for when you move to local models.

| # | Parameter | Keys | Range | Default | One-liner |
| --- | --- | --- | --- | --- | --- |
| 1 | [`Min P`](./min-p) | `min_p` | 0-1 | 0 | Dynamic threshold proportional to the top token's probability |
| 2 | [`Top K`](./top-k) | `top_k` | 0-100 | 0 (= off) | Limit candidates to the top K tokens |
| 3 | [`Top A`](./top-a) | `top_a` | 0-1 | 0 (= off) | Cut candidates above A × top probability squared |
| 4 | [`Typical P`](./typical-p) | `typical_p` | 0-1 | 1 (= off) | Filter candidates whose probability is "too typical" |
| 5 | [`Tail Free Sampling`](./tail-free-sampling) | `tail_free_sampling` | 0-1 | 1 (= off) | Discard the distribution "tail" after the second plateau |
| 6 | [`Smoothing`](./smoothing) | `smoothing_factor`, `smoothing_curve` | 0-10 / 1-5 | 0 / 1 | Flatten the token probability curve so output stays creative but sensible |
| 7 | [`ETA & Epsilon Cutoff`](./cutoffs) | `eta_cutoff`, `epsilon_cutoff` | 0-20 / 0-9 | 0 / 0 | Two scientific ways to drop low-probability candidates |
| 8 | [`Penalty Alpha`](./penalty-alpha) | `penalty_alpha` | 0-5 | 0 | Contrastive search: balance exploration vs staying on track |
| 9 | [`Mirostat`](./mirostat) | `mirostat`, `mirostat_tau`, `mirostat_eta` | off/on | off | Automatically control output "surprise" via feedback |
| 10 | [`DRY`](./dry) | `dry_multiplier`, `dry_base`, `dry_allowed_length`, `dry_sequence_breakers` | 0-1 / 0-6 / 0-10 / list | 0 / 0 / 0 / `[]` | Anti-repetition that punishes patterns, not words |
| 11 | [`XTC`](./xtc) | `xtc_threshold`, `xtc_probability` | 0-1 / 0-1 | 0 / 0 | Drop the most likely token so the model takes an unexpected route |
| 12 | [`DynaTemp`](./dynatemp) | `dynatemp_range`, `dynatemp_exponent` | 0-20 / 0-20 | 0 / 1 | Temperature that fluctuates around its value |
| 13 | [`Token Healing`](./token-healing) | `token_healing` | on/off | On | Fix tokens "split" at the prompt/generation boundary |
| 14 | [`BOS & EOS Token`](./bos-eos-tokens) | `add_bos_token`, `ban_eos_token` | on/off | On / Off | Control the generation's opening and closing tokens |
| 15 | [`Skip Special Tokens`](./skip-special-tokens) | `skip_special_tokens` | on/off | On | Hide control tokens from the reply text |
| 16 | [`DO Sample`](./do-sample) | `do_sample`, `early_stopping` | on/off | On / Off | Master sampling switch + early stopping for beam search |
| 17 | [`Temperature Last`](./temperature-last) | `temperature_last` | on/off | Off | Move temperature to the end of the sampler chain |
| 18 | [`CFG Scale & Negative Prompt`](./cfg) | `cfg_scale`, `negative_prompt` | 1-3 / 4000 char | 1 / (empty) | Steer the reply away from a negative description |

::: tip 🎯 Where to start
You almost never need all 18 of these parameters at once. For everyday roleplay, the three that most often give a real effect are [Min P](./min-p), [Top K](./top-k), and [Frequency Penalty](../options/frequency-penalty) in the basic panel. Leave the rest at their defaults until you have a specific reason.
:::

## Default values are not sent

Parameters left at their default value are **not sent** in the request at all (no-op drop). This means providers that don't know the advanced parameters never see them — nothing leaks, nothing gets rejected. Only once you move a slider away from its default does the value join the payload.
