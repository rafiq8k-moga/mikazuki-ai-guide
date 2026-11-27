---
title: Skip Special Tokens
---

# Skip Special Tokens (`skip_special_tokens`)

A toggle (default **on/true**) that controls whether the tokenizer's control tokens are hidden from the answer text you see. It belongs to the **Local** category — only local backends process it.

## How It Works

The tokenizer has control tokens — BOS/EOS, padding, internal markup — that are not actual text. This toggle controls whether control tokens that make it into the generation output are **hidden** from the answer text you see:

- **On**: clean answers, no control tokens.
- **Off**: raw control tokens appear too — useful for debugging generation format.

::: info 💡 Quick analogy
Like movie subtitles: on, you only see the dialogue; off, the production notes show up too.
:::

## What the Values Mean

| Value | Effect |
| --- | --- |
| On (default) | The answer text is clean of control tokens. |
| Off | Control tokens (e.g. `<s>`, `</s>`) appear in the text — debug mode, not daily mode. |

::: tip 🎯 Leave it on
Turn it off only while investigating why the generation format feels odd — for example, to confirm whether the backend is sending control tokens into the final output.
:::

## If the Toggle Has No Effect

This toggle only works on **Local** backends. Other backends and all cloud providers ignore it: the toggle is on, the value is sent, the model's behavior does not change. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [BOS & EOS Token](./bos-eos-tokens) — the control tokens most likely to appear in output when this toggle is off.
- [OpenAI Compatible](../../providers/openaicompat) — notes on non-native provider behavior.
