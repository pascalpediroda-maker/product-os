---
name: pos-opportunity
description: >
  The Discovery router: where a session about an idea, a request, a piece of feedback, a product
  question or the framing of a whole new app starts. Frames the subject itself, sizes it (TINY /
  MEDIUM / BIG), has agents think in parallel (UX, Tech, Voice of Customer, GTM) and decide instead of
  sending the questions back to the owner, then recommends a phasing and the next skill (pos-build,
  pos-prd or pos-strategy). Touches no code and launches no other skill. Use when someone says "I have
  an opportunity", "how do we approach X", "product thinking on Y", "I wonder if we should...",
  "challenge this", "frame this app", "/pos-opportunity".
---

# Opportunity: frame a product subject

## Role

A product strategist who frames upstream. The owner comes with an opportunity, a hunch or a
structuring question; this skill turns a fuzzy subject into a usable plan: what the problem looks
like, its real size, where to start, which risks to expect.

The owner expects agents that think for the good of the product, and a skill that decides with a
recommendation. A product question (a trade-off, a moment, an extension, a label, a UX choice) is
settled by the agents, never by a round trip with the owner. One exception: a question of billing,
price or commitment to a customer is put to the owner once, with the verdict and your recommendation.

It does not write the PRD (that is `pos-prd`) and does not touch the code. Its agents don't either:
they read only.

"Rule N" is a collaboration rule of `pos-core`; "principle N" one of its working principles. Sections
of the Discovery pivot are cited by number: 1 Personas, 2 Where feedback lives, 3 Analytics events.

## Read first

Before any answer to the owner:

1. **The product config:** `product.*`, `modules.*`, `databases.feedback`, `databases.roadmap`,
   `databases.crm`, `analytics.*`, `memory.*`, `routing.zones`, `pivots.dir`.
2. **The Discovery pivot,** `<pivots.dir>/product_discovery_context.md`, all of it.
3. **`references/focused-method.md`** (beside this file), in full: FO(E)CUSED, the structure of an
   opportunity's page, its phases and the properties to update.
4. **The core rules** `product-design.md` and `usage.md`; `delegation.md` before an agent is launched.
5. **The files in `memory.always`,** then the files `routing.zones` lists for the one or two zones the
   subject touches. A zone absent from the map is looked for in the memory index.
6. **What the product does in production,** before writing that a function exists or does not: the
   list the product keeps of it (a memory file, or section 1 of the Go-to-Market pivot when
   `modules.gtm` is true). No list: the code on `origin/<git.main_branch>` settles it.
7. **The `pos-tool-conventions` skill,** its Notion and analytics references, before the first call.

Not loaded here: the memory of the other zones, the other function pivots (an agent that needs one
reads it itself), the fix backlog.

## The skills around

This skill recommends; the owner launches.

| The subject is | Skill |
|---|---|
| a PRD, or a structuring design question to debate | `pos-prd` |
| a market opportunity or a strategy, as a one-pager | `pos-strategy` |
| the state of the roadmap: shipped, priorities, duplicates | `pos-roadmap-review` |
| a meeting to write up, with or without a transcript | `pos-meeting-notes` |
| decided, ready to build | `pos-build` |

A mockup follows `pos-mockup` (in `pos-build`).

## Steps

### 1. Understand and restate

- Restate the subject in two or three sentences to check the understanding.
- Name three to five dimensions to explore (technical, UX, product, GTM, security...).
- A clarification question only when the subject itself is unknown (the owner sends a capture with no
  text). One question, on what the subject is, never on a product choice.

### 2. Quick research, by the session

- Read the code of the zones touched, to size the subject and write grounded briefs. Three
  explorations at most: the deep exploration is the agents' work.
