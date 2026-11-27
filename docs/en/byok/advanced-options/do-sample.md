---
title: DO Sample
---

# DO Sample (`do_sample`, `early_stopping`)

Two controls that determine the "decoding mode" of this entire sampler tab: the `do_sample` toggle (default **on (true)**) and the `early_stopping` toggle (default **off (false)**). Both follow the **Local** backend convention (ooba/HF). `do_sample` is the master switch — when it is off, nearly every other parameter in this section becomes irrelevant.

## How It Works

`do_sample` is the master switch between two decoding modes:

- **On = sampling** — the token is picked from the probability distribution with the help of `temperature`/`top_p`/`top_k`. This is the mode used in everyday chat.
- **Off = greedy decoding** — always the highest-probability token; every sampling parameter becomes irrelevant.

`early_stopping` is only relevant in beam search mode (non-sampling): when enabled, generation stops as soon as all beams find EOS, instead of waiting for the best beam to finish.

::: info 💡 Quick analogy
`do_sample` on = a ticketed auction (controlled surprise). Off = always pick the fastest winner — consistent answers, but stiff and prone to loops.
:::

## What the Values Mean

| Toggle | Value | Effect |
| --- | --- | --- |
| `do_sample` | On (default) | Sampling active — temperature, top_p, top_k, and every page in this section work. |
| `do_sample` | Off | Greedy; all sampling sliders are ignored — repetitive answers. |
| `early_stopping` | Off (default) | Beam search waits for the best beam to finish; tidy output. |
| `early_stopping` | On | Generation stops earlier in beam search; only relevant when sampling is off + a beam backend. |

::: tip 🎯 Don't touch it
Leave `do_sample` on. Turn it off only to test "is this problem from sampling or from the model".
:::

## If the Toggle Has No Effect

Both toggles follow the ooba/HF convention. Cloud providers do not expose them directly, but they have an implicit always-on equivalent (sampling is always active), so turning `do_sample` off in the UI changes nothing on the provider side. If you enable `early_stopping` without turning `do_sample` off, ordinary sampling backends ignore it — that is normal behavior. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Temperature](../options/temperature) — the main sampling parameter that only works while `do_sample` is on.
- [Top K](./top-k) — another candidate pruner that also depends on `do_sample`.
