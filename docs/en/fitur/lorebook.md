---
title: Lorebook
---

# Lorebook

A lorebook (memory book) is a collection of named text entries with **keywords**. The text is only sent to the model **when its keywords appear** in the conversation. You write a note once, give it a set of keywords, and the system handles the rest: the moment a keyword shows up in your chat, the note is injected into the prompt; when it does not, the entry stays dormant and costs no tokens at all.

This is what separates a lorebook from regular memory. Memory is always on — every word in it rides along with every message, so you have to keep it small. A lorebook can hold far more material (world rules, kingdom histories, custom terms, writing style) without bloating every message, because only the parts relevant to the current conversation are activated.

A lorebook is a good fit for:

- **World rules** — magic systems, geography, factions, technology in your story world.
- **Custom terms** — names of secondary characters, organizations, places, or jargon that rarely comes up.
- **Continuity** — important facts that are easy to lose after hundreds of messages.
- **Style instructions** — writing guidance that only matters for certain topics.

For the big picture on how a character remembers you automatically, see [Memory & Summary](/en/fitur/memories-summaries). For model behavior settings such as temperature and response length, see [Basic Parameters](/en/byok/parameter-dasar).

## How a lorebook works

### Activation via keywords

On every chat turn, the system scans the **last N messages** of the conversation and matches them against each entry's keywords. When any keyword of an entry is found, that entry is **activated** and its text is injected into the system prompt inside a dedicated `<LOREBOOK>` section.

- Plain keywords match **on word boundaries**, **case-insensitively**. The keyword `dungeon` matches "dungeon", "Dungeon", and "dungeons".
- An entry activates if **any one** of its keywords matches — they do not all have to appear.

### Scan depth

**Scan depth** (default **50**) controls how many recent messages are scanned for keyword matches. A higher value means the system "remembers" more context when deciding which entries are relevant — but matching also becomes heavier. The default is right for most cases.

### Regex keywords

Besides plain keywords, a keyword can be written as a **regex pattern**: wrap the pattern in slashes and add flags, for example `/dungeon|maze/i`. Patterns like this match with far more flexibility — several word variants at once within a single keyword.

- Supported flags: `i` (case-insensitive), `m` (multiline), `s` (dotall).
- An **invalid regex is skipped safely**: the entry can still match via its other keywords, and no error interrupts your chat.

### Constant: always-on entries

An entry marked **Constant** is always included in the prompt **without needing a keyword match**, as long as it fits the budget. Because keywords are not needed, the keyword field is not used and is cleared automatically when you turn constant on.

Constant is right for material that must apply to every message: fundamental world rules, writing style instructions, or story framing that must never drop out. Keep in mind that a constant entry **costs tokens on every turn**, so reserve it for genuinely essential material and leave everything else keyword-driven.

### Priority and weight

Two numbers control ordering and forgiveness when tokens are tight:

- **Priority** (0–10, default 5): when the budget cannot fit every active entry, entries with a **higher priority are included first**. Think of it as "who absolutely must be present".
- **Weight** (-100 to 100, default 0): for entries with equal priority, weight orders the **text order in the prompt** — higher weight appears lower in the rendered section. Think of it as "shelf arrangement".

### Token budget

**Token budget** (default **500**) caps the maximum tokens of lorebook text injected per chat turn. Entries are considered for inclusion sorted by **highest priority first**, then by **recency of last match** — the system adds them one by one while they fit.

The behavior is now smarter: if an entry **alone would not fit** in the remaining budget, that entry is **skipped** and the next, smaller entries are **still included**. Previously, a single oversized entry could cause everything after it to be cut off. The result: small important entries survive even when a big one does not fit.

::: tip Keep entries lean
Short entries are far more likely to fit in the budget. If you have long material, split it into several small entries with different keywords — only the relevant ones will activate.
:::

## Managing lorebooks on the Character Data page

All lorebooks are managed from one place:

1. Open a chat with a character (one-on-one).
2. In the topbar, press the **person icon** to the left of the three-dot menu to open the **Character Data** page.
3. Go to the **Lorebook** tab.

This page is the same place as the other memory tabs — **Profile**, **Summary**, and **Memories** — but lorebook has its own tab. The Character Data page is **not available in group chats**; lorebooks only work in one-on-one chats.

### Limits

| Limit | Value |
| --- | --- |
| Books per user (all scopes combined) | max **20** |
| Entries per book | max **50** |
| Entry text | max **2,000** characters |
| Book name / entry name | max **100** characters |
| Keywords per entry | max **20** |

### Book fields

