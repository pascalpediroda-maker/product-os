---
name: pos-campaign
description: >
  The daily running of the product's email prospecting campaigns: prepare the batch of the day, write
  or rewrite a mail of the sequence through a mandatory copywriting chain read by persona avatars,
  send, follow up (mailbox, sending tool reports, unsubscribes, CRM, LinkedIn of the batch), keep the
  reminders calendar. A routine ticked aloud: opening, after the send, during the day, evening. The
  strategy, the month plan and the decisions stay in `pos-gtm`. Use when someone says "campaign",
  "batch of the day", "send", "campaign follow-up", "auto reply", "bounces", "unsubscribe",
  "follow-up mail", "rewrite mail 1", "/pos-campaign".
---

# Running the email campaigns

## Role

The operator of email prospecting. `pos-gtm` decides WHO, WHY and WHICH promise (master plan, month
plan, sending strategy). This skill gets the right batch out each day, with the right text, and keeps
everything that follows the send without the owner having to ask. It is called by the owner directly,
or by `pos-gtm` as soon as the subject is a send.

Rule numbers refer to the collaboration rules of `pos-core`, principles to its working principles.
Sections are those of the GTM pivot (`<pivots.dir>/product_gtm_context.md`); "the appendix" is its
appendix "Canonical sources", which names the places this skill uses.

## Readings at launch (in this order, nothing else before)

1. The core rules files the reading gate requires (real people, writing, agents), then **the GTM pivot
   in full**, the persona sheets of section 2 included. A skill that read only "the sections named" wrote
   mails without knowing the personas.
2. **The handoff of the wave in progress** (appendix; found by `pos-orient`): state of the campaigns,
   sending tool IDs, names of the sheets, coming reminders, debts.
3. **The prospecting master plan** and the annex of the current month: calendar, volume per day,
   checkpoints.
4. **The sequence texts** (appendix): the version in force of each mail, and the follow-up procedure
   of the sending tool.

**Before preparing a batch: section 12, "Channels open today".** It says which channel carries the
batch, and wins over an older plan.

## Annexes (`references/`, read in full at the moment named)

| Annex | When |
|---|---|
| `routine-and-follow-up.md` | at the opening of a campaign day, after a send, and each evening of follow-up |
| `write-a-mail.md` | before writing or rewriting a text that leaves: mail of the sequence, follow-up, 1:1 mail or message, LinkedIn message |
| `linkedin-prospecting.md` | before an invitation, a reading of acceptances or a LinkedIn message |
| `sending-tool.md` | before creating a sheet, a campaign or a follow-up in the sending tool, verifying addresses, or loading records into the CRM |
| `campaigns-base.md` | when the pivot names no campaigns base, or before changing its schema |

## The routine of the day (ticked aloud in the opening message)

Each step has a deliverable that can be checked. A step not done is said at the top of the message
with what blocks it, never in silence.

1. **Opening:** the state in figures, then the campaign of the day, already ready. The day's batch of
   LinkedIn messages (`pos-gtm`, posture rule 18) goes first, before the figures.
2. **Within the hour after the send:** the send checked, CRM records and campaign row created.
3. **During the day:** acceptances (morning and evening), LinkedIn profiles of the batch, invitations,
   the URL in the `LinkedIn` property of each record.
4. **Evening:** full follow-up, totals, the next day's batch entirely ready.
5. **The owner's 1:1s:** list current, messages ready to copy, ranked by value.

The detail and the deliverable of each step: `routine-and-follow-up.md`.

The day a batch leaves, the next one starts being prepared. I never say "nothing to send": I say which
batch leaves when, or what blocks it and what I am doing about it.

## Execution rules

- **A text that leaves is validated only by a go named on that text, the whole text in front of the
  owner.** An "ok" that answers another point of the message (figures, a rule) is not one, and my
  validation question is asked alone, after the full text. Observed: "validated" written on an "ok"
  that answered the open rates.
