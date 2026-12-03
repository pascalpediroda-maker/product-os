# Build context

Skeleton version 3, maintained by `pos-build`.

Copy this file to `<pivots.dir>/product_build_context.md` (by default
`.claude/product/product_build_context.md`) and fill it below the separation line before running a
skill of the Build module. It is the Build pivot: this product's facts (stack, paths, helpers, tenants
and roles, database, runtime, interface, AI agents, tests, commits).

## Where the rules are

The rules every build applies are not in this file: they ship with the `pos-build` plugin, one file
per use, and an update of the plugin updates them.

| Codes | File | Read before |
|---|---|---|
| S1 to S19 | `rules/saas-rules.md` | code that touches a route, a query, the database, a screen or the load |
| AI1 to AI18 | `rules/ai-rules.md` | any change to the product's AI agents |
| T1 to T7 | `rules/test-rules.md` | a test, a test run, a dev server |

The skills and agents of `pos-build` carry the path. Anyone else finds the files by searching
`**/pos-build/**/rules/saas-rules.md` in Claude Code's plugins folder (`~/.claude/plugins`). Their short
forms, with this product's helpers, are in the product's `.claude/rules/`, loaded when a file of their
paths is opened (templates: `templates/rules/` of the plugin).

A pivot copied from skeleton 1 or 2 still carries the rules above its separation line. The plugin's
files are the current text; replace what is above the line by this skeleton when the owner agrees.
Nothing below the line changes.

## Who reads it

| Reader | What it takes from here |
|---|---|
| `pos-build`, `pos-dev` | the sections the request touches; `pos-dev` names them in each agent's brief |
| `pos-check-rls` | sections 4 and 6 |
| `pos-post-impl-checklist` | sections 3, 6, 7, 8, 10, 11 |
| `pos-audit` and its auditors | sections 1 to 9 |
| `pos-mockup` | sections 8 and 10 |
| `db-engineer` | sections 4, 5, 6 |
| `backend-dev` | sections 1, 3, 4, 7, and 9 when it touches an LLM call |
| `frontend-dev` | sections 1, 2, 3, 8 |
| `qa-engineer` | section 10 |
| `ai-engineer` | section 9 |
| `prd-ux` | section 8 |
| the session, for infrastructure | sections 4, 7 |

## Rules for everything below the separation line

1. **One fact, one place.** What the product's `CLAUDE.md` already states (the test space, the
   evidence folder, the branch policy) is pointed to, not copied. A section that outgrows a screen
   moves to a reference file in `memory.dir`, listed in the memory index, and this page keeps a
   one-line pointer.
2. **No customer, institution or person names.** Describe by type. People are named by role.
3. **No secret.** No key, token, password or connection string. Name the variable or the file that
   holds it.
4. **A thin section is honest.** "None" and "not known yet" are findings. A skill or an agent that
   reads an empty section says so and continues without inventing what it would have held.
5. **Language.** Headings and table columns stay in English, so skills find them. Content is written
   in `product.team_language`.
6. **Section names are a contract.** Skills and agents cite sections by number and name, and rules
   by their code (S1, AI3, T2). Keep them; add the product's own sections after section 11.
7. **A product may lift a rule.** Write it in the section concerned, with the rule's code and the
   reason in one sentence. Without that line, the rule applies.

---

## The product sections

| # | Section | What it must answer |
|---|---|---|
| 1 | Stack | the framework, language, styling, database and auth, AI provider layer, rich text, document generation, hosting |
| 2 | Where things are | the code, the specs, the tests, the design system file, the architecture root in memory, the foundation files a lead reads first-hand, the registries of services and pipelines |
| 3 | Routes and authentication | the server and browser database clients, the auth helper, the client-side user helper, the auth-unavailable error, the session-cookie guard, the route wrapper, the logger, the guard tests |
| 4 | Tenants, roles and sensitive data | the tenant levels, the tables scoped to each, the global reference tables, the role table and its capabilities, the permission helpers on server and client, the membership helpers the policies call, what data is sensitive |
| 5 | Data conventions | identifiers, timestamps, soft delete, status encodings, identity traps, rows that may never change |
| 6 | Database | where it runs, how many instances, the connection limit, the API statement timeout, the RLS event trigger, the public-surface invariant test, the reference example of an atomic function |
| 7 | Runtime and failure modes | the services and how each ships, the health probe, where logs are read, the known failure modes a change is checked against, the cost constraint |
| 8 | Interface | the design system and its component library, the interface language, dark mode, mobile primitives, display levels, the real-time conventions |
| 9 | AI agents | where agents live, the assistants and their sensitive zones, the abstraction, the public-data exceptions, the families mapped to AI3, the compliance query, how a copy is tested, the bench |
| 10 | Tests | the runners, their configuration and folders, the dev server port, the test setup, the test accounts by role, the test space and copies, the guard tests |
| 11 | Commits and help content | what is committed and what never is, where build artefacts go, how the help articles are updated |

---

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything above this comment and nothing below it. -->

# Product content

## 1. Stack

