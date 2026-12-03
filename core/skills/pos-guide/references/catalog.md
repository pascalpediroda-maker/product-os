# The product OS map

How the OS is meant to be used, and what each piece does. The `pos-guide` skill reads this file and
shows the part that fits the product in front of it.

**Keeping it true.** A plugin that ships, or a skill or agent added, renamed or removed, updates this
file in the same commit.

**Naming.** A plugin is `pos-<function>`; every skill it ships is `pos-<name>`, so the short form
(`/pos-build`) never collides with another plugin's command. Agents keep plain names: nobody types
them. Nothing from a plugin is copied into the product's `.claude/skills` or `.claude/agents`: those
folders hold the product's own.

---

## 1. A session starts with a router

What a session comes to do decides what it loads. A router skill loads only the pivot, the memory and
the connectors of that use, then shows what can be done from there. Starting with the right router
is what keeps a session from working from memory or loading everything.

| You come to | Start with | It loads | Plugin |
|---|---|---|---|
| build, change or ship the product | `/pos-build` | the Build pivot, the memory zones the request touches, the database and deploy connectors | `pos-build` |
| frame an idea, a request, feedback, a whole new app, or write a spec | `/pos-opportunity` | the Discovery pivot, the feedback, roadmap and CRM bases, Notion and analytics | `pos-discovery` |
| handle a customer signal: a bug, a stuck user, a help center gap, an AI agent that drifts | `/pos-support` | the Support pivot, the fix backlog, the memory of the area, Notion, the database, analytics, mail | `pos-support` |
| position, price, prospect, write content | `/pos-gtm` | the GTM pivot, the CRM and feedback bases, Notion, mail | `pos-gtm` |

Before a router, when you are unsure where things stand: `/pos-orient` (the checkout, git, open
handoffs). To know where the product is in its path and which router comes next: `/pos-guide`.

## 2. What each router leads to

### `/pos-build`: build and ship

| You want to | Skill or agent |
|---|---|
| a feature with the full team | `/pos-dev`, whose lead is the session itself |
| check a table's access policies, both ways | `/pos-check-rls` |
| close a step: tests, interface gate, risk card before a push, commit, report | `/pos-post-impl-checklist` |
| audit the code, on one axis or all seven | `/pos-audit` |
| define or evolve the visual identity and its tokens | `/pos-visual-identity` |
| a mockup of a screen, built on snapshots of the real pages and passed through its gates before anyone sees it; for any skill that asks for one | `/pos-mockup` |
| migrations and access policies | `db-engineer` |
| routes, server logic, LLM calls | `backend-dev` |
| screens and components | `frontend-dev` |
| end-to-end tests | `qa-engineer` |
| the product's AI agents | `ai-engineer` |
| the pattern of a structural interface choice, and the review of its mockup | `prd-ux` |
| one audit axis each: security, architecture, code quality, performance, tests, interface, AI | `audit-security`, `audit-architecture`, `audit-code-quality`, `audit-performance`, `audit-tests`, `audit-ui`, `audit-ai` |

### `/pos-opportunity`: discovery

| You want to | Skill or agent |
|---|---|
| a full PRD, up to five perspectives that converge, chosen by the subject, written into the opportunity's FO(E)CUSED page | `/pos-prd`, whose facilitator is the session itself |
| assess an opportunity or a strategy in one page | `/pos-strategy` |
| write up a meeting, with or without a transcript (a recording is transcribed on the machine first), into the feedback base, linked to the opportunities, bugs and contacts it touches, with the recap email | `/pos-meeting-notes` |
| review the roadmap: statuses against what is shipped, priorities against the objectives, duplicates | `/pos-roadmap-review` |
| the perspectives of a PRD: product, tech, voice of the customer, GTM | `prd-pm`, `prd-tech`, `prd-voc`, `prd-gtm` (and `prd-ux` from `pos-build`) |

