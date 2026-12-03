---
name: pos-prd
description: >
  Challenge, create or evolve a PRD. The session itself plays the Facilitator: it chooses among five
  perspectives (PM, GTM, UX/UI, Tech, Voice of Customer) by the nature of the subject, makes them debate
  and converge, then writes the result into the opportunity's FO(E)CUSED page in the roadmap base. Use
  as soon as someone works on a PRD, a feature or a functional spec, even without saying "PRD"; when a
  design question touches several dimensions (technical, UX, business); or when a structuring decision
  needs its trade-offs weighed: "challenge this", "are we forgetting something", "let's think about",
  "what are the consequences of", "make it converge", "/pos-prd".
---

# PRD

## What sets this skill apart

A good PRD is not born from one perspective. A feature that looks obvious to the PM can be a technical
nightmare; an elegant architecture can produce a poor UX; a brilliant GTM argument can promise what
cannot be delivered. And without real user data, we build on assumptions.

`pos-opportunity` frames and recommends. `pos-prd` adds a round of debate between the perspectives and a
formal FO(E)CUSED page.

**The main session is the Facilitator, never an agent** (principle 1): a spawned facilitator fell
asleep between the phases, and the others waited for a signal that never came. Nor is it the PM, whose
framing leans towards its own concerns. A neutral Facilitator gives the GTM "wow factor" as much weight
as the PM's completeness, and the PM can be a real advocate. The Facilitator stays neutral during the
debate; at convergence, it recommends.

"Rule N" is a collaboration rule of `pos-core`; "principle N" one of its working principles. Sections
of the Discovery pivot are cited by number: 1 Personas, 2 Where feedback lives, 3 Analytics events.

## Read first

1. **The product config:** `product.*`, `modules.*`, `databases.feedback`, `databases.roadmap`,
   `analytics.*`, `memory.*`, `routing.zones`, `pivots.dir`.
2. **The Discovery pivot,** `<pivots.dir>/product_discovery_context.md`, all of it.
3. **The files in `memory.always`,** the product's `CLAUDE.md` (its conventions, where its specs live),
   and the list of what the product does in production when it keeps one (a memory file, or section 1
   of the Go-to-Market pivot).
4. **The core rules** `product-design.md`; `delegation.md` before an agent is launched.
5. **The `pos-tool-conventions` skill,** its Notion reference, before the first Notion call.

Three files of `pos-opportunity`, in `${CLAUDE_PLUGIN_ROOT}/skills/pos-opportunity/references/`, each in
full:

- `existing-functions-inventory.md`, before Phase 1, for the table capability, existing function,
  verdict. Its reference function holds as soon as there is a screen or a journey.
- `agent-brief.md`, before Phase 1: what the brief of an agent carries. The competitive watch and the
  usage already done in the framing are given in the brief, not done again.
- `focused-method.md`, before writing the deliverable: the structure of the page.

## The five perspectives

| Perspective | Agent | Role |
|---|---|---|
| **PM** | `prd-pm` | functional completeness, personas, prioritisation |
| **GTM** | `prd-gtm` | value proposition, positioning, wow factor |
| **UX/UI** | `prd-ux` (from `pos-build`) | flows, friction, cognitive load, interface patterns |
| **Tech** | `prd-tech` | architecture, feasibility, technical risks |
| **VoC** | `prd-voc` | real verbatims, user signals, real usage in production, personas |

Each agent already carries its mandate, the format of its position and its sources.

## Choose the perspectives

Before launching. The five go only for a subject that touches the user, the screen and the market. A
technical subject (data model, architecture, performance, pipeline, storage) launches only Tech, plus
VoC for measures in the database (fill rate, real usage); no UX, GTM or PM unless the owner asks. Say
it in one sentence at launch ("technical subject: Tech and measures"). (Five agents were launched by
reflex on a data model; the UX and GTM opinions were of no use.)

## Modes

