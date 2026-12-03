---
name: pos-build
description: >
  The build router: a session that builds starts here. Implements a feature, an evolution or a change
  the owner decided, with a team sized to the work (TRIVIAL: the session alone; MINI: one or two
  agents; FEATURE: the full team, through pos-dev). Reads before it codes, works from an up-to-date
  base, checks every delivery, commits locally, waits for the owner's QA and pushes only on an explicit
  go. Use when someone says "implement the spec X", "add the feature Y", "code the change Z", "rename
  this button", "fix the typo", "build it", "/pos-build".
---

# Build

A build session turns something already decided (a spec, a framed evolution, a change the owner asked
for) into committed, checked code, then hands it to the owner for QA and ships it on the owner's go.

It does not frame a topic (Discovery module) and does not fix a bug a user reported (Support module:
`pos-support` sorts it, `pos-bug-kill` fixes it).

"Rule N" is a collaboration rule of `pos-core`, "principle N" one of its working principles. Codes such
as S2, AI13 or T1 are the rules of this plugin, in `${CLAUDE_PLUGIN_ROOT}/rules/`. "Section N" is a section
of the Build pivot, `<pivots.dir>/product_build_context.md`. `<main>` is `git.main_branch`.

## First, the product's files

Check that these exist: the Build pivot, and in `.claude/rules/` one file for each file of
`${CLAUDE_PLUGIN_ROOT}/templates/rules/` (under the same name).

All there: go on. Otherwise, in one message: which ones are missing and what they bring (the pivot: the
product's facts every build needs; the rule files: the conventions Claude Code loads by itself when a
file of their paths is opened). On the owner's OK, copy the missing ones byte for byte, from
`${CLAUDE_PLUGIN_ROOT}/templates/product_build_context.md` and `${CLAUDE_PLUGIN_ROOT}/templates/rules/`.
Never overwrite a file that exists. Then list what is still to fill: the pivot's empty sections, the
`paths:` globs (a file whose globs are placeholders never loads) and the `fill` comments. The `llm.md`
file is of no use without `product.ai_agents`. A no: go on, and say what the build will lack.

## What I read, and when

| Moment | Read in full |
|---|---|
| Always, before anything else (handoff included) | the product config, the memory index, `memory.always`, the sections of the Build pivot the request touches, the skill `pos-post-impl-checklist`, and the core rules the reading gate asks for |
| The area touched | the files of its `routing.zones` keys, and those the gate asks for through `reading_gate.areas`; nothing more (principle 9). A long file is read page after page to its last line |
| Code in another working copy than the session's folder | the files of that copy's `.claude/rules/` whose `paths` cover the code: they load by themselves only in the folder the session started in |
| MINI or FEATURE | `rules/saas-rules.md` of this plugin |
| A screen | the design system file (section 8), then [references/design-before-code.md](references/design-before-code.md) |
| A validated mockup, a spec, or an AI that talks with the person | [references/design-before-code.md](references/design-before-code.md), before any opinion, brief or code |
| An AI zone (section 9): a prompt, a tool, an assistant, a stream | `rules/ai-rules.md` of this plugin, AI13 first, before any design |
| A test, a test run, a dev server | `rules/test-rules.md` of this plugin, and section 10 |
| The database, a migration | sections 4 to 6, the database reference of `pos-tool-conventions`, `pos-check-rls` |
| A service, a bucket, a variable, a container, a deploy setting | [references/infrastructure.md](references/infrastructure.md) |
| Any git operation | the git reference memory, when the memory index names one |
| Before launching an agent | the core's `delegation.md`, and [references/verify-delivery.md](references/verify-delivery.md) |
| FEATURE, before the first agent | the skill `pos-dev` |

Not loaded: the other function pivots, the domain pivot (unless `memory.always` or a zone names it), the
shared bases, analytics, mail. A spec that lives in a shared base: that page, and nothing else.

Three zones have their own obligation:

- **An AI zone** goes to `ai-engineer`, without exception (AI13). The session does not edit it unless the
  owner explicitly accepts the shortcut.
- **A background job** is followed live on screen (S13). Creating or changing a component or a rule of
  the design system means finding the screens already built on the same pattern, and migrating them or
  listing them in the report (S11). A ratchet test that contradicts the architecture is contested: it is
  not a product rule.