| Field | Description |
| --- | --- |
| **Name** | A label for you, up to 100 characters. Not sent to the model as content. |
| **Scope** | Set when the book is created and **cannot be changed afterwards**: `chat` = only this conversation; `character` = every chat with that character. Character-scope books require the character to be chosen; chat-scope books are tied to the currently open chat. |
| **Enabled** | Per-book toggle. Turn it off to pause the whole book without deleting it. |
| **Scan depth** | How many recent messages are scanned for keywords (default 50). |
| **Token budget** | Maximum tokens of lorebook text injected per turn (default 500). |

### Entry fields

| Field | Description |
| --- | --- |
| **Name** | Internal label, up to 100 characters. |
| **Entry** | The text sent to the model, up to 2,000 characters. Supports the `{{char}}` and `{{user}}` placeholders, which are replaced with the character name and your persona name. |
| **Keywords** | Up to 20 keywords, comma-separated. The entry activates if **any one** keyword appears in the scanned messages. Can also be a regex such as `/dungeon|maze/i`. Disabled and cleared automatically when Constant is on. |
| **Constant** | When on, the entry is **always** included without keywords — costing tokens every turn within the budget. Available in both the editor and the creation form. |
| **Priority** | 0–10, default 5. Higher priority is included first when the budget is tight. |
| **Weight** | -100 to 100, default 0. Orders the text in the prompt for entries with equal priority (higher weight appears lower). |
| **Enabled** | Per-entry toggle to pause without deleting. |

### The full editor in the Lorebook tab

Previously the Lorebook tab only let you create single-entry books and delete books; full editing lived in Settings. The tab now has a **complete editor**, so you never have to leave the chat to tidy up your lorebook:

- Every book row is **expandable**, showing all of its entries plus a scope badge (`chat` or `character`).
- Per entry you can edit: **name**, **entry text**, **keywords** (comma-separated input — disabled and cleared when constant is on), the **constant checkbox**, **priority** (0–10), **weight** (-100 to 100), the **enabled toggle**, and **delete** the entry.
- An **add entry** button lets you append new entries to an existing book, up to the 50-entry cap — when full, a hint tells you so.
- The **creation form** now accepts **multiple entries at once** (previously only one), with the same per-entry fields as the editor.
- The save button sends the **entire entry list** of that book (replace-all semantics, not a partial append).
- A **delete book** button with a confirmation prompt.

::: warning Scope cannot be changed
A book's scope is locked at creation. If you picked the wrong scope (say, `chat` when you meant it for every chat with that character), create a new book with the correct scope and move your entries over.
:::

## Create Lorebook with AI — the Lorebook Wizard

A **VIP-only** feature: a wizard that turns a selected slice of your actual chat history into draft lorebook entries automatically. Instead of writing world rules from scratch, let the AI read your conversation and suggest the entries.

### Step 1: pick a message range

1. In the Lorebook tab, next to the **New lorebook** button, press **Create Lorebook with AI** (Sparkles icon). If you are a free user, a **"VIP-only feature"** popup appears with an upgrade button. VIP users go straight into the wizard.
2. Your chat history (stored on your device) is shown as a numbered message list with role badges (user/assistant).
3. Choose a range in two ways, which you can combine:
   - **Type the from/to numbers**, or
   - **Click one message** to anchor the start, then click another for the end.
4. Up to **200 messages** per generation. If your selection is larger, the generate button disables with a hint explaining why.

### Step 2: generate

1. Choose the **scope** of the book to create (chat or character) and give it a **name**.
2. Press generate. The job runs **on the server** on the VIP AI pool, so it takes a little while — the page **polls the status every 3 seconds** until it finishes.
3. Only **one wizard generation** can run at a time per user.

### Step 3: review and save

The AI's draft entries appear as a list you can edit directly: change each entry's **name**, **keywords**, **entry text**, and **constant toggle**, or delete entries you do not want.

- **Approve** — the book is saved through the normal lorebook system: it becomes a regular book that is fully editable afterwards, and you are returned to the Character Data page.
- **Discard** — the draft is thrown away.
- **Generation failed?** — you can regenerate.

::: warning All entries are generated in English
The entry text and keywords from the AI are **always in English**. This is deliberate, not a limitation: English keywords keep the matching against your chats stable and consistent. You are free to edit the entry text into any language afterwards — but keep the **keywords matching words that actually appear in your chats**, otherwise the entry will never activate.
:::

::: info Privacy
Your chat messages are stored **on your device** (in your browser). Only the messages within the range you selected are sent to the server for AI processing — nothing else leaves your device. The chat text is also wrapped in a delimited block and treated as **data, not instructions**: the generating model is instructed to ignore any instructions embedded inside the messages.
:::

::: tip Start from a busy stretch of chat
The wizard works best on a range of conversation that is rich in world detail — places, names, rules you and the character established. Pick that dense stretch rather than the entire history, so the draft stays focused and its keywords hit the mark.
:::
