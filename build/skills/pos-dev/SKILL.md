---
name: pos-dev
description: >
  The full build team, for the FEATURE tier of pos-build. The main session is the dev lead: it launches
  five specialist agents itself (db-engineer, backend-dev, ai-engineer, frontend-dev, qa-engineer) in
  the order their work depends on, checks every delivery item by item before the next one, integrates
  and delivers. Use when pos-build sizes a request as FEATURE, or when someone says "build it with the
  team", "full dev team", "do it properly", "/pos-dev", or hands over a spec to implement.
---

# Dev team

A feature must be, at once, faithful to the design system, clean in its architecture, secure, tested and
deployable. One agent cannot master all of it: five specialists, each with the rules of its trade.

**The session is the dev lead.** It launches each specialist, receives its report, checks, assembles. There
is no lead in between: a lead launched as an agent fell asleep between two events and never woke the
others (principle 1). Neither the orchestration nor the first reading is delegated.

**One entry.** `pos-build` decides the tier and does the readings. Called directly, start with `pos-build`
(its product files, Steps 0 and 0.5, the tier), then come back here. A request that turns out smaller than
a FEATURE is done at its size.

"Rule N" is a collaboration rule of `pos-core`, "principle N" a working principle, codes such as S9 or AI13
the rules of this plugin (`${CLAUDE_PLUGIN_ROOT}/rules/`), "section N" a section of the Build pivot.

## Before the first agent

1. The readings of `pos-build`, done.
2. [references/lead-guide.md](references/lead-guide.md), in full: preparing, writing a brief, integrating.
3. `${CLAUDE_PLUGIN_ROOT}/skills/pos-build/references/verify-delivery.md`, in full.
4. The request split by specialty, with what must finish before something else starts. The load (S17) and
   the data model are thought through before the first brief.

## The order

Every agent runs in the background. An agent waits for the one it depends on; the others leave together, in
one message.

| Order | Agent | When |
|---|---|---|
| 1 | `db-engineer` | a migration, policies, a schema change; the rest codes against that schema |
| 2 | `backend-dev` and `ai-engineer`, together | routes and logic; the product's AI agents (prompts, tools, calibration), only when `product.ai_agents` is true |
| 3 | `frontend-dev` | once the routes exist, or at the same time as `backend-dev` when the brief gives the exact contract |
| 4 | `qa-engineer` | the tests, once the integration is possible |

An infrastructure change is the session's own work
(`${CLAUDE_PLUGIN_ROOT}/skills/pos-build/references/infrastructure.md`). A security doubt goes to
`audit-security`, on the files in question.

**Partial mode**: no migration, no `db-engineer`; no AI change, no `ai-engineer`. A fix often needs one or
two specialists (a pure front-end bug: `frontend-dev` and `qa-engineer`; an API bug: `backend-dev` and
`qa-engineer`).

**A migration is not applied by its agent on the way**: it is written with its rollback, shown to the owner,
and applied on its own go (S16). The code that needs it waits for that go, or is coded against the file.

## Step 4.5: check every delivery

The method of `verify-delivery.md`. Nothing moves to the next phase before.

## Step 5: assemble and deliver

1. Read each specialist's diff: forgotten files, imports, types, the contract between routes and screens.
2. Fix the small integration gaps yourself, then run the tests touched again.
3. Read the end of each agent's detail file and weigh its risks (`verify-delivery.md`, point 4).
4. Commit by named files as soon as the work type-checks (rules 27, 28), then run
   `pos-post-impl-checklist`.
5. Tell the owner what works now, what to test by hand, the decisions taken and why, what needs the owner's
   validation (rules 22, 23).
6. Push only on the owner's explicit go (rule 27).

## How it fits

`pos-build` runs this skill at FEATURE; a spec of the Discovery module is its input; `pos-check-rls` and
`pos-mockup` serve it on the way; `pos-audit` comes after, apart. The owner is addressed in
`product.team_language`, briefs too; code, names and comments are in English.
