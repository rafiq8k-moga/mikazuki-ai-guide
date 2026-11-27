---
title: Token Healing
---

# Token Healing (`token_healing`)

Token Healing is a toggle (default **on/true**) that tidies the boundary between your prompt and the model's generation at the tokenizer level. It belongs to the **Local** category — only local backends (the exllamav2/ooba family) process it.

## How It Works

The tokenizer sometimes "splits" a word at the boundary between your prompt and the generation. Example: your prompt ends with `http`, and the generation tokenizer starts with a token containing `://` — producing odd text like `http:://`. Another example: a closing quote in the prompt that "sticks" to the first word of the answer.

Token healing works like this:

1. The last few tokens of the prompt are rolled back (undone).
2. The prompt/generation boundary is regenerated naturally, as if the text were whole from the start.

::: info 💡 Quick analogy
Like joining two pieces of fabric: without healing, the seam shows; healing re-stitches the joint so the pattern flows.
:::

## What the Values Mean

| Value | Effect |
| --- | --- |
| On (default) | The prompt/generation boundary is tidied automatically; safe for every case. |
| Off | Generation starts exactly from the prompt's last token; rarely needed, except for tokenizer experiments. |

::: tip 🎯 Leave it on
The effect is most visible in prompts that end with a partial string — a half-finished URL, a quote mark, or a code fragment. The toggle does not hurt other cases, so there is no reason to turn it off in daily use.
:::

## If the Toggle Has No Effect

Token healing only works on **Local** backends (the exllamav2/ooba family). Other backends and all cloud providers ignore it: the toggle is on, the value is sent, the model's behavior does not change. Check your backend's documentation, or see the [OpenAI Compatible](../../providers/openaicompat) page for notes on non-native endpoint behavior.

## See Also

- [BOS & EOS Token](./bos-eos-tokens) — another token-level toggle that only applies on Local backends.
- [OpenAI Compatible](../../providers/openaicompat) — notes on non-native provider behavior.
