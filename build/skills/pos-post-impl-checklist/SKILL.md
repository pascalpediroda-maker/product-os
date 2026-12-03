---
name: pos-post-impl-checklist
description: >
  The eight gates that close every implemented step (a feature done, a bug fixed, an agent tuned): what
  was tested, what was not, what the owner tests, the interface gate, lint and tests, security, the proof
  card and the risk card, local commits, help articles and memory, the final report. Used by pos-build
  (MINI and FEATURE in full; TRIVIAL light: Gates 4, 6, 8, plus 1b when a screen is touched and 5b before
  a push request), pos-dev and pos-bug-kill. Use when a step is implemented, or on "close the step",
  "post-impl checklist", "/pos-post-impl-checklist".
---

# Post-implementation checklist

After each implemented step, go through the gates in order. They are the session's work list; the owner
reads only the report of Gate 8. Do not propose the next step before Gate 8.

"Rule N" is a collaboration rule of `pos-core`, "principle N" a working principle; codes such as S2, AI13 or
T7 are the rules in `${CLAUDE_PLUGIN_ROOT}/rules/`; "section N" is a section of the Build pivot. `<main>` is
`git.main_branch`.

## Gate 1: the session's tests

A concrete list: which scripts and commands ran; on how many cases or rows; which assertion was checked; the
factual result (numbers, status codes, captures).

**A dialogue of the product's AI** (any turn that asks the person something) is tested with at least one
off-script reply per question: a question back, a sentence instead of the expected word, a refusal, another
language. A flow tested with clean answers only is not tested: one passed a scripted QA, then turned the
person's sentence about the product into the name of a record. A change to an assistant's journey also needs
one long conversation, held from end to end, that changes page and comes back to its subject. Before the QA,
read the flow against AI18: a step filled by code reading free text is a defect, fixed before Gate 2.

## Gate 1b: the interface gate

As soon as a screen is touched, before Gate 2: read [references/interface-gate.md](references/interface-gate.md)
in full, its table and its seven checks. Rereading the design system is not enough: the comparison with the
neighbouring screen is what catches the gaps. The session fills the table itself, never the agent in its
place, and it appears in the Gate 8 report. A gap neither aligned nor justified is fixed before Gate 2.

## Gate 2: the gaps left

An honest inventory of what was not tested: components changed but not exercised; data handled but not
observed (50 of 51 rows untouched); downstream integrations (LLM calls, assistants, agents) never called;
edge cases noted but not covered.

## Gate 3: for the owner to test

For each user-visible change: the exact URL or flow; the sequence of actions (click X, type Y, wait for Z);
the expected outcome; what would signal a regression.

Back-end only (no visible effect): write "No end-to-end test for the owner: back-end only." and continue
without waiting.

## Gate 4: lint, type-check, and the whole unit suite before a push

- The product's lint passes. The type-check passes (or the build, when it runs it), on a real install of the
  dependencies: a linked dependency folder does not check what production builds.
- **Before any push: the whole unit suite**, through the launcher of section 10 (T7), not only the tests of
  the batch. Guard tests fail on code they were never written for: a fix pushed after its own tests alone
  turned a guard red on `<main>`. The build often runs no test, so nothing else catches it.
- No new warning (say the severity; existing warnings do not fail the gate).

## Gate 5: light security check

- The service-role key never reaches client code (S8). A variable exposed to the browser holds nothing
  sensitive.
- A new bucket is private, reached by links with an expiry (S10).
- No prompt content, user text, amounts or names in logs (S10).
- New routes authenticate with the auth helper of section 3, never with a network "get the user" call in
  server code (S2); its guard test stays green.
- **Schema touched, or a new `SECURITY DEFINER` function:** read the database's security advisors, then run
  `pos-check-rls`, which holds the rules on RLS, policies and definer functions.
- The public-surface invariant test of section 6 stays green.

## Gate 5b: the proof card and the risk card

Before any push request, both cards. Before a production write without a push (a migration, a prompt, a
configuration), the risk card. The session fills them itself, never the agent in its place.

**The proof card**: the list of what ships, in functional terms (what was broken or missing for the user,
what now works). For each point, the capture that proves it (its absolute path), or "not proven, because
...". Plus the QA proposed to the owner.

**The risk card**, one line per change that goes to production (code, migration, prompt, configuration):

| Change | Real benefit, proven (for whom, the proof) | Plausible worst case | How it is detected | Rollback (ready) |
|---|---|---|---|---|

1. **Benefit:** what changes for a user, or the real access closed (what a caller obtains today). "Nothing
   measurable": the change does not ship, even when it is already coded.
