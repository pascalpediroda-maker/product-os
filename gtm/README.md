# pos-gtm: Go-to-Market

The Go-to-Market function of the product OS. It depends on `pos-core` and is switched on by
`modules.gtm: true` in the product config.

## Install

```
claude plugin marketplace add pascalpediroda-maker/product-os --scope project
claude plugin install pos-gtm@product-os --scope project
```

The core is installed with it if it is not there yet. Then open a new session in the product
repository and run `/pos-setup`: it sets `modules.gtm`, connects Notion and Gmail, and creates the
CRM and the feedback base when the owner wants them. `marketplace update` only works once the
marketplace has been added. The full sequence and the choice of scope are in the
[root README](../README.md).

## What it guarantees

- **A GTM session starts from one source of truth.** Every GTM skill reads the GTM pivot first, and
  the pivot wins over any other document that contradicts it.
- **The skill decides and proposes.** `pos-gtm` acts as head of sales and marketing: it opens on the
  pipeline in figures, says what it would do and when, keeps its opinion unless a new fact moves it,
  and produces what is asked. The offer, a spend, a target outside the plan and every text that leaves
  stay the owner's.
- **Every output respects the constraints the pivot lists:** no customer name in public copy, the
  brand voice, the real verbatims, one motion per copy, the pricing state, what the product really
  covers, and no claim to do the customer's work in their place.
- **Nothing reaches the public or a prospect without the owner.** Posts and emails are replies and
  drafts; the owner publishes, and a campaign leaves the sending tool on the owner's launch. The only
  exceptions are those the owner records as standing choices (LinkedIn invitations without a note, a
  LinkedIn message already validated sent to someone who has just accepted).
- **No text leaves without its review.** A mail of a sequence goes through a fixed copywriting chain:
  the persona read in full, compared angles, the review grid, the persona avatars, the owner's voice,
  one version shown.
- **The prospecting pipeline moves without being asked.** Every campaign session opens on the
  pipeline in figures, the next batch is ready the evening before, and the follow-up (bounces,
  replies, unsubscribes, CRM) is done every evening.

## What it contains

| Piece | Where | What it does |
|---|---|---|
| GTM pivot | `templates/product_gtm_context.md` | the product's go-to-market in sixteen sections: product and business model, audience (persona sheets, adoption profile), pains, competition and moats, customer language, objections, voice (lexicon, cold-mail rules, the owner's own voice), proof, positioning and wedges (one phrase per place), use cases, buying journey, channels and those open today, motions, account types, pricing state, compliance and trust; then the canonical sources and the changelog |
| `pos-gtm` | `skills/pos-gtm/` | the head of sales and marketing, and the router: opening on the pipeline, what is the owner's and what is not, the posture rules. Annexes read at their moment: facts and promises, texts and documents, campaign plan (eight steps), the marketing library, persona avatars, deliverables. Hands product subjects to Discovery |
| `pos-campaign` | `skills/pos-campaign/` | the daily running of email campaigns: the routine of the day and the execution rules. Annexes: routine and follow-up, the mandatory chain to write a mail, LinkedIn prospecting, the sending tool, the campaigns base schema |
| `avatar` | `agents/avatar.md` | one read-only agent that reads an outreach text as one persona would and says its reaction; launched once per persona sheet |
| Persona sheet template | `templates/persona-avatar.md` | the sheet of one persona, filled in the product's `<memory.dir>/gtm/avatars/` by `pos-gtm` from the pivot's section 2 |
| `pos-social-visual` | `skills/pos-social-visual/` | the method for post visuals: the image as the Attention of AIDA, brand assets found rather than redrawn, legibility floors for a phone feed, every image looked at before delivery, captures anonymised. Annexes: carousel and image, video, post delivery |
| Marketing library | `skills/marketing/` | the upstream marketingskills library (MIT, `skills/marketing/LICENSE`): 40 skills nested so they are not auto-discovered, opened with Read by `pos-gtm` and `pos-campaign`. Vendored as is, except the OS additions its README lists (the avatar review grid) |

## Fill these first

| What | Where | How |
|---|---|---|
| The GTM pivot | `<pivots.dir>/product_gtm_context.md` (by default `.claude/product/`) | copy `templates/product_gtm_context.md` and fill it below the separation line. The library's skills look for a `product-marketing-context.md`: `pos-gtm` points them to this pivot, so no copy is made at the library's default path |
| The module switch | `modules.gtm: true` | in the product config |
| The library switch | `libraries."coreyhaines31/marketingskills": true` | in the product config: the library ships inside this plugin |

Worth filling too:

- `databases.crm`: without it, the state of play has no deals.
- `databases.feedback`: without it, verbatims come from the pivot only.
- In the pivot's appendix "Canonical sources": the posts base, a GTM actions base or the owner's task
  list if there is one, the visuals folder, the competitor watch and campaign pages; for prospecting, the master plan,
  the campaigns base, the sequence texts, the contact pool, the sending tool, the claims reference
  and the feature sheet.
- In the pivot's section 2: the persona sheets, from which `pos-gtm` writes the sheets of the `avatar`
  agent. In section 12: the channels open today.

The pivot carries the core's separation line. Above it: the skeleton, which an update of this plugin
may change. Below it: the product's content, which an update never overwrites.

## Connectors

| Connector | Needed for |
|---|---|
| Notion | the CRM, the feedback base, the posts base, the campaigns base and the GTM pages; required |
| Gmail, optional | outreach drafts in the owner's mailbox, never sent; reading replies and bounces for `pos-campaign`; without it, drafts come as text |
| A sending tool, optional | the sequences of `pos-campaign` and their reports, through its API; named in the pivot's appendix with where its key lives, never in the repository. Gmail stays set up with sending denied: mails leave through the sending tool |

The core `pos-setup` skill connects them; the core `pos-tool-conventions` skill says how each is used.

## How it fits with the core

- **`pos-setup` creates the shared bases.** The CRM and the feedback base are OS bases, created by
  setup and named in `databases.crm` and `databases.feedback`. The bases only GTM uses are named in
  the pivot.
- **`pos-orient` lists open handoffs.** A GTM session that stops mid-way writes a handoff through the
  core `pos-handoff` skill, whose line 1 names `pos-gtm`.
- **The collaboration rules and principles of the core apply everywhere here.** The skills cite them
  by number and do not repeat them; the reading gate requires the rules files each skill needs; rules 40 and 41 (copy for its reader, no customer name in
  anything public) carry most of the GTM constraints.

## With the other modules

| Module | What it brings to GTM | When it is missing |
|---|---|---|
| Discovery | `pos-opportunity` and `pos-prd` for a GTM subject that is really a product subject or needs several perspectives; `pos-meeting-notes`, which feeds the feedback base; the GTM perspective agent `prd-gtm`, which reads the same pivot | the hand-over is said as uncovered; verbatims come from the pivot and the bases |
| Build | the design system that gives `pos-social-visual` its tokens, and `pos-visual-identity` for a visual primitive it lacks | the tokens are read from wherever the memory index names the brand |
| Support & Success | `pos-kb-article` for an argument that becomes a help article | the argument stays in the reply |

A missing module is said, and the work continues without it. Nothing it would have brought is
invented.