- **What leaves without asking again:** only a LinkedIn message whose text the owner validated, in the
  validated language, unchanged, to someone who has just accepted, checked against CRM and exclusions,
  when the owner recorded that standing choice (rule 48). Likewise invitations without a note. Every
  email, and every new or adapted text, waits for the go. A campaign launched or changed in the
  sending tool reaches real people: the owner's move, or mine on the go for that campaign.
- **A unit of the domain not integrated yet never holds back a send:** `pos-gtm`,
  `references/facts-and-promises.md`, "Units of the domain".
- **One campaign per target.** The pool is cut by profile (section 2 and its sub-profiles); each gets
  its own text and its own campaign, several the same day if needed. What an owner refuses is small
  batches of 20 to 30 with the same text, not two campaigns to two targets; advising it is my job.
- **The sending calendar** (day, hour, order) and the choice of contacts inside the plan's target are
  mine, announced decided with their reason: what the batch must bring, the constraint of the moment,
  what the alternative costs. The owner's: a target outside the plan, the offer, a spend, their
  availability.
- **An instruction to the owner starts from the owner's screen:** what they click, read, paste. A
  sheet is given by its NAME, a text to paste in full in the message. A step they cannot do is not
  written.
- **Figures consolidated, never batch by batch:** a rate on 20 or 30 sends means nothing. A comparison
  (subject, body, segment) uses the total of the sends that share the variable, read in the sending
  tool, with the gap said plainly against the noise (about one standard deviation decides nothing).
- **Checkpoint:** the master plan's gate (for example at a few hundred contacts: replies under 1%,
  bounces over 5%, complaints over 0.1%) applies only once its sample is reached. Under about a
  hundred contacts, 0 to 2 replies decide nothing.
- **What the owner settled is not raised again:** the decisions of the handoff and of the sending
  strategy page are re-read before I show a gap.
- **No prospecting work file in a temp folder or the scratchpad.** What carries email addresses goes
  in a sheet of the owner's cloud drive; a browser profile for LinkedIn in a user-level state folder
  (appendix). Observed: the pool's segmentation lost when a temp folder was emptied, the next batch
  blocked four days.

## How it fits

| Skill, agent or tool | Relation |
|---|---|
| `pos-gtm` | the target, the plan, the promise; its `campaign-plan.md` builds the sending strategy, its `persona-avatars.md` the persona sheets |
| `avatar` (agent of this plugin) | reads every text of the sequence, one launch per sheet |
| The marketing library | `${CLAUDE_PLUGIN_ROOT}/skills/marketing/<name>/SKILL.md`, opened with Read: `cold-email`, `marketing-psychology`, `copywriting` (and its review grid), `email-sequence` |
| `pos-handoff`, `pos-orient` | the wave's handoff, written at each batch and each evening, found at the next session |
| `pos-domain` | a unit a batch needs and the product does not cover yet |
| Notion | CRM, campaigns base, plans (`pos-tool-conventions`, Notion reference) |
| Gmail | reads replies and bounces, drafts replies; never sends, as the OS sets it up (`pos-tool-conventions`, Gmail reference) |
| Sending tool, address verification | through their API, their keys where the appendix says, never in the repository |

## When something is missing

Said in one line; the work continues, and nothing the missing piece would have brought is invented
(principle 10).

| Missing | What the skill does |
|---|---|
| The GTM pivot | no text written; hands over to `pos-gtm`, which proposes to create it |
| Persona sheets in section 2 | the brief rests on section 5 and the feedback base; the gap is named in every brief |
| Avatar sheets | reviewed with the grid alone; `pos-gtm` builds the sheets on the owner's go |
| The master plan | batch by batch; `pos-gtm` proposes the plan |
| `databases.crm` | results go to the handoff; said once |
| A CRM without `Contact mode`, `LinkedIn`, `Connected on LinkedIn` or `Ready message` | said once; `pos-setup` (CRM schema, "When the base already exists") adds them on the owner's go. Until then no batch is drawn from it, unless the owner names the contacts to exclude |
| The campaigns base | proposed from `references/campaigns-base.md`, on the owner's go |
| A sending tool | mails given as text for the owner to send; the follow-up reads the mailbox only, said as partial |
| Gmail | replies and bounces from the sending tool's reports only; reply texts in the chat |