`/pos-opportunity` frames and sizes a subject, then recommends: a tiny one goes straight to
`/pos-build`, a medium or big one to `/pos-prd`. It launches neither. FO(E)CUSED, whose method lives in
`/pos-opportunity`, is the life cycle of an opportunity, from the problem to the specs:
*Discovery Discipline* (Tristan Charvillat, Rémi Guyot, Thiga) combined with Continuous Discovery
(Teresa Torres), with an Explore step added before the claim.

### `/pos-support`: customers and bugs

The router names the signal in one sentence and starts the skill that handles it, in the same turn. It
fixes nothing itself.

| You want to | Skill or agent |
|---|---|
| file a bug that will not be fixed now | `/pos-fix-backlog` |
| fix one bug, or empty the backlog one entry at a time, shipped together as a fix release | `/pos-bug-kill` |
| write or update a help center article | `/pos-kb-article` |
| see how a person or a customer uses the product, or who signed up lately | `/pos-user-activity-report` |
| fix: the build agents of the bug's kind, launched by `/pos-bug-kill` | from `pos-build` |

A missing function is not support: if it never worked, it goes to `/pos-build`.

### `/pos-gtm`: go-to-market

| You want to | Skill or agent |
|---|---|
| the pipeline in figures, what to do next and when | `/pos-gtm` |
| produce: copy, sequences, pricing, SEO, referral... | the marketing library, routed by `/pos-gtm` |
| run the campaigns: the batch of the day, a mail of the sequence, the follow-up, the reminders | `/pos-campaign` |
| a reader who reacts to a text as the target would | the `avatar` agent, one launch per persona sheet of `<memory.dir>/gtm/avatars/`, sheets written by `/pos-gtm` |
| visuals and product videos for posts | `/pos-social-visual` |
| a product-shaped topic | `/pos-opportunity` |

## 3. The path of a product

Which router at each step, and when the step is done.

| Step | Router | Done when |
|---|---|---|
| **1. Frame the app** | `/pos-setup` once, then `/pos-opportunity` on the whole app: `/pos-strategy` for the bet, `/pos-prd` for the V0.1 scope. `/pos-gtm` sets the positioning alongside | the V0.1 PRD is written and the owner said go |
| **2. Build the V0.1** | `/pos-build`: the data model and its access policies first, then the design system (`/pos-visual-identity`), the screens, the tests | the V0.1 runs locally, its tests pass, the owner did the QA |
| **3. Ship the V0.1** | `/pos-build`: the first deployment, followed to a green build and checked live | the V0.1 answers in production |
| **4. Evolve** | `/pos-opportunity` for ideas and feedback, `/pos-support` for bugs and customers, `/pos-build` to deliver, `/pos-audit` on a cadence. `/pos-gtm` runs alongside | never: this is the product's life |

**A product whose users work in a regulated or codified trade** (archives, regulations,
certifications...) integrates each unit of that trade with `/pos-domain`, once the product exists
and serves such units. It is not a first step: a product with no database or screens yet starts at
step 1.

## 4. The foundation, under every session

| Skill | What it does |
|---|---|
| `/pos-setup` | the first run: templates, connectors, the shared bases, the config |
| `/pos-guide` | where the product is in its path, and which router comes next |
| `/pos-orient` | where the work stands: checkout, git, open handoffs |
| `/pos-handoff` | stop before the end, or split the work across sessions |
| `/pos-domain` | integrate a unit of the users' trade (section 3), with its four analysts |
| `pos-tool-conventions` | how to use Notion, Supabase, Amplitude, Gmail, Easypanel without breaking anything; read by the other skills, never typed |

Hooks that apply in every session: the session rules (bugs, pushes, memory, the short forms of the
rules), the reading gate (a skill, called or typed, acts after its readings; a code area after the memory
that describes it; a push after the release rules), the command guard, the guards on destructive git
commands and deletions, and, with `pos-build`, the guard on heavy SQL against production.

## 5. What stays out of the OS

What belongs to one product (its domain, its clients, its tables) stays in that product's
repository. What belongs to one person (their voice, their job search) is never shipped.
