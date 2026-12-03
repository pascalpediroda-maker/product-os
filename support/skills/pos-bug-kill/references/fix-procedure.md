# The fix procedure: RED, GREEN, REFACTOR

Annex of `pos-bug-kill`, Step 4. Any other skill that fixes a bug follows it too. Read it in full
before reproducing.

## RED: reproduce

Without a reproduction, a fix treats a symptom.

**Before any cause:**

- **What worked and no longer works is dated first** (rule 18): in the database, when the symptom
  appeared (counts per day before and after); in the history of the files on `origin/<main>`, the
  commit of that date and what it changed. The fix finishes or undoes that commit; it does not add
  one more path.
- **The cause is what the failing case has in particular.** Name what sets it apart from the cases
  that work: the data involved, the path added recently or for one customer, the special treatment.
  The fix removes or aligns that. A check on the output (a filter, a check after the fact, a rewrite
  of the result) is never the first proposal: it treats the symptom. Observed: links an assistant
  pasted on the wrong items came from the one kind of result where its tool asked it to write an
  external address; the session first proposed an output filter, then a bench, instead of removing
  that special treatment.

**By signal:**

- **A real user's journey:** `${CLAUDE_PLUGIN_ROOT}/skills/pos-support/references/user-journey.md`.
- **An incident or a load bug** (bursts of requests, a client loop, a saturated database): RED does
  not stop at "the mechanism exists". Three deliverables, all before proposing GREEN (a RED was once
  handed back without the last two, and the owner found them):
  1. **The trigger:** what starts the first cycle, measured in the logs (by user, by IP, by minute)
     or by a bench that isolates one factor at a time. The mechanism that amplifies is not the cause.
     Trigger not proven: the report opens on what is proven, what is not, the measurement that
     remains and what the missing hypothesis would cost. Watch who you blame: a realtime socket
     opening is anonymous in the edge logs (only the IP), and a development behaviour (a framework
     that mounts twice) is not production's.
  2. **The scaling figure:** the formula written (requests per cycle x cycles per minute x tabs x
     users), the inputs measured, the saturation threshold seen in the incident, the result for 1, 2,
     then N tabs and users.
  3. **The entry's requirements:** read again the entry's body, the handoff it cites and the owner's
     remarks; a table requirement x state (handled, deferred with its reason, open) opens the report.
     An architecture track the owner set is costed next to the guards, with a recommendation.
- **Code:** a test that fails before the fix, end-to-end or unit.
- **Data:** reproduce by SQL or on the screen; keep the row's state before and after, soft-delete
  flags checked.
- **Security:** the wrong access reproduced, or proven impossible.
- **AI agent drift:** the wrong output captured with its real inputs. First read everything the agent
  receives (rule 18). For an agent shared by several units, compare with a neighbouring unit's output
  and class each gap: by nature, or an omission.
- **Tuning:** the expected output against the current one.
- **Help center gap:** no RED.

**Where:** the test space and test copies of section 8; never a customer's space, a reference or an
imported item (rules 32 and 33). The dev server: rule 8 (probe it; ask before starting one). Captures
in the evidence folder (rule 25). `Not reproduced` only after a real attempt, saying what was tried;
in a session, on to the next entry.

**Checkpoint 1 is the owner's go on the bug presented** (`SKILL.md`, Step 3). The reproduction is not
validated on top: once the go is there and RED is done, GREEN and REFACTOR follow, except for the
stops below and the agreements that go does not replace. When the entry carries requirements, the
presentation opens on their table; no go is asked while one is missing from it.

## GREEN: fix the cause

- **An up-to-date base first.** The fix lands on `origin/<main>`: never coded on a stale branch or a
  dirty folder (use a worktree; never a destructive checkout; rules 3 and 28).
- **At the root** (rule 18). Red flags: a try/catch that swallows, a default value that masks, a
  condition that goes around, a time window, a regex that cleans an agent's output. Then read RED
  again and find what makes the bug appear upstream.
- **Check the documented architecture before "fixing" a pattern.** When a bug touches a structuring
  decision, search memory and the handoffs for the intent. If it is documented and against your
  instinct, the bug is in the implementation, not the architecture.
- **A bug that shows a design problem is fixed at the design level,** never with a quick patch: is
  this the right layer?
- **Never widen a fix beyond its bug** without a benefit proven for a user ("while we are at it",
  "for consistency"). A useful widening is an entry of its own.
- **A migration that changes what exists** (rights, a policy of a table in use, a function the
  policies call, a column the live code reads) is never applied to production on the way: it is
  written as a file, with its rollback migration, and goes to the push go on its own line
  (`pos-post-impl-checklist`, Gate 5b).