2. **Pre-mortem:** look for how it breaks, not for reassurance. Run the change against the known failure modes
   of section 7 (a session that drops, so a signed-in user's requests arrive without a session; several tabs;
   the auth server's rate limit on the single server IP; the database's connection limit under a burst;
   automatic client relaunches; a deploy during a long job). Every error path counts: an empty read that
   becomes an error is a regression.
3. **Load:** for any mechanism per page, per tab or per element, the S14 formula against the database's
   connection limit.
4. **Scope:** the change stays within the bug or the request. Any widening has its own line and its own proven
   benefit.
5. **A migration that changes the behaviour of what exists** (S16) has its own line, with its rollback
   migration written, and is never applied before the go that names it. An additive migration is also shown
   to the owner and applied on its own go, never on the go of a code batch.

Incident: a migration with no benefit (rights removed from functions that already answered "no") was applied
to production inside the go of a code batch, without its risk being presented. It worsened an outage the same
evening.

## Gate 6: local commits

- **Commit as soon as the work holds and type-checks** (rule 27), without waiting for the owner's QA.
- **Granularity: what is efficient.** One feature over three coherent layers tested together: one commit is
  fine. Two independent fixes: two commits.
- **Named files only** (rule 28), in the scope of section 11.
- **Clear messages:** a message says what was done. Not "WIP", not "fix", not "update".
- **Commit is not push.** Commits stay local until the owner says "push".

## Gate 7: help articles and memory

- A user-visible change (a new view, a dialog, an interface action, a copy change of a paragraph or more):
  the help articles, through the process of section 11.
- A structural change (a new table, a new core element, a new kind of agent, a new pipeline): the
  architecture file the memory index names for that zone (principle 4).
- A new capability for users, or one that changes (not a bug fix, not a relabel), when the product keeps a
  list of what it does today (the memory index names it; marketing copy cites only that list): its line added
  or updated, in what the user gains, with the date, committed with the batch; what the batch leaves undone
  goes under the list's "not yet" part. A change of price or plan is said to the owner, so that the
  Go-to-Market pivot follows.
- A minor change (a typo, an internal refactor, a performance tweak): nothing.

## Gate 8: the final report (in `product.team_language`)

For the owner, in the user's terms (rules 22, 23): never gate numbers, slugs or a list of code files. A
capture or a document that is named keeps its absolute path. In this order:

1. **Status**: "Done." or "Not done: X remains.", then what the owner must do or test (Gate 3).
2. **What changed for the user**: what was broken or missing, what works now, how it was checked (Gate 1),
   what was not tested (Gate 2).
3. **The interface gate table** (Gate 1b) when a screen was touched: never omitted, with the neighbour named
   by its screen or URL.
4. **Documentation**: the help articles created or updated, and whether the architecture memory was updated.
5. **The cards of Gate 5b**, never omitted as soon as the batch carries something that will go to production,
   even when the push request comes later. The risk card also for a production write without a push.

Then wait for the owner:

- QA validated: the work is already committed; wait for an explicit "push"; before it leaves, no long job
  running (hard rule 5).
- A bug found: fix it before moving on.
- No time to test: state the risk, and agree to move on without a net.

## Hard rules

1. **No push that deploys without the owner's explicit go for that push** (rule 27), even after a validated
   QA. The owner may batch pushes, or never push.
2. **No next step before Gate 8.** The lists of Gates 1, 2 and 3 are a coverage contract: without them, the next
   step may break on a regression the type-check cannot see.
3. **An agent's report is never proof of delivery**: for each item of the brief, open the file and check
   (`${CLAUDE_PLUGIN_ROOT}/skills/pos-build/references/verify-delivery.md`).
4. **No push request without the two cards, no production write without the risk card.** A change whose
   benefit is not proven does not ship.
5. **Before pushing on the go** (rule 29): no long job running. A deploy kills what the application still
   carries. Run the check named in section 7 (or the Release & Operations pivot) and wait for zero. None
   named: say so, and ask the owner where in-flight work is read before the first push.
6. **Watch after every push or production write.** For 15 minutes after the build is green or the migration
   applied: the database's logs (requests per 5 minutes, 5xx, 429, database errors) and the application's logs
   (section 7), compared with the hour before. Any drift: tell the owner at once, rollback ready, before
   anything else. With `deploy.provider` set, follow the build to green first (`pos-tool-conventions`,
   Easypanel reference, section 4).
7. **After every push to `<main>`, bring the main folder up to date** (rule 3): the sessions that start there
   would read stale rules and memory.
8. **An agent that delivers wrong, too wide or badly reported work:** fix the brief in the same session (rule
   38), say what changed, and record the agent's fault so that its prompt is corrected in the OS (principle
   15). No go is asked for that.
