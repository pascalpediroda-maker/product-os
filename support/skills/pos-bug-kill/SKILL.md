---
name: pos-bug-kill
description: >
  Fix bugs, one at a time. Two uses. One bug: a backlog entry, a bug the owner describes, an AI agent
  that drifts or needs tuning, or what `pos-support` sends; taken from its cause to the message to the
  person, then done. A session: empty the fix backlog and ship it as a minor fix release (files the
  in-app reports and the bugs received by mail, checks each entry against what is deployed, then moves
  on to the next). Always RED, GREEN, REFACTOR, one commit per bug, a push on the owner's go. Use when
  someone says "bug kill", "empty the backlog", "let's kill bugs", "fix session", "fix FIX-12", "this
  is broken, fix it", "/pos-bug-kill".
---

# Bug kill: fix one bug, or empty the backlog

`pos-support` sorts the signals. This skill fixes. It has two uses:

| | **One bug** | **A session** |
|---|---|---|
| It receives | `<prefix>-n`, a bug described (text, capture), an agent that drifts or needs tuning, what `pos-support` sends | nothing, or an angle ("by area", "quick burn") |
| Step 1 | point 1 only, then a search for an entry that already exists | in full |
| Step 3 | no angle, no list: this bug is presented | the angle, then the next entry |
| Backlog entry | an existing one is updated. **With none, none is created** while the bug is being fixed | each entry, at each transition |
| After | the report, then stop (`pos-support` takes over again if it had other signals) | on to the next entry |

The rest is common. In the steps below, "the entry" also means one bug with no entry: what is written
in the backlog then does not apply, and the bug is named by what the user sees. A neighbouring defect
found on the way still gets its own entry.

**One bug is never lost.** As soon as it is not fixed in the session (the owner refuses or defers it,
their go has not come, it does not reproduce, other work takes it over, it waits for a decision, it is
too big), its entry is created with everything already found (Step 3). The only exceptions are the
verdicts "Not a bug", "Don't do" and "Already fixed", told to the owner with their proof. The person who
reported it always has their answer prepared (Step 7).

**One entry at a time.** Take it, check it in full, fix it, then move on. Never two fixes at once, never
a grouped list of questions. Observed: a session that sorted fifty entries at once was told to stop. The
only exception is sorting the `To triage` entries when the owner asks for it ("Sorting is not fixing",
`references/verify-entry.md`).

It does not frame an evolution (`pos-opportunity`) or ship a feature (`pos-build`). "X is missing" first
passes the test of `pos-support` ("A missing function is not support"). A defect of a function that was
shipped is a bug, even if it dates from the first day. A bug whose fix is a project (effort L) leaves.

"Rule n" is a collaboration rule of `pos-core`, "principle n" a working principle. Support pivot
sections are cited by number (the list is in `pos-support`). `<main>` is `git.main_branch`.
`<prefix>-n` is an entry's ID: this product's prefix (section 3, `FIX` by default), then the number
Notion gave it.

## Step 0: memory first

No search and no read of the code before these reads. The code confirms what memory says.

| When | Read in full |
|---|---|
| Always | the product config; the Support pivot; the memory index and `memory.always`; `engineering.md`, `release.md` and `delegation.md` of the core rules; the product's `CLAUDE.md`; `references/fix-procedure.md`; `${CLAUDE_PLUGIN_ROOT}/skills/pos-fix-backlog/SKILL.md` and its `references/grid.md` |
| Always, when not coming from `pos-support` | `${CLAUDE_PLUGIN_ROOT}/skills/pos-support/SKILL.md`: the three rules, and "What you may state" |
| Before checking an entry or a bug described | `references/verify-entry.md` |
| Before Step 1, points 3 and 4, or when one bug came by mail or from the app | `references/intake.md` |
| Before the first call to a connector | its reference in `pos-tool-conventions` |
| Before launching an agent, and when it returns (`modules.build` true) | `verify-delivery.md` of the `pos-build` skill (in `skills/pos-build/references/`, beside the rules folder of `pos-build` the session digest names) |
| Before the first agent brief, the first write of code or data | `pos-post-impl-checklist`, when `modules.build` is true; `client-data.md` of the core rules |
| Before presenting a fix in a service that ships separately, and before asking for any push (Steps 6 and 7) | `references/release.md`; the Build pivot section 7 when section 7 of the Support pivot points to it |
| A real user's journey | `usage.md` of the core rules, section 10, the analytics memory, `${CLAUDE_PLUGIN_ROOT}/skills/pos-support/references/user-journey.md` |
| Something is missing (a config key, a pivot section, a module, a connector) | `references/when-missing.md` |