- **A bug met on the way:** an entry (`pos-fix-backlog`, "File an entry", `Source` = `Dev session`),
  never an opportunistic fix.
- **A constraint the owner sets does not allow the alternative:** respect it; do not start another
  path.

**A data fix for one user.** A blocked user is put back in working order by the product fixed, never
by a hand-made change. When their data must change, make the same writes as the product's own path
(joining a space = what the product's join does), then check in the code what they will see next
(where they land at sign-in, how they switch) and deliver the message to send them. A customer's
space needs the owner's go before any write (rule 32).

**Data a product bug wrote** without anyone asking is removed without asking, as rule 32's exception
says: check its current state, check that nothing the user did depends on it, go through the
product's own write, report it.

**Which agents.** One or two, never a whole team. Take the role the session offers (the build plugin
provides them); with none, the main session does the work and says so. An area rule of section 3 can
require a role.

| Kind | Symptom | Who |
|---|---|---|
| UI | a button with no effect, a broken view, a dialog that does not open | `frontend-dev`, with `qa-engineer` |
| API | a route that fails or answers wrong | `backend-dev`, with `qa-engineer` |
| Data, row-level security, migration | missing rows, a policy that blocks | `db-engineer`, with `qa-engineer`; `pos-check-rls` as soon as data is missing or a policy is suspect |
| Security on one route | a permission that seems to leak | `audit-security` on that one file first, then `backend-dev` and `qa-engineer` |
| AI agent drift | wrong output, invented content, a broken format | `audit-ai` on that one agent first, then `ai-engineer` and `qa-engineer` |
| AI agent tuning | the change is already known | `ai-engineer` and `qa-engineer`, no audit first |

- **The brief** (rule 38): what the user sees, what a caller gets today, the benefit expected, the
  minimal fix that carries it, the worktree, the files that are the agent's own, the consumers of any
  shared function (rule 11), the test space, and "LIVE <resource> FORBIDDEN" for each live resource
  in reach. Never a list to sweep ("every function", "every route"): a sweep, if it is justified, is
  its own entry.
- **Read the agent's alerts to the end** and weigh each one against the product's known failure modes
  before keeping its work. An agent that did more than the bug: back to the minimal fix, and its
  brief or prompt is corrected in the session.
- **Verify each delivery** (rule 37): every file opened and checked against the brief, the rendered
  result looked at.
- **A screen is never delivered without the interface gate** (`pos-post-impl-checklist`, Gate 1b):
  "the design system was read" is not proof, the table against the neighbouring screens is. Each
  capture is looked at before it is shown.

**On one of the product's AI agents:**

- Never without the change protocol (AI13 of `rules/ai-rules.md` in `pos-build`, its anti-patterns AI14) and the AI engineer
  role, unless the owner asks for a shortcut in so many words; never without a dedicated QA: AI
  regressions are silent.
- **Know which agent it is.** A fix meant for one assistant is never applied to another: memory says
  which is which. Read its prompts (system prompt, user template, callers, consumers) before changing
  them.
- Never invent a schema, a ground truth or a format without reading the agent and its consumers.
- **Wrong format or content is a prompt fix,** never a regex or a string clean-up downstream.
- **Never cut a source extraction:** a whole section, from its heading to the next, whatever the
  token budget.
- Guards against invention, compliance, temperature: AI3, AI4 and AI12. An agent that reasons about
  the product is grounded on the real code and the architecture memory.
- **The trade's definitions are not interchangeable.** When an output confuses two terms, the
  glossary of the domain pivot (`pivots.domain`) rules, including the relabelling a unit applies;
  never memory alone. What that pivot calls the backbone of a unit is never degraded quietly: tell
  the owner first, never "to review later".

**Stop and say so** when:

1. the reproduction contradicts the entry;
2. the cause is bigger than the estimated effort (it jumps a size);
3. the fix touches a function shared with other areas: a functional impact analysis comes first
   (rule 11);
4. the fix needs a product decision.

## REFACTOR: the test that stays

- **Code:** the test of the bug's scenario stays; it failed before and passes after. **Data:** an SQL
  test or a seed snapshot. It joins the regression suite, which the Assurance function owns when
  there is one.
- **AI agent drift or tuning:** an evaluation is added (a model judges each item of a list, never a
  string match), and no regression is checked on the other surfaces and units that share the agent
  (rule 11).
- **Help center gap:** the screenshot captured and looked at, the AI's copy re-ingested.
- Type-check, lint and the area's tests pass.
- **Commit:** named files (rule 28), one commit per bug, `fix(<area>): <what is fixed>`, followed by
  `(<prefix>-n)` when there is an entry. Two bugs with one cause: one fix, one commit citing both
  IDs.
