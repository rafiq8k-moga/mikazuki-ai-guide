---
title: BOS & EOS Token
---

# BOS & EOS Token (`add_bos_token`, `ban_eos_token`)

Two token-level toggles in the **Local** category: `add_bos_token` (default **on/true**) controls whether the beginning-of-sequence token is prepended to your prompt, and `ban_eos_token` (default **off/false**) controls whether the model is forbidden from ending its answer on its own. Only local backends process them.

## How It Works

- **BOS (begin-of-sequence)** = the opening token that tells the model "the text starts here". Almost every model is trained to expect it at the front of each input.
- **EOS (end-of-sequence)** = the closing token. The model predicts it when it feels "done", and the backend stops the generation once EOS appears.

`add_bos_token` controls whether BOS is prepended to the prompt. `ban_eos_token` **forbids** the model from producing EOS — the answer will not stop "mid-breath" on its own. The risk: because the natural stop point is overridden, the answer can keep running until it hits `max_tokens`.

::: info 💡 Quick analogy
BOS = the opening bell the model was trained to hear; EOS = the closing bell — if the bell is banned, the orchestra keeps playing.
:::

## What the Values Mean

| Toggle | Value | Effect |
| --- | --- | --- |
| `add_bos_token` | On (default) | The prompt gets its opening token; behavior matches the model's training. |
| `add_bos_token` | Off | BOS is not sent; some models degrade in quality — not recommended without a reason. |
| `ban_eos_token` | Off (default) | The model may end its answer on its own; normal behavior. |
| `ban_eos_token` | On | EOS is banned; useful for forcing long answers, but the generation can run past the natural stopping point. |

::: tip 🎯 Leave both at their defaults
Ban EOS is only for the "model closes the conversation too quickly" case — and pair it with attention to [Max Tokens](../options/max-tokens), because an answer that will not stop on its own stops at your token limit instead.
:::

## If the Toggle Has No Effect

Both toggles only work on **Local** backends. Other backends and all cloud providers ignore them: the toggle is on, the values are sent, the model's behavior does not change. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [Skip Special Tokens](./skip-special-tokens) — controls whether control tokens like BOS/EOS show up in the answer text.
- [Max Tokens](../options/max-tokens) — the limit where generation stops when EOS is banned.