Then bring the main folder's `<main>` up to date, if the session has not done it (rule 3).

**The area:** the files `routing.zones` lists for the zones section 3 gives it, and its area rule, read
before any hypothesis, once per area. When the fix touches them: the design system (any UI, rule 4), the
end-to-end testing memory, the migrations memory. An entry about the quality of an AI output or an
evaluation: the bench reference first (how it is measured, what was already refuted). An AI agent: the
AI rules (`rules/ai-rules.md` of `pos-build`) and section 9 of the Build pivot.

Tell the owner the exact list of files read.

## Step 1: what is deployed, the backlog, the reports

1. **The reference is what is deployed: `origin/<main>`, fetched now,** not the local folder (rule 30).
   ```
   git -C <repo> fetch origin --prune
   git -C <repo> rev-list --left-right --count origin/<main>...<main>   # behind, ahead
   git -C <repo> status --short
   ```
   Several sessions push from worktrees: the local `<main>` can be far behind production and carry
   others' unpushed commits. Then every check reads `origin/<main>`, every fix is made in a temporary
   worktree based on it, and the release ships from there. With `git.push_deploys` false,
   `origin/<main>` is the shared reference, not proof of what runs: section 7 says where that is read.

   **One bug: after this point, search the backlog** (the query of `pos-fix-backlog`, "Reading the
   backlog", without its status filter; words of the symptom, and the area). An entry exists: that one
   is handled, and a closed entry for the same symptom is read before any hypothesis. None: continue
   without. Notion does not answer: say so at the top of the message. Then Step 2.
2. **The open entries,** with that query, statuses `To triage`, `To clarify`, `To fix`, `In progress`: a
   list to choose the next one from, not a sorting. `In progress` with no commit is left over from an
   interrupted session: back to `To fix`. A `To clarify` entry is read when its turn comes; if the owner
   has answered in its body, it goes back to checking.
3. **The in-app reports,** read only: `references/intake.md`.
4. **The bugs received by mail:** `references/intake.md`. Search for them yourself, never ask "which
   mail?".

## Step 2: check the entry against what is deployed

The next entry by priority, or the bug received, is checked alone, with no dev server: the code at
`origin/<main>`, the git history, the database state (SELECT). It is read in full, captures opened, and
gets one proven verdict. **The method, the verdicts and the brief for a checking agent are in
`references/verify-entry.md`.** A bug with no entry gets a verdict of the same table, told to the owner;
nothing is written in the backlog.

**Tuning an AI agent** (the owner already knows what to change) is not checked like a bug: write what the
agent produces today and what it must produce, on a real case.

## Step 3: choose the entry, present it, get the go

**In a session, the owner chooses one of three angles:** by **priority**; by **area** (its memory is
loaded once, and neighbouring entries touch the same files); **quick burn**, as many small entries as
possible (XS and S, code only, checkable without an AI call or an import), closings without code
included. With no instruction, take the angle section 6 names; if it names none, ask in one line, after
the reads of Step 0 and the state of the backlog (Step 1), never before.

Severity, effort and priority follow `pos-fix-backlog`, `references/grid.md`, and the product's own rule
if section 6 sets one. Not taken: the L entries, and the entries of an area under ongoing work (they go
to that work's session).

**Fixes to the product's AI agents are part of the bug kill.** They follow the AI change protocol (AI13
of `rules/ai-rules.md`, `pos-build`): the AI engineer role, a copy production does not resolve, a bench before and after, then
the owner's judgement of the perceived result (rule 26) before the copy is promoted.

**Each entry keeps its real severity.** Before taking it, write what a user or a caller gets today and
what the fix changes for them. "Exposed" does not mean "dangerous": if the caller gets nothing, the
verdict is "Don't do", even when the fix is easy. The number of entries fixed is never a goal. Observed:
a minor defect, presented as one of seven "security holes", became a migration over dozens of database
functions that worsened an outage.

**Present the entry** in short text, no choice pop-up: its `<prefix>-n` **and** its title, at every
mention in every message; what the user sees; the proven cause; the fix and its effect. Write its
`Priority`. **The technical fix is yours, at the right level, announced, never asked** (rules 13 and 14):
when the cause is duplicated code, the fix is one shared component, and you never ask "shall I
factor it out?". The owner's go is about the product (what the user sees, the scope), not the way.

**Checkpoint 1: the owner's go on this entry.** It is the only wait before the fix: neither the sorting
nor the reproduction is validated on top. **It does not replace the other agreements:** a paid AI call
(rule 46), a schema change, a write in a customer's space (rule 32), a mockup when the visible structure
changes, putting an AI prompt live (rule 31), a push (rule 27).

- **The owner's message is already the go** when they state the bug as a fact ("X is broken"), say what
  they want, or ask for the fix ("fix FIX-12"). Their order wins even when the bug comes from a customer
  ("the export is broken for that customer, fix it"). Present in two lines and fix in the turn. The
  same for an obvious fix (a typo they point at, a visible regression).
- **Wait for the go** when the owner only passes on someone else's signal ("a customer says that..."),
  when you chose the entry (session), when the check contradicts what they described, or when the fix
  changes something other than what they named. A question ("is it normal that...?") gets a proven
  answer, then a wait.
- **One bug is presented with its cause proven.** When the code does not prove it, reproduce first
  (`references/fix-procedure.md`, RED). The test that shows the bug and its worktree are allowed before
  the go; the fix is not.
- **An incident or a load bug:** its three deliverables come before the presentation. **An entry that
  carries requirements** is presented with their table, even when the go is already given.
- **The owner defers it, or the session does not fix it:** with no entry yet, it is created
  (`pos-fix-backlog`, "File an entry") without losing the analysis: `To fix` or the verdict's status,
  severity, effort, proven cause, proposed fix, capture attached, `Customer to notify`. Give its ID,
  title and link. **They say never to do it:** `Dropped`, with their reason.

**To the end.** Unless the owner refuses or defers, an entry presented is fixed and closed, even when its
severity is lowered on the way. Their "go ahead" is a go to fix it and close it. An entry they call
minor, or that does not bother them, drops in priority and stays `To fix` with their remark, never
`Dropped`. Never leave an entry before it is closed. **In a session,** once it is closed (`Released`,
`Dropped`, `Ready to deploy`, `Requalified dev`) and the owner has read the report ("ok"), go on to the
next one in the angle, without asking "next?". The fixes pile up in the worktree and leave together; the
owner says when.

**One bug that is too big** (effort L, or a design decision) is not fixed here: give the owner the
analysis; if they keep it, the entry is created as `Requalified dev` with the prompt for its build
session. **A real security hole** goes before everything else: tell the owner at once; their go is needed
for the fix as for any bug.

## Step 4: fix it

**The base.** When the local `<main>` is not level with `origin/<main>`, work in a temporary worktree:
`git -C <repo> worktree add <path> -b fix/bug-kill-<YYYY-MM-DD> origin/<main>` (`fix/<subject>-<date>`
for one bug), with its own clean dependency install, never a link to another checkout's dependency
folder: a type-check through a link does not check what production builds.

1. **Backlog,** if the entry exists: `In progress`.
2. **RED, GREEN, REFACTOR:** `references/fix-procedure.md`, in full. It says which agents fix which kind
   of bug, when to stop and say so, and what to do with a bug met on the way.
3. **Commit** (named files, one commit per bug; one bug that came from an in-app report carries its
   marker `report:<id>` in the message), **then the backlog,** if the entry exists: `Ready to deploy`,
   `Commit` = the short hash. `Released` only once live (Step 7). The backlog is written at each
   transition, not at the end: an interrupted session must leave it right.

**Every fix that touches a screen passes the interface gate** of `pos-post-impl-checklist` (Gate 1b: a
table element, neighbouring screen, gap; every state rendered and opened). The brief names the
neighbouring screens to mirror (`file:line`) and forbids any component, mode or size they do not use. A
fix that changes the visible structure goes through `pos-mockup` and the owner's go on the mockup,
before the code.

## Step 5: QA

`pos-post-impl-checklist` on the fixes made, when the build plugin is installed; otherwise the same
points by hand:

- **Checked by the session:** type-check, lint, unit tests, end-to-end tests of the areas touched, the
  invariant tests when the schema moved. What ran, on how many cases, with what result.
- **Holes left:** what changed but was not exercised, what was not tested, and why.
- **For the owner to test:** one line per visible bug (URL, action, expected result, what would signal a
  regression). A fix with no visible effect says so.
- **Help content:** `pos-kb-article`, when the fix changes a behaviour an article describes.
- **Architecture memory, in the same turn as the fix:** look for the subject in `memory.dir` before
  coding; after, if memory is silent, wrong or stale on what was read or changed (a mechanism, a rule, a
  trap, a measured figure), update it in one write and say so. A defect that reveals a mechanism written
  nowhere is a memory entry, not only a commit.
- **The report,** status first (rules 22 and 23); then wait for the owner's QA.

## Steps 6 and 7: ship, then close the loop

`references/release.md`, read in full before asking for the push. One bug ships like a session: same
cards, same checks, one line instead of several. The push waits for the owner's explicit go; the entries
go to `Released` once live and watched; every person who reported a bug gets a draft the owner sends.

## Stopping before the end

When an entry waits on the owner, or the context runs short: a handoff (`pos-handoff`), line 1 naming
`pos-bug-kill`. The state is in the backlog: point to the entries by ID and title, name the worktree by
path and the angle, the `Ready to deploy` entries that wait for the push, and what waits on the owner,
numbered.

## Checkpoints

0. **Memory read,** list announced.
1. **The owner's go on the entry presented,** already given when their message says so. No fix before;
   the test that reproduces one bug is allowed.
2. **Stops during a fix:** only the four cases of `references/fix-procedure.md`.
3. **QA** by the owner (Step 5).
4. **The explicit push go** (Step 6).

## What is not done here

- Fix several entries at once, or send the owner a list of questions.
- Create an entry for one bug, or for a defect of your own work, that the session fixes. In a session,
  the in-app reports and mails of Step 1 always get one.
- Open the backlog list, ask for the angle or go on to another entry when the owner gave one bug.
- Write to a customer's data or to their in-app report (rule 32, `references/intake.md`), test on a
  reference or imported item (rule 33), send a message to a customer.
- Push without a go, or push a local `<main>` that carries other sessions' work (rule 29).
- Run a full audit: one targeted auditor at most, on one route or one agent.

## Conventions

The owner is addressed in `product.team_language`; code and the backlog's structure are in English; its
entries are in the team's language; user-facing text follows `product.ui_language`. The product's terms
are used as the product names them. Commits: named files, within the scope and branch policy of the
product's `CLAUDE.md`. Evidence: the folder it names, subfolder `<YYYY-MM-DD>-bug-kill`
(`<date>-<subject>` for one bug).