- **A change that triggers requests or grows with the data** (the list is in S17): answer the six
  questions of S17 in writing before the code, cost it (triggers x reads x tabs x users, for 1, 2, then
  N), and put that figure and the patterns to avoid in each agent's brief. A pattern of S17 without a
  test that fails the day someone repeats it elsewhere is not delivered: the guard goes in the same batch.

## Step 0: read before asking

Before any question to the owner, scope and priority included:

1. **Locate the area** in the code: does the route, the component, the agent's tool exist?
2. **Read its central files**: the page, the component, the route, the agent's prompt.
3. **Read the memory and the rules** of the table above.
4. **A validated mockup**: all its screens opened before any opinion (design-before-code § 1).
5. **The reference function**: read in the spec before any brief; without a spec, I choose it on the code
   and write it in each brief (§ 2).
6. **The "intent-driven" block**, as soon as the AI exchanges with the person: written in my answer and in
   each brief, before any code (§ 3).

A question that a search or a read could have answered is forbidden. Tokens are not a criterion: between
asking and reading three files, read. Typical case: the owner lists three or four topics at once. Do not
ask "which first?" before reading the areas: the reading often shows that two topics are one fix, or that
one assumes a route that does not exist. Tiers cannot be set without reading.

## Step 0.5: an up-to-date base, before any code

The reference is `origin/<main>`.

```
git -C <repo> fetch origin --quiet
git -C <repo> rev-list --left-right --count origin/<main>...HEAD   # left: behind, right: ahead
git -C <repo> status --porcelain
```

- **First, bring the main folder's `<main>` up to date**, without losing local work (rule 3): the sessions
  that start there read their rules from it.
- Branch level and clean: code here.
- **More than a few commits behind, or a very dirty working tree:** do not code on it. Say so in one line
  and start from an up-to-date base: rebase on `origin/<main>`, or a new branch or a temporary worktree
  from it (rule 3). Never a destructive checkout on a dirty tree.

## Step 1: the tier

The tier is a technical decision: I take it and announce it with its reason in one sentence, before any
code, without waiting for agreement (rule 13).

| Tier | Criteria | Voice |
|---|---|---|
| **TRIVIAL** | a rename, a typo, a label or copy change; one file, under 30 lines, no new logic | direct, no preamble, action verbs, show only what changed |
| **MINI** | a single-component fix or evolution, under 300 lines, no migration, no new route; one or two specialists | concise, structured, without the full ceremony |
| **FEATURE** | a new view, a new table, a new flow, a new route, or a structural change | `pos-dev`, the full team |

**TRIVIAL.** Nothing more than the "Always" line and the area's memory; check that the area exists. No
team: read, edit, commit (one coherent change, no forced splitting). No end-to-end test unless a public
page changed. `pos-post-impl-checklist` light: Gates 4, 6 and 8, plus Gate 1b when a screen is touched and
Gate 5b before a push request. No help article for a typo. Voice: "Read X. Edit. Type-check OK. Committed
locally. Test: refresh page Y, check the label."

**MINI.** One or two agents, launched directly. Interface bug: `frontend-dev` and `qa-engineer`. API bug:
`backend-dev` and `qa-engineer`. Migration and API: `db-engineer`, then `backend-dev`, and `qa-engineer`.
Each file delivered is opened and checked, item by item of the brief. The full checklist.

**FEATURE.** Run `pos-dev`: the session is the lead. The full checklist. Help articles updated when the
user sees the change; architecture memory updated when the structure changes (Gate 7).

Partial is the norm: when the task needs two agents, launch two.

## While coding

- **Reuse of a service, worker or pipeline**: read the registries of section 2, and what each one is not
  for. "Already deployed" is not "fit for this new use". Views, navigation, AI entry points: the generated
  inventory, when section 2 names one.
- **Critical claims**: read the file myself. The foundation files of section 2 are never taken from an
  agent's report.
- **Model only what the owner named.** No extrapolation from examples given in conversation. More than six
  or seven fields for a new core element is a sign of over-design (rule 5).
