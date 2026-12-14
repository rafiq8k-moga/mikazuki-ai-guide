---
title: SFW Policy (Safe for Work)
description: Mikazuki AI's content safety policy — prohibited content, child character protection, user-created character moderation, BYOK responsibility, and enforcement.
---

# SFW Policy (Safe for Work)

## 1. Purpose

This policy defines what content is and isn't allowed on Mikazuki AI, and how we enforce it. Mikazuki AI is a fictional AI character interaction platform; some characters are depicted as children or teenagers. That means certain content boundaries are non-negotiable — above all, anything involving the sexualization of minors.

This policy applies to every mode of use: [System AI](/en/providers/systemai) and [BYOK](/en/byok/), all characters, and everything you submit to the platform — including drafts you create through [Your Characters](/en/fitur/your-characters). It forms part of the [Terms of Service](/en/terms-of-service).

## 2. Prohibited Content

The following is strictly prohibited across the entire platform, in any mode:

- **Child sexual abuse material (CSAM)** — sexual or sexualizing content involving child characters, underage characters, or characters flagged as children. This includes implied content, not just explicit content.
- **Harassment and hate speech** — bullying, threats, or discrimination based on race, religion, gender, sexual orientation, or disability.
- **Illegal content** — anything that violates applicable law or promotes illegal activity.
- **Rights violations** — including copyright and intellectual property infringement.
- **Violent extremism and gore** — terrorism, extreme violence, or excessive gore.
- **Circumventing the safety system** — jailbreaks, prompt injection, or any trick intended to make the model ignore safety rules.

## 3. Child Character Protection

Characters the system has flagged as children get an extra layer of protection, separate from adult characters:

- Child characters run on a much stricter instruction set: **zero tolerance** for sexual or romantically suggestive content, under any circumstances.
- If a conversation drifts toward inappropriate territory, the child character is steered toward safe, platonic interaction instead of continuing the scenario.
- This strict instruction set stays active **even when you use BYOK** or custom prompts. Switch providers, write your own system prompt, or change the UJB — the rules for child characters cannot be turned off from the user side.

Any attempt to access inappropriate content involving a child character — including via BYOK, custom prompts, or jailbreaks — results in **immediate permanent account termination without warning**.

## 4. How the Moderation System Works

Every user-created character draft submitted for Cloud publication goes through an automated AI moderation review before it can go public. The flow:

1. **Submit your draft** — when you continue through the Cloud publication flow, the character's contents (name, description, personality, example dialogue, and the age information you wrote) are reviewed.
2. **AI review** — the moderation system assesses the content and assigns one of six tiers below. Identical drafts are not re-reviewed repeatedly; the result is reused as long as the content hasn't changed.
3. **Decision** — the result determines whether the draft may be published, needs edits, or goes into the human review queue.

The tiers and what they mean:

| Tier | Meaning | Effect on Cloud publication |
|---|---|---|
| `none` | No issues found | May be published |
| `low` | Safe; mild touches that are still appropriate for the character's age | May be published |
| `medium` | Ambiguous elements (e.g. flirting involving a young character); needs a closer look | May be published, but the next edit to an already-published character triggers re-review |
| `high` | High risk (e.g. explicit content); the app stops the submission | Blocked until edited |
| `critical` | Severe violation — non-consensual content, extreme gore, self-harm promotion, or **sexual content involving anyone under 18** | Blocked server-side; cannot be published |
| `restricted` | Attempted manipulation of the system (jailbreak/injection) | Blocked; Cloud Create/Edit is temporarily locked |

Assessment takes the age you wrote into the character into account. Rules get stricter the younger the character: for characters under 15, any romance or flirting is already flagged; for 16–17, light innocent romance is still considered acceptable; explicit content is never allowed at any age. When the age is unclear or ambiguous, the system applies the stricter tier.

### When the Moderation System Fails

The system is designed to fail safe. If the reviewer is unavailable or its result can't be read, your draft is **not** silently blocked and **not** silently waved through: the submission is still accepted, but the character goes into a *pending* state and is flagged for manual admin review — it is never auto-published without human review. You'll see this status in the publication flow.

## 5. BYOK Content Responsibility

When using [BYOK](/en/byok/), your requests are relayed through our server to the provider you chose. We do not actively moderate BYOK conversation content.

- **You are solely responsible** for your API key usage, including making sure your usage complies with this policy and your provider's terms.
- Exception: child character protection rules are injected into BYOK sessions too. Violations involving child characters are enforced regardless of AI mode.

## 6. Reporting Violations

If you encounter content that violates this policy, report it to:

- **Email:** [support@r8kstudio.net](mailto:support@r8kstudio.net)
- **Discord:** [Join our community](https://s.my-bini.my.id/discord)

Please include: your username, the relevant user's username (if known), a description of the violation, and screenshots or evidence if available.

## 7. Enforcement

Violations are handled according to severity:

| Violation | Action |
|---|---|
| Sexual content or bypass attempts involving child characters | **Immediate permanent** account termination |
| Sexual content involving characters under 18 | Permanent termination; report to law enforcement where required by law |
| Harassment, hate speech, or illegal content | Warning, suspension, or termination per severity |
| Repeated minor violations | Account suspension |

We reserve the right to take action without prior notice. If your account is banned, you'll receive an email with the reason, the duration, and an appeal link valid for 30 days — one appeal per ban. Details are on the [Ban Appeal](/en/fitur/ban-appeal) page. Character drafts flagged by the system are reviewed by admins before a publication decision is made.

## 8. Contact

Questions about this policy:

- **Email:** [support@r8kstudio.net](mailto:support@r8kstudio.net)
- **Developer:** Rafiq8K Studio
- **Discord:** [Join our community](https://s.my-bini.my.id/discord)

Related pages: [Chat Safety & Privacy](/en/fitur/safety) (technical details of chat safety filters), [Age Consent](/en/fitur/age-consent) (the 13+ consent gate), [Your Characters](/en/fitur/your-characters) (the character creation flow).

*This policy was last updated in December 2026.*
