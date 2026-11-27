---
title: Temperature Last
---

# Temperature Last (`temperature_last`)

A toggle that controls the **execution order** of temperature within the backend's sampler chain. Default **off (false)**. It belongs to the **Local** category — only the ooba/tabby backends process it.

## How It Works

The sampler chain has an ORDER. By default: temperature executes first, then the pruners (`top_p`, `top_k`, `min_p`, etc.). When the toggle is enabled, temperature is moved to the **END** of the chain.

Practical effect: pruning happens on the RAW distribution (the model's original probabilities), and only then does temperature remix the pruned result — each control becomes purer and more predictable. This combination is popular in the community for reconciling a low `top_p` with a high temperature.

::: info 💡 Quick analogy
In the default order, temperature salts the soup first and then it is strained; temperature-last strains first and salts afterward — the salt is not lost in the strainer.
:::

## What the Values Mean

| Value | Effect |
| --- | --- |
| Off (default) | The backend's standard sampler order; behavior as in the general documentation. |
| On | Temperature executes after top_p/top_k/min_p; the prune-then-remix combination is more predictable. |

::: tip 🎯 Only relevant if you use pruner sliders
This toggle matters only if you actively use the pruner sliders (min_p/top_p). If everything is still at default, the effect is invisible.
:::

## If the Toggle Has No Effect

This toggle is Local-only: only ooba/tabby process it. Other backends ignore it — the toggle is on, the value is sent, the model's behavior does not change. Cloud providers have no equivalent either. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Temperature](../options/temperature) — the parameter whose order this toggle rearranges.
- [Top P](../options/top-p) — the pruner most often combined with temperature-last.
- [Min P](./min-p) — another pruner affected by the execution order.