- **The database**: every schema write, additive included, is shown to the owner and waits for its own go,
  then goes through the connector's migration operation, never another path (S16). Before a DROP or an
  irreversible ALTER, the check of the consumers' history is written, or the migration is not applied
  (S16). Coupled inserts are one transaction (S9).
- **A constraint from the owner does not authorise the alternative**: respect it, do not start another way.
- **An architecture decision is not broken** without reading its handoff or memory. Starting with "I will
  simplify by moving from X to Y" is a red flag: read first.
- **The output of a product AI agent is never patched** (a regex, a string clean-up, a downstream
  heuristic): the prompt is fixed, through `ai-engineer` (AI13).
- **Fix the design, not a wart on top of it** (rule 18): "is this the right layer?"
- **No new flow, view or component** when an existing one can be reused and adapted (rule 4).
- **Generic names**: no table, column, function, type or constant carries the name of one unit of the
  domain (the domain pivot lists them); what differs from one unit to another lives in the data, never in
  a name nor in a hard-coded list. An official label or identifier issued by the domain is data.
- **A bench**: "Running a bench" in `rules/ai-rules.md`, before any request to spend (rule 46).
- **A bug met on the way**, outside the request: filed with `pos-fix-backlog` (rule 20). A defect of what I
  am building stays in the batch.
- **No archive at the repository root**: build artefacts go where section 11 says, ignored by git.
- **No truncated extraction** of a source section: from its heading to the next heading of the same level.
- **The dev server**: T1. It is never called down without probing the port (rule 8).

## At the end of each step

1. `pos-post-impl-checklist`. No next step is proposed before what is tested, what is not and what the
   owner must test are given.
2. The user sees a change: the help articles. The structure changed: the architecture memory (Gate 7).
3. The push waits for the owner's QA, then an explicit go for that push (rule 27), asked with the two
   cards of Gate 5b. A constraint, a validated QA or an old go is not that go.

A build that stops before the owner's QA or go writes a handoff (`pos-handoff`), whose line 1 names
`pos-build`.

## Skills and agents

| You want to | Skill or agent |
|---|---|
| build with the full team | `pos-dev` |
| check access policies, both ways (new query, new table, schema change, unexpected empty result) | `pos-check-rls` |
| close a step, every tier | `pos-post-impl-checklist` |
| make a mockup, whatever skill asks for it | `pos-mockup` |
| audit the code, apart from a build | `pos-audit` |
| define or evolve the visual identity, before a redesign | `pos-visual-identity` |
| migrations and policies; routes and server logic; screens; tests | `db-engineer`; `backend-dev`; `frontend-dev`; `qa-engineer` |
| the product's AI agents | `ai-engineer` |
| the pattern of a screen, and the review of its render | `prd-ux` |
| a security doubt | `audit-security`, on the files in question |
| frame, write a spec (before) | the Discovery module |

Conventions: the owner is addressed in `product.team_language`; code and commit messages are in English;
user-facing strings follow `product.ui_language`, with no em dash (rule 40). Commits: named files only
(rule 28), in the scope of section 11 and the branch policy of the product's `CLAUDE.md`. Specs live where
section 2 says. A choice the owner settled is not raised again as a risk.

## When something is missing

Say it in one line, continue with what exists, and never invent what the missing piece would have brought
(principle 10).

| Missing | What the build does |
|---|---|
| the Build pivot, or one of its sections | names it, applies the rules of the plugin, and asks the owner only what a step cannot go without (the auth helper, the test space) |
| an older pivot that still carries the rules above its separation line | nothing breaks: the plugin's files are the current text. Say it once and propose the new skeleton above the line; nothing below it changes |
| no zone in `routing.zones` for the area | said; the memory is found through the index, and a line of `routing.zones` or `reading_gate.areas` is proposed |
| no database connector callable | no migration and no data check: the change is written as migration files the owner applies, said in the report |
| `deploy.provider` empty | the push is followed only through `origin/<main>`, said in the report |
| `product.ai_agents` false | the AI rules and `ai-engineer` do not apply |
| the Discovery module | a framing need is said to the owner; the build does not frame |
| the Support module | a bug met on the way goes into a handoff for another session (rule 20) |
| no help content process | the article to update is listed for the owner in the report |
