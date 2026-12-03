# pos-build: Build

The build function of the product OS. It depends on `pos-core` and is switched on by
`modules.build: true` in the product config.

## Install

```
claude plugin marketplace add pascalpediroda-maker/product-os --scope project
claude plugin install pos-build@product-os --scope project
```

The core is installed with it if it is not there yet. Then open a new session in the product
repository, run `/pos-setup` (it connects the database and deploy connectors), and set
`modules.build: true` in the product config. The full sequence and the choice of scope are in the [root README](../README.md).

## What it guarantees

- **A build session loads only what building needs.** The sections of the Build pivot and the memory
  zones the request touches, the rules of the size of the work, the database connector and the deploy connector. Nothing from the other functions.
- **The work is sized before it starts, and every delivery is checked.** A tier announced with its
  reason (the session alone, one or two specialists, the full team), a base level with the deployed
  reference, and every agent's delivery opened and checked item by item against its brief.
- **Nothing reaches production without a proven benefit and the owner's go.** Every step closes with
  the post-implementation checklist: the session's tests, the interface compared with its neighbour,
  the gaps named, the owner's test list, a risk card per change (benefit, worst case, detection,
  rollback) and a proof card for the push, local commits, and a push only on an explicit go, watched for
  15 minutes after.
- **The SaaS stays isolated and the database stays up.** Authentication on every route with a local
  check, tenant isolation in policies and code, row-level security on every table, coupled writes in
  one transaction, load designed and costed before the code (the triggers and the fan-out of every
  new mechanism), every schema write shown to the owner before it is applied, and a hook that refuses
  an unbounded heavy query on the database.
- **A mockup is faithful to the app before anyone sees it.** It starts from snapshots of the real
  pages in the test space and passes six gates: gestures, contrast, side by side with the app, components
  copied element by element, the information inventory, and a review by the UX agent.
- **The product's AI changes through one protocol.** When the product runs AI agents, every change
  goes through the AI engineer, a copy production never resolves, a bench before and after, and a
  full snapshot for rollback.

## What it contains

| Piece | Where | What it does |
|---|---|---|
| Rules | `rules/saas-rules.md`, `rules/ai-rules.md`, `rules/test-rules.md` | what every build applies, one file per use: building a multi-tenant SaaS (S1 to S19), engineering the product's AI and running a bench (AI1 to AI18), tests (T1 to T7). An update of the plugin updates them |
| Build pivot | `templates/product_build_context.md` | the product's facts those rules need: stack, paths, auth helpers, tenants and roles, data conventions, database, runtime and failure modes, interface, AI agents, tests, commits |
| Path rules | `templates/rules/` | seven short files for the product's `.claude/rules/`: the short forms of the rules plus the product's helpers. Claude Code loads each one by itself when a file of its paths is opened: `api-routes`, `data-access`, `ui`, `llm`, `load-and-realtime`, `scripts`, `generic` |
| `pos-build` | `skills/pos-build/` | the single entry of a build session: the product's missing files, what to read and when, read before asking, an up-to-date base, the tiers TRIVIAL, MINI and FEATURE. Annexes: the design before the code, checking a delivery, infrastructure |
| `pos-dev` | `skills/pos-dev/` | the FEATURE tier: the session as dev lead with five specialists in dependency order. Annex: the lead's guide |
| `pos-check-rls` | `skills/pos-check-rls/` | row-level security checked both ways (blocked and exposed), definer functions, fix patterns |
| `pos-post-impl-checklist` | `skills/pos-post-impl-checklist/` | the eight gates that close every step, with the interface gate (annex), the proof card and the risk card |
| `pos-audit` | `skills/pos-audit/` | an audit on one axis or on all seven, by the `audit-*` agents, each finding with a verdict; it corrects nothing before the owner answers |
| `pos-mockup` | `skills/pos-mockup/` | a mockup built on snapshots of the real pages, with its scripts (snapshot, contrast and click check, side-by-side comparison, the shared scenario bar) and its six gates (annex); for any skill that asks for a mockup |
| `pos-visual-identity` | `skills/pos-visual-identity/` | the visual identity, its tokens, and the cascade into components |
| Specialist agents | `agents/db-engineer.md`, `backend-dev.md`, `frontend-dev.md`, `qa-engineer.md`, `ai-engineer.md`, `prd-ux.md` | database, back end, front end, tests, the product's AI, mockups and UX review. None starts a server or kills a process (T1); each returns a three-sentence message for the owner and writes its detail to the file its brief names. No agent sets a model: the session that launches it decides |
| Auditors | `agents/audit-*.md` | one audit axis each, for `pos-audit` |
| Heavy SQL guard | `hooks/guard-heavy-sql.mjs` | refuses a query on the database connector that holds a heavy construct (regex, a text cast of JSON, `generate_series`, a cross join) unless it starts with a statement timeout of 10 s at most |