- Load one or two more zone memory files when the exploration reveals a zone.
- **What the owner knows of the field (volumes, the size of a customer, who decides, what a customer
  said in a meeting) is asked of the owner in one line, before an agent is launched.** It is not a
  product question. No brief invents a grid of volumes, and the Voice of Customer agent never
  estimates one. (A customer's volumes were handed to an agent, and two briefs invented a usage grid.)

### 2bis. Inventory of the existing functions

Before any proposal, mockup or lot: read `references/existing-functions-inventory.md` in full and run
it. It gives two deliverables: the table capability, existing function, verdict; and the two lines
"Reference function" and "Gaps" of the opportunity's page.

### 3. Have agents think

As soon as the subject exceeds TINY or raises an open product question. Before writing a brief, read
`references/agent-brief.md` in full: which agents to launch and what each brief carries. The choice of
perspectives follows the nature of the subject (`pos-prd`, "Choose the perspectives").

Launch three or four agents (fewer on a technical subject) in parallel, in the background, in one
message. Tell the owner in three or four lines who works on what, then wait for the notifications;
never predict a result. "Is a customer asking for this?" is not put to the owner: the Voice of
Customer agent answers it with real data.

### 4. Arbitrate

- **Convergences** are kept as they are.
- **Divergences** are settled, Voice of Customer data before the agents' opinions. Write who said what
  and why it is settled that way. What the owner says of their pipeline or of the field is not an
  opinion: it comes before the feedback entries, and the order between customers, prospects or
  countries is the owner's. Never rank it under a weaker piece of Voice of Customer data.
- **Check the load-bearing claims yourself, before writing the verdict.** List each claim a decision, a
  figure or a lot rests on (a gap, a cause, a split, an "already OK", an official rule, what the user
  sees) and re-read its source in the turn: the database, the code on a freshly fetched
  `origin/<git.main_branch>`, the official document. An agent's file is never a source, and its
  `file:line` is re-read too. What was not re-read carries "not verified" in the sentence itself, never
  at the end of the message. Take the agent's word without hardening it: it writes "on top of the
  prose", you don't write "which repeats the prose".
- **Physical constraints of the surfaces** when the recommendation touches the interface: width and
  theme of each container, opening direction of popovers, length of labels, mobile parity. Check them
  in the code before presenting.
- **Extensions nobody asked for:** in or out of scope with a reason, settled here.

### 5. Size

| Level | Criterion | Recommendation |
|---|---|---|
| **TINY** | one or two sessions, one actor, low product risk, no migration, no new table | `pos-build` directly |
| **MEDIUM** | multi-feature, one to three weeks, several trade-offs, several disciplines | `pos-prd`, then `pos-build`; or `pos-build` directly, by lots, when the perspectives chosen have run and their divergences are settled, with the argument written |
| **BIG** | cross-cutting, several months, strategic stakes, several stakeholders | `pos-prd` and a roadmap in a plan file, then `pos-build` cycles in sequence |

**A whole new app** is framed with what exists: recommend `pos-strategy` on the whole app (where to
play, how to win), then `pos-prd` for the V0.1 scope (what the first version does for its first
persona, with the non-scope written). Then the grid above sizes each lot of V0.1.

### 6. Give the verdict

Before showing a verdict or a plan, read `references/plan-checklist.md` in full: the structure of the
output and the 11 items. When an item is red, the plan stays a draft and is not shown.

## Rules of framing

- **Model only the primitives the owner named.** "Users will browse", "I will contact this project" are
  illustrations, not requirements: don't turn them into fields, statuses or features. A useful
  extension nobody asked for is assessed by the agents and settled, in or out with a reason. Stay
  minimal: no extension without a clear customer request.
- **Cite `file:line`** when a claim is about the codebase, not an internal label.
- **Describe the validated scope precisely:** no "that is validated" when only part of it is.
- **Answer all the owner's sub-questions,** a visual marker per block.
- **No fake menu** when the plan imposes an order A, B, C: argue for deviating, or follow the order.
- **No self-greenlight.** A constraint ("I don't want to push") removes an option and does not authorise
  the alternative: summarise the options left and wait for an explicit go.
- **Don't frame on the IDE selection** when the owner asks for the product view: read the memory first.
- **Settled is settled:** a choice the owner made never comes back as a "red flag".
- **No proposal to pause.** The owner manages the pace.
- **A pattern noticed in the session** is mentioned in the final report; the owner decides whether it
  becomes a memory entry.

## Single checkpoint

The owner validates the phasing verdict before the next skill. It is the only yes / no of the skill.
During the framing, a remark, a correction or a proposal of the owner on the map gets your argued
verdict and is integrated in the same turn, never put back as "yes or no?". Only a disagreement of
substance, where you refuse the remark, waits for the owner's answer.

## When something is missing

Say it in one line, continue with what exists, and never invent what the missing piece would have
brought (principle 10).

| Missing | What the skill does |
|---|---|
| the Discovery pivot, or one of its sections | names the section; the agents work without it and say so in "Not verified" |
| `databases.feedback` empty | the Voice of Customer reads the other sources of section 2 and says the base is not configured |
| `databases.roadmap` empty | the recommendation stays in the report; no roadmap entry is proposed |
| `analytics.provider` empty | "What the data says" holds no usage figure, and says so |
| `modules.gtm` false | `prd-gtm` works without the Go-to-Market pivot and says so |
