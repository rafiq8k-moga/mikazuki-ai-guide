---
title: Character Import
---

# Character Import

Have a character card from somewhere else? You can **import it into Mikazuki AI** — complete with name, description, personality, example dialogues, greetings, and the lorebook attached to the card. Imported characters are saved as **local characters** on your device.

## Supported formats

| Format | Notes |
|--------|-------|
| **V3** card (`chara_card_v3`) | Detected from the `spec` field in the JSON |
| **V2** card (`chara_card_v2`) | Detected from the `spec` field in the JSON |
| **V1** card (legacy) | JSON with `name` + `description` |
| **PNG** with `chara` data | Card embedded in the PNG image's `tEXt` chunk |
| **CharX** (`.charx`, ZIP) | Must contain `card.json` inside the archive |

**Automatic detection order** (first match wins): V3 → V2 → V1 → PNG `chara` → CharX. You don't need to pick a format — just select the file.

## How to import

1. Open the **create character** page (the local characters section).
2. Open the **import dialog** and choose a file (`.json`, `.png`, or `.charx`).
3. The system detects the format automatically and shows a **preview**: avatar, name, number of greetings (including *alternate greetings*), and the number of book entries found.
4. Review the preview and **confirm**. Nothing is written to storage until you confirm.

## What happens on save

- The **book on the card** (`character_book`) is split into its own lorebook bound to that character — connected automatically, and editable through the regular lorebook editor.
- Unknown fields on V2/V3 cards are still **saved as-is** in the extensions section, never silently discarded.
- Avatars exceeding the local character size limit are replaced, with a warning shown in the preview.

## Limitations

::: warning Risu formats not supported yet
`.risu`, `.rcc`, and `.risup` files **cannot be imported yet** — the Risu format decoder isn't available and such imports are rejected outright with a clear message.
:::

- **Encrypted CharX** is not supported.
- **PNG without a `chara` chunk** is rejected — that's a plain PNG, not a character card.
- **V1** cards carry neither *alternate greetings* nor a book; both are left empty with a warning.
- Corrupted files are rejected with a per-format message, and your original file stays intact.

To manage your own characters after importing, see [Your Characters](/en/fitur/your-characters) and [Character Data](/en/fitur/character-data).

<!-- TODO: screenshot: import dialog -->