| Mode | What happens | Deliverable |
|---|---|---|
| 1. Create a PRD from scratch | the session frames, the chosen agents explore, debate, convergence | a FO(E)CUSED page, ready to be written into the roadmap base |
| 2. Challenge an existing PRD | the session reads its roadmap page and gives it to the chosen agents; each puts it through its sieve | a list of argued corrections and improvements, from several perspectives |
| 3. A structuring design question | the session opens the subject, the agents debate | an argued recommendation and its trade-off analysis |

## Protocol

The phases follow one another with no checkpoint. The owner sees the final result only, except for a
subject too fuzzy (Phase 0) or an irreconcilable divergence.

### Phase 0: framing

1. Read the relevant code and the product documents (the roadmap, the existing specs). Look for an
   existing PRD.
2. Write a short **Brief:** the subject (the problem in one sentence, the precise question), the
   product context and the known constraints, the personas of pivot section 1, two to four open
   questions, the angles to explore, the scope (in, out).
3. Subject too fuzzy: one question to the owner before the agents are launched.

### Phase 1: discovery in parallel

Launch the chosen agents in one message, in the background, with the common Brief and the angle of
each. Each one reads the code on its own and forms its own argued position. An agent that returns no
usable position is relaunched once, with a fresh Brief.

### Phase 2: debate

Put the positions in a **comparison matrix** and look for:

- **divergences:** where do PM and Tech disagree? Where do UX and GTM diverge? What does the VoC
  contradict?
- **blind spots:** the questions nobody addressed.

Relaunch one or two agents, targeted (`SendMessage`, or a new `Agent` with the positions of the
others): "PM and Tech diverge on X. PM, answer the technical risk. Tech, answer the use-case
argument." "VoC, do we have user data on this point?" Each answers with a refined position (agree,
disagree, modify). Two rounds at most; without convergence, the point becomes ESCALATED.

### Phase 3: convergence

Check each delivery (rule 37), then synthesise into a FO(E)CUSED deliverable:

- **FRAME:** question and constraints
- **OBSERVE:** current state (code, VoC, blind spots)
- **EXPLORE:** options studied, argued by the perspectives launched
- **CLAIM:** recommendation, each decision classified:
  - DECIDED: consensus of the perspectives launched
  - DECIDED-WITH-DISSENT: decision kept, with the argued dissent (one or two agents)
  - ESCALATED: an irreducible disagreement; the owner arbitrates
- **Reference function** (as soon as there is a screen or a journey): the existing function that does
  the same work, named once (screen, component, route), then the gaps, each with its reason, as
  `existing-functions-inventory.md` says
- **UNFOLD:** implications (tech, UX, GTM)
- **STEAL:** relevant external inspirations, when there are any
- **EXECUTE:** implementation sequence (the input of `pos-build`)
- **DELIVERY:** product validation criteria, and the tracking events (pivot section 3)

### Phase 4: present the result

Present the synthesis to the owner. An ESCALATED point exposes the trade-off and your recommendation;
several are put one per message. A PRD is written into its page as `focused-method.md` says ("Writing to
the roadmap base"). It is an internal page: each verbatim keeps the person's name, organisation and
feedback link (rule 41).

## Rules of the Facilitator

- **Neutrality:** never push one perspective at the expense of the others. A bias you detect in your
  synthesis, you correct.
- **Against soft consensus:** when the agents agree too easily, ask "what could go wrong?" or "which
  persona is disadvantaged by this approach?"
- **Over-specification:** when the dev tasks explode, or systems nobody asked for are invented, say so
  and simplify.
- **A challenge from the owner** is treated as an EXPLORE.

## When something is missing

Say it in one line, continue with what exists, and never invent what the missing piece would have
brought (principle 10).

| Missing | What the skill does |
|---|---|
| `databases.roadmap` empty | the deliverable is given in the report; no page is created |
| `databases.feedback` empty | the VoC reads the other sources of section 2 and says the base is not configured |
| the Discovery pivot, or section 1 | the agents work without personas and say so; the first use case names the user by role |
| `analytics.provider` empty, or section 3 empty | the success criteria name the indicator, and the tracking lists the events to create |