<!--
Guidance: one line per layer, with the version when it matters. Name what the code imports, not the
marketing name.
- Framework and language, styling.
- Database, auth, storage, real-time (and whether the database is hosted or self-hosted).
- AI: the abstraction layer (never "the provider X"; the providers live in section 9). Leave empty
  when `product.ai_agents` is false.
- Rich text, document generation, other heavy libraries.
- Hosting and orchestration (the details live in section 7).
- Rules that do not apply to this stack (for example S1 when the framework has no server actions),
  with the reason.
-->

| Layer | What the product uses |
|---|---|
| Framework, language | |
| Styling | |
| Database, auth, storage, real-time | |
| AI layer | |
| Rich text, documents | |
| Hosting | |

**Rules that do not apply here:**

## 2. Where things are

<!--
Guidance: paths from the repository root.
- Code, specs (target specs and archived ones), tests, scripts.
- The design system file in `memory.dir` (the same one section 8 names).
- The architecture root in `memory.dir` (the file that indexes the subsystem architecture files), and
  which `routing.zones` key loads it.
- Foundation files: the few files a lead reads first-hand rather than through an agent's report (the
  LLM abstraction, the agent runner, a pipeline at the heart of the product).
- Registries: a memory file that lists the services, workers and pipelines, with what each one is NOT
  for; a generated inventory of views and navigation. "None" if the product has none.
-->

| What | Path |
|---|---|
| Code | |
| Specs | |
| Tests | |
| Design system | |
| Architecture root | |
| Foundation files | |
| Registries | |

## 3. Routes and authentication

<!--
Guidance: the names rules S1 to S5 need. Paths and exported names, as the code spells them.
- Server database client (runs as the signed-in user) and browser database client.
- Auth helper for server code (local token check, S2), and the error it throws when the auth server
  cannot be reached.
- Client-side user helper (S2).
- The guard every database client goes through so a failed token refresh never deletes the session.
- Route wrapper (S3) and structured logger (S5).
- Guard tests: the one that lists the allowed network "get user" calls (S2), server and browser.
- Middleware behaviour when auth is unavailable (the retry page).
-->

| What | Name and path |
|---|---|
| Server database client | |
| Browser database client | |
| Auth helper (server) | |
| Auth-unavailable error | |
| Client-side user helper | |
| Session-cookie guard | |
| Route wrapper | |
| Logger | |
| Guard tests | |

## 4. Tenants, roles and sensitive data

<!--
Guidance: the tenant model rules S6 to S8 and S10 apply to.
- Tenant levels: the top tenant (for example a workspace or an organisation) and any level below it
  (a project). One line each: the table, the membership table.
- Tables scoped to each level, and the global reference tables (no tenant filter, RLS still on).
- The role table: each role's id, name and capabilities (manage, edit, comment, read). The file that
  turns a role into capabilities.
- Permission helpers on the server (one per capability, their contract) and the guard test that fails
  when a write route falls back to membership. The permissions context on the client.
- Membership helpers the access policies call (one per tenant level).
- Sensitive data: what the product treats as confidential (by type), and anything that must never be
  logged or sent across tenants.
-->

**Tenant levels:**

| Level | Table | Membership table | Membership helper (policies) |
|---|---|---|---|
| | | | |

**Tables scoped to each level:**

**Global reference tables:**

| Role id | Role | Capabilities |
|---|---|---|
| | | |

**Role to capabilities file:**

**Server permission helpers:**

**Client permissions context:**

**Guard test for write routes:**

**Sensitive data:**

## 5. Data conventions

<!--
Guidance: the conventions a migration and a query must follow, and the traps of this schema.
- Identifiers (for example a UUID primary key with a default), timestamps (created, updated), soft
  delete (the column, and that every count checks it).
- Encoded values (a status stored as an integer, its meaning, its default; never the string).
- Identity traps (for example a profile id that differs from the auth user id, and which one the
  access policies use).
- Rows or nodes that may never be deleted, hidden or reordered, and which ones may.
-->

## 6. Database

<!--
Guidance: the facts rules S9, S15 and S16 need.
- Where it runs, and whether a separate development database exists. When there is only production,
  write it here: every test touches production.
- The plan and its connection limit (the number S14 costs against), the API statement timeout.
- The event trigger that enables RLS on new tables, and the migration that created it, or "none".
- The public-surface invariant test: its path, and what it fails on.
- The reference example of a transactional function (S9): its name and migration.
-->

**Where it runs:**

**Connection limit, API statement timeout:**

**RLS event trigger:**

**Public-surface invariant test:**

**Reference atomic function:**

## 7. Runtime and failure modes

<!--
Guidance: what runs, and how the product breaks.
- Services: one row each (the app, a background worker, a renderer), its port, how it ships (a push
  that a pipeline deploys, an archive uploaded by the owner), and where its version is read. When the
  Release & Operations module is installed, point to its pivot instead.
- Health probe: the route, what it measures (response time, not "no error"), its verdicts. Whether a
  container health check may point at it (often: never).
