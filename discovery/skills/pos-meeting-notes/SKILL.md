---
name: pos-meeting-notes
description: >
  Turn a meeting (transcript PDF or text, email, notes, or only its recording, transcribed first on the
  machine) into one entry of the feedback base: profile, reactions, pain points, pricing signals, bugs,
  actions, insights. Links it to the roadmap, the fix backlog and the CRM, creates the missing bugs and
  contacts, proposes new opportunities, drafts the recap email to the participants. Use when someone
  shares a transcript or notes, or says "write up this call", "analyse this transcript", "meeting notes
  for X", "add this meeting to the feedback base", "transcribe this video", "I only have the video",
  "extract the transcript", "video to transcript", "/pos-meeting-notes".
---

# Meeting notes

The team holds discovery, demo and follow-up calls. A write-up must be structured, actionable and
written into the feedback base, where it feeds discovery. On its own it is useless: its value comes from
its links. An opportunity's social proof is the list of its write-ups. (The owner once had to link a
write-up to three opportunities by hand.)

Two distinct texts come out of a call: the internal write-up (the feedback base) and the **recap email**
sent to the participants (what we saw for them, who does what). "A write-up for <the participants>" is
the email. (A session once produced CRM entries instead.)

## Read first

1. **The product config:** `databases.feedback`, `databases.roadmap`, `databases.fix_backlog`,
   `databases.crm`, `modules.*`, `product.team_language`.
2. **The Discovery pivot,** `<pivots.dir>/product_discovery_context.md`: section 1 (Personas) and
   section 5 (Transcript lexicon).
3. **The core rules** `usage.md`; `writing.md` before the recap email.
4. **The `pos-tool-conventions` skill,** its Notion reference, before the first Notion call.
5. **A recording and no transcript:** `references/transcribe-recording.md` (beside this file), in full,
   before launching the transcription.

`databases.feedback` empty: say so in one line, give the write-up as text in the report, and propose
`pos-setup`. Another base empty: the links to it are skipped, and the report says so in one line.

## Input

One of: a transcript PDF (timestamps, speaker, text), raw text pasted in the chat, an email holding
insights, key points dictated by the owner, a recording. The owner may add the contact's name and
organisation, the type of meeting (Discovery, Demo, Onboarding, Follow-up, Partnership), and what to
highlight.

## Steps

1. Receive the transcript and read it in full.
2. Identify the contact, the organisation, the type of meeting, the persona (from their role and
   context).
3. Look for the history: previous write-ups of the contact and their organisation, their CRM entries,
   the fix backlog entries that cite them. A contact already in the base: the write-up mentions it.
4. Extract key verbatims, pain points, pricing signals, bugs, actions.
5. Write the write-up with the structure below.
6. **Link it** (below): opportunities, bugs, contacts.
7. Create the entry in the feedback base, with its properties and relations.
8. **Draft the recap email** (below).
9. Answer the owner: the email ready to send first, then the Notion link, then the titles of all the new
   opportunities proposed, for information, and the yes / no on the first one only; the others are put
   one per message.

## Structure of the write-up

Adapt the sections to the content available; never invent what is not in the transcript.

```
**{Name}**, {Title / role}, {Organisation}
**Based in:** {City, Country}
**Date:** {date}, {duration} min, {meeting tool} + {transcription tool}
**Type:** {Discovery / Demo / Onboarding / Follow-up / Partnership}
```

1. **Contact profile and context:** the person (role, expertise, background), the organisation (what it
   does, size, market), how we connected and the existing relationship.
2. **Summary and reactions:** what was shown or discussed; verbatim reactions (exact quotes, in quotation
   marks); points of interest; friction and doubts.
3. **Pain points:** the problems met in the current workflow, with verbatims when available.
4. **Pricing and business signals:** pricing, willingness to pay, business model, comparisons with other
   tools or consultants.
5. **Bugs and malfunctions observed,** only when the call included a live demo: a table with #, Journey,
   Bug, Follow-up (the mention of the fix backlog entry). An interface friction (a button hard to find)
   is not a bug: section 2 or 7.
6. **Actions:** what the team does, what the contact does, the dates mentioned. What the team announced
   in the meeting ("within the month") is an action to keep, with the deadline as it was said.
7. **Discovery insights:** what is new or surprising, patterns confirmed (the third person to say X),
   market signals, food for thought.

## The entry

One per meeting, in `databases.feedback`, its page body being the write-up:

```
Name: "{Name}, {Organisation}"
date:Date:start: "YYYY-MM-DD"
Type: one of ["🧪 Discovery", "📞 Call Client", "📞 Call Client onboarding", "📧 Ticket Support / Mail", "💬 Discord / Chat", "Publication / Article", "Message linkedin", "Demo", "self-onboarding"]
Persona: one of the option names of the Discovery pivot, section 1
Tags: JSON array from ["Onboarding", "Testimony", "Follow-up", "Usage"], plus the product's own options
Verbatim: the contact's most striking quote (200 characters at most)
Contact CRM: the contact's entry in databases.crm
Opportunities / Features: the roadmap entries this write-up supports
Fix backlog: the fix backlog entries this write-up surfaced
```

## Rules

"Rule N" is a collaboration rule of `pos-core`.

1. **Read the whole transcript** before writing anything.
2. **Never invent** a quote or a piece of information. Verbatims stay in their original language.
3. **The write-up is an internal document: it keeps the names,** insights included (rule 41). A verbatim
   carries the person's name and organisation.
