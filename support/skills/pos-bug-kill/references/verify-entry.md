# Check an entry against what is deployed

Annex of `pos-bug-kill`, Step 2. Read it in full before checking an entry or a bug described, and
before sorting the `To triage` entries.

The next entry by priority, or the bug received, is checked alone. It is a desk check: the code at
`origin/<main>`, the git history since `Reported on`, the database state (SELECT, within the limits
the product sets for production queries). **No dev server:** the real reproduction is the RED of
`fix-procedure.md`. For one bug whose cause the code does not prove, RED comes before the
presentation (`SKILL.md`, Step 3).

**A bug described, with no entry:** same method, same verdicts. The verdict and its proof are told to
the owner instead of written, except when the session does not fix it ("One bug is never lost",
`SKILL.md`). The captures of the owner's message are opened and looked at like those of an entry.

- **Date the break and name what the failing case has in particular, before any cause:** the two
  rules open `fix-procedure.md`.
- **Read the entry in full:** fetch its page (body, the owner's notes), not only its properties in
  SQL, and **open and look at every attached capture**. An entry once carried the fix the owner
  wanted in its body; read through SQL alone, it was missed. Another was only a capture: three
  sessions called it "too vague" without opening it, while it listed precise leftovers.
- **A display gap ("the counter says X, the list shows more") is checked on the screen the user
  cites.** Find in their capture the two numbers they compare, render that screen in the test space,
  and read the two numbers yourself before any verdict. An agent's "no gap" is never passed on
  without that reading, and no question goes to the owner while their capture has not been read.
  Observed: a session passed on "no gap", picked another list and started a fix on it; the two
  numbers were visible in the capture.
- **The fetched page gives the full ID,** `<prefix>-n`. When its prefix differs from section 3, cite
  the base's (the one earlier commits carry) and report the difference (`pos-fix-backlog`, "Create or
  check the base").
- **A UI fix that changes the visible structure** (a top bar, shared headers, what hides, where a
  field lives) is not an ordinary fix: scope validated by the owner, then an analysis (every control
  and its real function, the hierarchy), mockups and a go, all before any agent or code. Every mockup
  follows `pos-mockup` (in `pos-build`; without it, say so).

## The verdicts

| Verdict | Proof required | Written to the backlog |
|---|---|---|
| **Still present** | the mechanism of the bug is visible in the deployed code (`path:line` at `origin/<main>`) | `To fix`, `Severity`, `Effort`; the proof added to `Reproduction` |
| **To reproduce** | neither the bug nor its absence shows in the code (UI, performance, AI agent) | `To fix`, `Severity`, `Effort`; the hypothesis and the files added to `Reproduction`; the RED decides |
| **Already fixed** | a commit in `origin/<main>` **and** deployed code that can no longer produce the symptom | `Released`, `Commit`, `Version` = "live since <date of the commit>", `Closed on`; in `Reproduction`, "Closed at the bug kill of <date>: fixed by <commit>." |
| **Superseded by ongoing work** | the code is being rebuilt by work that is alive: a branch or worktree that moves, or the owner confirms. A memory note "framing in progress" is not enough: one cited this way had stopped. A pure UI defect is never sent to a product framing: it stays in the bug kill | `To fix`, not taken; `Reproduction` names the work that takes it over |
| **A decision awaited** | **first look for the answer yourself:** the unit's official documents, the code, the database, the attached capture, memory (what the product does, what the owner decided). What can be decided (technical, conformity with the official documents, "Don't do") is decided and said. A question is asked only for what the owner alone knows (the field, the customer, the product scope), one at a time, in their words: the name of the screen or the check and what the user sees, never an ID alone. Observed: three questions sent in one session had their answer in the code, the official form and the capture | `To clarify` only for a real question of that kind, written in the page body with what was checked and a recommendation. The owner answers there |
| **Not a bug** | the deployed behaviour is the designed one, or nobody gets more than they already see | `Dropped`, with the reason, and `Closed on`. If it is an open product decision, tell the owner; an entry in `databases.feedback` is proposed, and written on the owner's OK |
| **Don't do** | the defect is real, but fixing it brings nothing to a user and closes no real access (what a caller gets today: nothing, or almost), or the fix costs more in risk than it brings | `Dropped`, with the nil benefit and the risk avoided in `Reproduction`, and `Closed on`; never "while we are at it" |
| **A missing function** | a field, a link, a button or a screen that never existed (the test in `pos-support`). A defect of a function that was shipped is a bug | `Requalified dev`, with its analysis and the prompt for its build session, and `Closed on` |
| **Security, cross-tenant leak, data loss** | the risk is plausible | **Stop.** Check yourself at once who can really get through (does the row-level policy block it? which role does the path run as?) and tell the owner. When the risk is real: handled alone and at once, with a targeted security audit, on the owner's go. A missing application check behind a policy that blocks is a defect, not a leak: say which. **A fix for an exposure never closes an acquisition channel** (a public page, a first free use): it targets the abusive gesture alone. Observed: "require sign-in" was proposed where the rule was only that a cached result is not run again |

`Not reproduced` is never set at this step: it needs a real attempt (`fix-procedure.md`, RED).

- **A residual found while checking** (a neighbouring defect, a side effect) becomes its own entry
  (`pos-fix-backlog`, "File an entry", `Source` = `Dev session`), never a line lost in another.
- **Every claim about data checks the soft-delete flags** (a deleted flag, a deletion date, an
  archived status): a counted row is not an active row.
- **Memory that the deployed code contradicts** is fixed in the same task (principle 4), or listed in
  the handoff if the session stops first.
- **Adding to `Reproduction`:** `pos-fix-backlog`, "Move and close an entry".
- **Delegate:** one heavy entry may go to one read-only agent, with the brief below; never a sweep of
  dozens. **Read every cited proof again yourself** (the commit is in `origin/<main>`, the lines say
  what the agent says) before writing to the backlog (principle 2).

## Sorting is not fixing

Fixing stays one entry at a time, from the check to the commit, with no exception. Sorting the
`To triage` entries happens only when the owner asks for it. It goes **by area**, because each area's
memory is read before its code:

- one read-only agent per area, in the background, 15 entries at most each, with the brief below; it
  writes one verdict per entry, with its proof, in a scratchpad file;
- **nothing enters the backlog on an agent's word:** read the proof of each verdict again and open
  the captures before writing the entry; a closing ("Already fixed", "Not a bug", "Don't do") comes
  only after that;
- **no list of questions:** an entry that waits for the owner goes to `To clarify` with the question
  in its body; the report gives the count per verdict, then asks these questions one at a time;
- **before asking one, check it against memory** (the index, its files, the subject's handoff): a
  subject the owner has settled is not asked again, unless the condition they set to reopen it is met
  and proven. Each fact in a question is read again at its source in the turn, never taken from an
  agent's report. Observed: a server upgrade proposed again on month-old curves, after the owner had
  said "only on a new crash".

## The brief for a checking agent

Copy it, then add the area, its memory files, the entry (its ID, its page URL, the date reported) and
the path of the detail file (in the session's scratchpad). Paste the grid of `pos-fix-backlog`
(`references/grid.md`) where it says so: the agent cannot read this plugin.

> Read-only checker for a bug kill on `<product.name>`, repository `<absolute path of the primary
> checkout>`. Edit nothing in the repository nor in the backlog. No server, no package install, no
> test run, no browser, no process to stop. The only write allowed: the detail file named below. Git
> read only (`log`, `show`, `grep`, `diff`); never checkout, reset, stash, fetch, pull, worktree or
> commit. **The truth is `origin/<main>`:** read with `git show "origin/<main>:<path>"`, search with
> `git grep -n "<pattern>" origin/<main> -- <source dir>` (quote paths that hold brackets or spaces).
> Database: SELECT only, each query within the bounds the product's `CLAUDE.md` sets for production (a
> statement timeout, no heavy pattern match, no unbounded join); never a customer's content or name in
> what you write; a counted row checks its soft-delete flags. Read the area's memory first:
> `git show "origin/<main>:<memory.dir>/<file>"`, then the entry in full (fetch its page: its body and
> the sections of earlier checks included; an attached capture is opened and looked at).
>
> Return one verdict among STILL_PRESENT, NEEDS_RUNTIME, FIXED, SUPERSEDED, NOT_A_BUG,
> SECURITY_OR_DATA_LOSS. A question is allowed only when its answer is in neither the code, the
> official documents, the database nor the capture. STILL_PRESENT, FIXED, NOT_A_BUG and SUPERSEDED
> without proof (`path:line` at `origin/<main>`, or a commit hash) are rejected. SUPERSEDED names the
> live branch or worktree. Propose Severity and Effort with this grid: <the grid>. For an entry about
> security or exposure, write what a caller gets TODAY (proof: the query and its answer, or the code
> that answers); "nothing more than what they already see" is NOT_A_BUG. Name what sets the failing
> case apart from the cases that work, and give the minimal fix that carries the benefit, never a
> sweep, never one that closes a useful public channel (a public page, a first free use). One line of
> risks: what changes behaviour, error paths included (an expired session, a request with no session,
> several tabs, load). For a gap between two displayed numbers, rebuild the DISPLAYED VALUE of each
> number the user cites, on the screen they cite (the component that computes it and the data it
> receives), and give both; "the sources agree" does not prove there is no gap. Report the
> neighbouring defects found on the way, and every memory statement the code at `origin/<main>`
> contradicts.
>
> **The detail goes into the named file** (at most 12 lines: verdict, proof, severity and effort,
> cause, files to touch, minimal fix, risks). **Your final report is three sentences at most, in plain
> words:** done or not, the figure that decides, what stays open. No file name, no code identifier, no
> commit hash, no section, no table.

The codes map to the verdicts in this order: Still present, To reproduce, Already fixed, Superseded,
Not a bug, Security. A question that survives goes to "A decision awaited".