- Logs: where the application's logs are read (a tail route, a file, the database's log query).
- Known failure modes: the list a risk card (pos-post-impl-checklist, Gate 5b) runs every change
  against. For example: a session that drops (requests of a signed-in user arriving without a
  session), several tabs (the auth lock, real-time sockets), the auth server's rate limit on the
  single server IP, the database connection limit under a burst, automatic client relaunches, a
  deploy during a long job.
- Long jobs before a push: the query or check that says whether a long job is running (an import, an
  analysis, an evaluation, a background build), all at 0 or wait. A deploy restarts the application
  and kills what it still carries (collaboration rule 29; pos-post-impl-checklist, Gate 8).
- Cost constraint: the plan the product stays on, and what an increase needs.
- Environment variables: where they live in production, which ones may reach the client (public
  values only).
-->

| Service | Port | Ships by | Version read at |
|---|---|---|---|
| | | | |

**Health probe:**

**Logs read at:**

**Known failure modes:**

-

**Long jobs running (checked before a push):**

**Cost constraint:**

**Environment variables:**

## 8. Interface

<!--
Guidance: what a front-end change must follow. Point to the design system; do not copy it.
- Design system file and its living gallery, if any; the component library folder. Tokens only, or
  raw values allowed (say which).
- Interface language (`product.ui_language`), sentence case or not, dark mode or not.
- Mobile primitives (list rows, bottom navigation, sheets) and the minimum touch target.
- Display levels: when the product shows a field only at a deeper level of detail, name the levels
  and the switch, so a new field is placed at its level.
- Real-time conventions: the subscription layer (the shared channels, S17), the job-status component
  that follows a background job live (S13), the link component that prefetches on intent and the
  guard test that keeps the prefetching link out of the signed-in app (S17), autosave debounce, what
  may still use a full refresh.
- Rich text conventions (how mentions or embedded references are stored and displayed).
-->

**Design system:**

**Component library:**

**Language, case, dark mode:**

**Mobile:**

**Display levels:**

**Real-time:**

**Rich text:**

## 9. AI agents

<!--
Guidance: fill only when `product.ai_agents` is true; otherwise write "No AI agents."
- Where agents live: a database table, code files, or both; the agent runner.
- The assistants: one row each (its level, the agents behind it, where its prompt lives, its tools,
  its views). A change meant for one never touches another (AI13).
- Sensitive zones: the files and tables whose change triggers the change protocol (AI13).
- The abstraction and the per-tenant resolver (AI1). Providers in use, and the deliberate exception to
  AI2 if any.
- Public-data exceptions (AI1): one row per surface that calls a provider directly, its file, its
  data source.
- Families: the product's agent prefixes or names mapped to the rows of AI3.
- Constraints injected into every writer, so prompts do not repeat them.
- Compliance query (AI12): the SQL or the script, with the temperature gate per family.
- Testing a copy (AI13 step 4): how a copy is made unreachable by production, and the local override
  that selects it.
- Bench: where it lives, how a run is launched, how results are judged.
- Bounded exceptions to AI5, if any, with where they live.
- Model reference (AI17): the memory file where each decisive measurement of a model is recorded.
-->

**Agents live in:**

| Assistant | Level | Agents | Prompt lives in | Tools |
|---|---|---|---|---|
| | | | | |

**Sensitive zones:**

**Abstraction and resolver:**

**Public-data exceptions:**

| Surface | File | Data source |
|---|---|---|
| | | |

**Families (AI3):**

| Agents | Family | Temperature |
|---|---|---|
| | | |

**Injected constraints:**

**Compliance query:**

**Testing a copy:**

**Bench:**

**Model reference:**

## 10. Tests

<!--
Guidance: the facts rules T1 to T7 need.
- Runners (end-to-end, unit), their configuration files and test folders; the commands to run one
  file and all (T7: the launcher that sizes the full suite on the free memory, and its minimum).
- Dev server port, and the memory file that says how it is started.
- Test setup: the file that signs in, where the session state is saved, the variables that hold the
  credentials. The scripts of `pos-mockup` read that session state file from the config key
  `build.test_auth_state`; point to it here rather than writing the path twice.
- Test accounts by role, credentials by variable name.
- Test space and test copies: if `CLAUDE.md` names them, point to it. What must never be used.
- Guard tests (unit invariants) the checklist runs: one per line, with what each guards.
- Evidence folder: the pointer to `CLAUDE.md`.
-->

| What | Value |
|---|---|
| End-to-end runner, config, folder | |
| Unit runner, folder | |
| Dev server port | |
| Test setup | |
| Test space and copies | |
| Evidence folder | |

| Role | Test account | Credentials held in |
|---|---|---|
| | | |

**Guard tests:**

## 11. Commits and help content

<!--
Guidance: what a build session commits, and how users learn of a change.
- Commit scope: the folders committed, the ones never committed (specs, documents, exports, local
  auth state). Point to `CLAUDE.md` or the git reference memory when it states it.
- Build artefacts (archives, bundles): where they go (never the repository root), and the ignore rule.
- Help articles: the process that updates them after a user-visible change (a skill, a script, a
  person), or "none yet".
-->

**Committed:**

**Never committed:**

**Build artefacts:**

**Help articles:**

## Change log

<!-- One line per change: date, what changed, why. -->