4. **Detect the bugs** when the transcript mentions errors, "it doesn't work", "I have a problem".
5. **Actionable over descriptive:** concrete actions, with dates when mentioned.
6. **The write-up reports, it does not summarise.** Brevity is for the messages to the owner, never for
   the page: a subject that took several minutes gets a subsection with its verbatims, its minutes and
   who said it. A voice that cannot be named (a room on one microphone) stays in as "a voice from the
   room". Before creating the page, re-read the transcript minute by minute against the write-up and add
   every exchange that is missing. (A long exchange on a key point became one line, and nine insights
   were missing.)
7. **A fact the team reported in the meeting is a fact** (a customer's figure, an organisation's
   feedback): report it as it is, not as a risky promise. Before flagging a figure as unproven, look for
   it in the proof points of the Go-to-Market pivot (section 8, when `modules.gtm` is true) and in the
   roadmap. (A figure flagged as unproven was already written in an opportunity.)
8. **Names and acronyms distorted by the transcription tool** are replaced by the real name when the
   distorted form is in the lexicon (Discovery pivot, section 5), in the write-up and in the email. A
   form that is not listed is written as it is ("X" in the transcript), never matched by resemblance to
   a CRM name or a customer. Each form the owner corrects is added to section 5 in the turn; a pivot
   without that section gets it at the end of its sections, through a shown diff.

## Link the write-up

### Opportunities (`databases.roadmap`)

- For each pain point, request, admired function or gap of sections 2, 3 and 7: search the roadmap (the
  Notion search scoped to its data source) by what the function does, with two or three phrasings, never
  by a single word.
- Read the title, the problem and the status of each result before linking. An opportunity is linked
  when the write-up brings it a proof (a verbatim, a real case, a buying signal), not when it only shares
  a word. A neighbour already shipped (`Released`) is cited as shipped, never as a gap.
- Link through `Opportunities / Features` (the reverse `Feedback & Insights` updates itself).
- Never change the body, the priority or the status of an existing opportunity from this skill.

### New opportunities: propose, don't create

- A **product** need that finds no opportunity after the search becomes a proposal in the answer to the
  owner (step 9): a title in the roadmap's format (what the user gets: how), the problem in one
  sentence, the proof (contact, verbatim, minute), the closest neighbour.
- Only a function of the product is an opportunity. A partnership or commercial activity (calibrating
  with a partner's material, co-building, a pilot) goes into the actions, not into the roadmap.
- Creation only on the owner's yes, as `${CLAUDE_PLUGIN_ROOT}/skills/pos-opportunity/references/focused-method.md`
  says ("Writing to the roadmap base"): `Status` = `Discovery` (never `Unqualified`), the problem, the
  proof (a mention of the write-up), leads, neighbours, the `Feedback & Insights` relation; `Priority`
  only when the owner gave one. The full framing goes through `pos-opportunity` when the owner asks.
  Never a page nested under another one.

### Bugs (`databases.fix_backlog`)

- Each bug of section 5: look for the existing entry. It exists: link it and complete its body with the
  new report (contact, date, journey).
- It does not: create it as the `pos-fix-backlog` skill says (the title is the symptom the user sees,
  the journey, the customer to notify), linked to the write-up. No question to the owner: filing is
  tracking. When `modules.support` is false, the bug stays in section 5 and the report says that no fix
  backlog is configured.
- A symptom that happened during a known incident is linked to it and marked "to re-check outside the
  incident", with no new entry.
- A symptom that rests only on an ambiguous sentence of the presenter during the demo (thinking aloud,
  nothing abnormal on the screen) does not enter the backlog: note it in the write-up and say it to the
  owner in one line, for information. The question is put apart, once the opportunities are settled.

### Contacts (`databases.crm`)

- Each participant on the customer side: look for their entry. It exists: link the write-up (`Contact
  CRM`) and update `Last touch`, `Next step`, `Next step date`.
- It does not: create it with the properties of the OS CRM base (`Name`, `Email`, `Org`, `Country`,
  `Persona`, `Motion`, `Status`, `Source`, `Target tier`, `Contact mode` = `1:1 owner` for anyone met in
  a call, `LinkedIn` when known, `Last touch`, `Next step`, `Next step date`, `Owner`, `Interactions` =
  the write-up), and in the body a short follow-up of their actions and of what the team owes them. The
  CRM is the single register of people: a person in `1:1 owner` never enters a sequence or an automatic
  action.
- A base without `Contact mode`: say so in one line, write the one-to-one mark in `Notes`, and point to
  `pos-setup` ("When the base already exists"), which adds it on the owner's go.

## The recap email

Sent after the call by the team member who led it, signed by them, in the language of the call (formal
address unless an informal one is established). The register is the brand voice of the Go-to-Market
pivot, section 7, when `modules.gtm` is true (the owner's own voice when the owner signs); in every case
factual, no superlative, no em dash.

- **Thanks,** one line.
- **What we saw, in light of your needs:** three to five points, each tied to a need a participant stated
  in the call, in the product's vocabulary (the glossary of the domain pivot). No exhaustive tour.
- **Next steps:** per person (the participants, then the team), what was said, with the date said.
  Nothing that was not said in the meeting.
- No promise of a function not shipped, unless the team announced it in the meeting, and then with its
  deadline as it was said. A figure about the product's results follows the proof points of the
  Go-to-Market pivot (section 8) and how it hedges them.
- An attachment announced is flagged to the owner in one line under the email: the owner attaches it.
  The email is a draft: the owner sends it (rule 48).
