---
name: pos-support
description: >
  The door to support. Takes a signal (a customer report, a bug, a stuck user, a help center gap, an
  AI agent of the product that drifts or needs tuning, a question on how someone uses the product),
  reads the memory it needs, says in one sentence what it is, and starts the skill that handles it in
  the same turn: `pos-bug-kill`, `pos-build`, `pos-kb-article`, `pos-user-activity-report`, or
  `pos-fix-backlog` when it is only to be noted. Fixes nothing itself; never starts a full audit. Use
  when someone says "I have a customer report", "this bug...", "a user is stuck", "agent X drifts",
  "tune agent Z", "the help article on Y is missing", "note this bug", "/pos-support".
---

# Support: name the signal, send it to the skill that handles it

Support keeps the product right in production. A signal arrives; this skill reads the memory, says
what the signal is, and starts the skill that handles it. It fixes nothing here.

"Rule n" is a collaboration rule of `pos-core`, "principle n" one of its working principles. Sections
of the Support pivot, `<pivots.dir>/product_support_context.md`, are cited by number: 1 Channels, 2
In-app reports, 3 Areas, 4 The team, 5 Customers to notify, 6 Priority rule, 7 Fix releases, 8 Test
space, 9 Help center, 10 Activity. `<prefix>-n` is the ID of a fix backlog entry, with this product's
prefix (section 3).

## Three rules of support

They follow the signal into the skill that handles it.

1. **Support fixes the product; it does not tinker with an account.** A blocked user shows that a path
   is missing. They are unblocked through the product once fixed, or through a path it already has (an
   invitation link), never by a hand-written insert or update on their account. Manual SQL is not a
   support proposal. **Exception: an operation the owner hands over** (preparing a space for a
   prospect, attaching someone) is done directly, in the database when the screen does not allow it,
   without sending the owner back to the interface. A customer's space still needs the owner's go
   before any write (rule 32).
2. **Support puts the user back in working order, not only the data.** A data fix for one user comes
   with what they will see at their next sign-in (where they land, how they switch) and the message to
   send them, and to their colleague when it is a team story. A row added that leaves the user lost is
   not a fix.
3. **A bug not fixed now never stays in the conversation.** It goes to the fix backlog with enough to
   pick it up without finding it out again (rule 20).

## Step 0: memory first

This is the first action of every support session: no search and no read of the code, and no sorting,
before the "always" files are read. The code only confirms what memory says: memory already holds the
architecture, the entry points and the routine operations, and starting from the code means working
them out again, often wrongly. If your first move was the code, stop, read the memory, and say so.

| When | Read in full |
|---|---|
| Always | the product config; the memory index and every file in `memory.always`; the Support pivot; the list of what the product does, when the index names one (it separates a bug from a missing function); the core rules file `release.md` |
| The signal is `<prefix>-n` | the entry: its page body, its captures, who to tell |
| Before creating or changing a backlog entry | the `pos-fix-backlog` skill |
| The signal touches the quality of an AI output or an evaluation (a score too low or too high, a false remark, a gap not seen, comments that repeat, a comparison with another tool) | the bench reference the area's memory names, **before any hypothesis**: how it is measured, on which cases, what was already refuted. Two sessions in a row reopened such a subject without knowing the bench existed |
| An AI agent drifts or needs tuning | the AI rules (`rules/ai-rules.md` of `pos-build`: the change protocol is AI13), section 9 of the Build pivot, and that agent's memory. The change is the AI engineer's, unless the owner asks for a shortcut in so many words |
| A real user's journey helps to understand a bug or a block | `usage.md` of the core rules, section 10, the analytics memory the index names, then `references/user-journey.md`. The database alone does not see navigation. A question about someone's usage goes to `pos-user-activity-report` instead |
| Before the first call to a connector | its reference in `pos-tool-conventions` |

Bring the main folder's `git.main_branch` up to date if this session has not done it (rule 3). If that
cannot be done, say so and sort anyway. Give the owner the list of files read with the sorting.

## Step 1: sort