The agents that work on the database (`db-engineer`, `backend-dev`, `ai-engineer`) declare no tool list, so
they reach the database connector of the session whatever its install name. The others read and write files,
without the database: the session gives them what they need from it.

## Fill these first

| What | Where | How |
|---|---|---|
| The Build pivot | `<pivots.dir>/product_build_context.md` (by default `.claude/product/`) | `pos-build` proposes to copy it the first time it runs; fill it below the separation line, section by section. A thin section is honest: "none" is a finding |
| The path rules | `.claude/rules/` | `pos-build` proposes to copy the missing ones, and never overwrites one; fill the `paths:` globs (a placeholder glob never loads) and the `fill` comments |
| The module switch | `modules.build: true` | in the product config |
| `product.ai_agents` | the product config | `true` when the product runs AI agents for its users: the AI rules and `ai-engineer` then apply |
| `git.main_branch`, `git.push_deploys` | the product config | the reference the build checks its base against, and whether a push ships |
| `deploy.provider`, `deploy.project`, `deploy.app_service` | the product config | so a push is followed to a green build |
| `build.test_auth_state` | the product config | the saved session state of the test account (a path relative to the repository), read by the `pos-mockup` scripts |

Worth filling too:

- `routing.zones`: one key per area of the code, with its architecture file, so a build loads only
  the zone it touches. `reading_gate.areas` ties the paths of that area to the same file, and enforces
  the reading.
- A reading gate entry, so a build cannot act before it has read its pivot:

  ```json
  "reading_gate": {
    "skills": {
      "pos-build": {
        "require": ["pivot:product_build_context.md", "pivot:product.config.json"],
        "min_reads": 3
      },
      "pos-dev": {
        "require": ["pivot:product_build_context.md", "pivot:product.config.json"],
        "min_reads": 4
      }
    }
  }
  ```

The pivot and the path rules carry a separation line. The plugin's part (above the line; in a path rule,
between the frontmatter and the line) may change with an update; the product's part never does.

## A product that already has a Build pivot

Nothing breaks and nothing is required. Until skeleton 2, the S, AI and T rules were in the pivot, above its
separation line. They are now in `rules/` of the plugin, with the same codes and the same text.

- The sections 1 to 11 keep their number and their content: every skill and agent finds them as before.
- The old copy of the rules, above the line, is simply no longer read; the plugin's files are the current
  text. A rule the product lifted is written in a section, below the line: it still applies.
- Worth doing, on the owner's go: replace everything above the line with the new skeleton (a 55 KB pivot that
  a gate makes a session read falls to about a third), and let `pos-build` copy the path rules.
- A document of the product that cites "S9 of the Build pivot" still resolves: the code has not changed.

## Connectors

| Connector | Needed for |
|---|---|
| The product's database connector (for example Supabase) | schema reads, migrations, access-policy checks, data checks, the logs watched after a push |
| The deploy connector (for example Easypanel), optional | following a push to a green build, reading a service's logs; without it, a build cannot be followed and that is said |

The core `pos-setup` skill connects them; the core `pos-tool-conventions` skill says how each is used
(Supabase and Easypanel references).

## How it fits with the core

- **The reading gate** holds a gated build skill until its pivot and config are read, when the config
  lists it under `reading_gate.skills`.
- **The guards of the core** ask before destructive git and delete commands, and before a push that
  deploys. This plugin adds the heavy SQL guard on the database connector.
- **`pos-orient` lists open handoffs.** A build that stops before the owner's QA or go writes a
  handoff through the core `pos-handoff` skill, whose line 1 names `pos-build`.
- **The collaboration rules and principles of the core apply everywhere here.** The skills and
  agents cite them by number and do not repeat them.

## With the other modules

| Module | What it brings to a build | When it is missing |
|---|---|---|
| Discovery | the framed topic and the spec a FEATURE implements; the personas `prd-ux` keeps in mind | the build works from the owner's request; no framing is invented |
| Support & Success | the fix backlog where a bug met on the way is filed (`pos-fix-backlog`); the bug kill, which uses this plugin's specialist agents for its fixes | a bug met on the way goes into a handoff for another session |
| Release & Operations | the release path, the version, what is live | the Build pivot's section 7 holds the services and how each ships |

A missing module is said, and the work continues without it. Nothing it would have brought is
invented.
