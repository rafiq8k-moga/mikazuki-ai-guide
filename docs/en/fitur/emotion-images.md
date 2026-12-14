---
title: Emotion Images
---

# Emotion Images

Some characters come with **emotion image packs**: a set of facial expressions made specifically for that character. While chatting, the character can switch expressions automatically to match its replies — happy when joking, blushing when complimented, sad when the story gets heavy.

## How it works

1. While a reply is being generated, the AI picks a fitting expression **directly inside its own reply** — via emotion tags inserted between the narration. There is no second AI call, so the process is automatic and fast.
2. The AI may only choose from the list of expressions available for that character; it cannot invent expressions outside the list.
3. Valid tags are rendered as **inline** expression images: they appear right after the narration or dialogue line they express. The expression can change several times within a single reply, following the flow of the story — for example from neutral, to surprised, then to smiling.
4. Tags that don't match the character's expression list are silently discarded and never shown as text or images.

## Who provides the images

Emotion image packs are provided by **admins or character creators**. Each image carries a credit link to its usage-permission page — see [Emotion Image Usage Permission](/izin-penggunaan-gambar-emosi) for the usage rules and how to request permission.

Characters without an emotion image pack show no images at all: tags are never injected into their instructions, and replies display as plain text.

::: tip Expressions follow the story
Because tags are placed inline, a single long reply can display several different expressions as the mood of the story shifts.
:::

<!-- TODO: screenshot: bubble with different expressions -->