Say in one sentence what the signal is and where it goes, then go there **without waiting for an
agreement**: the sorting is technical, so it is yours (rule 13). For a bug, the owner's go comes later,
on the bug presented (`pos-bug-kill`, Step 3). **One exception:** a function asked for by someone other
than the owner is presented in one sentence and waits for their go before the build, because the order
of the work is theirs.

| Case | Symptom | Where it goes |
|---|---|---|
| A bug in the code | a button with no effect, a broken view, a dialog that does not open, a route that fails | `pos-bug-kill`, one bug |
| A bug in the data, the access policies or a migration | missing rows, a policy that blocks, a failed migration | `pos-bug-kill`, one bug |
| A suspected security bug | a permission that seems to leak, data seen across tenants | `pos-bug-kill`, one bug, at once |
| An AI agent that drifts | wrong output, invented content, a broken format, a gap with the ground truth | `pos-bug-kill`, one bug |
| Tuning an existing agent | the owner already knows what to change (a setting, a wording, a tool) | `pos-bug-kill`, one bug |
| A help center gap | an article missing or out of date, a broken screenshot | `pos-kb-article`, no dev team |
| A missing function | "a field, a link, a button is missing": the test below | `pos-build` |
| The latest sign-ups, or how a person or a customer uses the product | "who signed up", "how does X use it", "did X try Y?" | `pos-user-activity-report`, before any query. Observed: a named customer's usage was analysed without it, and the owner had to point to it |
| To be noted only | "note this bug", "put it in the backlog", no time now | `pos-fix-backlog`, "File an entry": give its ID, title and link, and stop there for that bug |
| An operation the owner hands over | preparing a space, attaching someone | done here (first rule above), after `client-data.md` of the core rules and "A data fix for one user" in `${CLAUDE_PLUGIN_ROOT}/skills/pos-bug-kill/references/fix-procedure.md` |
| Emptying the backlog | several entries, "let's kill bugs" | `pos-bug-kill`, a session |

- **Start the skill with the Skill tool, the signal as its argument:** the owner's words, the capture,
  `<prefix>-n` if it has one, who to tell afterwards. File no entry for a bug sent to be fixed:
  `pos-bug-kill` creates it if the session does not fix it.
- **Nothing holds back a bug.** The name of the person, a capture, the exact page: `pos-bug-kill` looks
  for them (database, mail, analytics) and asks the owner only for what it has not found. Start it in
  the turn that names the signal.
- **Several signals in one message:** name them all with their sorting, then one at a time, the owner's
  first one first. Take over again after each report. Those the session does not reach go to the fix
  backlog.
- **A missing function is not support.** Test: did it ever work? A field, a link, a button, a relation
  between elements or a screen that never existed is an evolution: it gets a mockup, the owner's go,
  then code. Observed: missing links between three kinds of elements, handled as a fix, shipped with no
  mockup, no creation button and no explanation. Without `modules.build`, file it with
  `pos-fix-backlog` as `Requalified dev`, with its analysis and the prompt for its build session.
- **A full audit, or a whole build team, is never for a targeted fix.** Audit findings not handled go to
  the fix backlog.

## What you may state

- **Never an absence from a count of zero.** A row deleted for good leaves no trace; a client event can
  be missing (ad blockers). What a user did or did not do is written as a fact only with its source
  (analytics, server event log, table) and at least two sources crossed.
- **Keep the customer's report** so the owner can answer after the fix (`Customer to notify` when the
  bug is in the backlog).
- **A constraint the owner sets does not allow the alternative.** Respect it; do not start on another
  path by yourself.

## When something is missing

Say it in one line, continue with what exists, invent nothing (principle 10).

| Missing | What this skill does |
|---|---|
| `databases.fix_backlog` empty | a bug to note goes into a handoff (`pos-fix-backlog`, "When the base is not configured"); creating the base is offered |
| the Support pivot, or a section | names it, and sorts with what is there |
| `modules.build` false | a missing function is filed as `Requalified dev`; a bug still goes to `pos-bug-kill` |
| `analytics.project_id` or section 10 empty | the journey is rebuilt from the sources that exist, and the missing one is named |

## Conventions

The owner is addressed in `product.team_language`. The UI is in `product.ui_language`. Code and the
structure of the shared bases are in English.
