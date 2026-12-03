# Severity, effort, priority

Annex of `pos-fix-backlog`. Read it in full before setting `Severity`, `Effort` or `Priority`.
Section 6 of the Support pivot may replace the priority rule.

**Severity** (`Severity`)

- *Blocker*: the user cannot finish a core task of the product and has no workaround; or data is lost.
- *Major*: a core function is wrong or broken, with a workaround; or an AI agent of the product
  produces false content.
- *Minor*: a secondary function hinders without blocking.
- *Cosmetic*: visual only.

**Effort** (`Effort`)

- *XS*: one file, under an hour.
- *S*: one area, half a day at most.
- *M*: several files or a migration, a day at most.
- *L*: more than a day, or a design decision. **An L leaves the bug kill:** it goes to
  `Requalified dev`, with in its page body the analysis (what the user sees, the verified cause at
  `path:line`, why it is a project) and the prompt ready to paste to start its build session (what to
  read, the steps, the decision to put to the owner before any code). An entry that touches the same
  agents, the same bench or the same files is attached to it (same status, a pointer to its prompt),
  so two sessions never work on the same files. An L whose project already runs only points to it.

**Priority** (`Priority`), set only by a bug kill, when it presents the entry to the owner

- *P0*: Blocker, or Major reported by a customer.
- *P1*: Major, or Minor reported by a customer.
- *P2*: Minor.
- *P3*: Cosmetic.

**Reported by a customer:** `Customer to notify` is filled, or `Source` is `User feedback`, `Support`,
`Interview / demo` or `In-app feedback` **and the reporter is not in the team** (section 4). The
owner's and the team's own reports count by their severity, never by this bonus. At equal priority:
more users affected first, then the smallest effort.
