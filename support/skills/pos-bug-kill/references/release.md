# Ship, then close the loop

Annex of `pos-bug-kill`, Steps 6 and 7. Read it in full before presenting a fix in a service that
ships separately, and before asking for any push. One bug follows it like a session.

## Step 6: ship (on an explicit go)

- **A push on the owner's explicit go, never before** (rule 27), asked on proof. With
  `git.push_deploys` true, the push is a production release.
- **The request carries two cards** (`pos-post-impl-checklist`, Gate 5b; without that skill, the same
  content), one line per fix. The proof card: what works now, with the capture that proves it or "not
  proven, because ...". The risk card: the proven benefit, the plausible worst case, how it is
  detected, the rollback ready. Migrations on their own lines, with the file of their rollback
  migration. A fix with no proven benefit is not in the request: it is taken off the branch first.
- **Before the push** (rule 29): fetch, list the commits to ship, check that `origin/<main>` has not
  moved on the same files, run the type-check and the tests on the combination that will be pushed,
  check that no long job is running. With `deploy.provider` set to `easypanel`: no build running, no
  push by another session less than three minutes old, the machine calm (`pos-tool-conventions`,
  Easypanel reference, section 3).
- **Ship only the bug kill's commits:** from its worktree (rebased on `origin/<main>`, then
  `git -C <worktree> push origin HEAD:<main>`), or cherry-picked onto a temporary worktree based on
  `origin/<main>`. Never the local `<main>` when it carries other sessions' work. Remove the
  temporary worktree afterwards (rule 42).
- **Each service ships its own way** (section 7 or the Build pivot): a background worker, a function
  deployed from a console, an archive the owner uploads. Its path is planned when the entry is
  chosen; found at release, it strands the fix. Never ask the owner to start by hand a deploy that
  the push already starts.
- **Version:** as section 7 or the Build pivot defines it. A fix release never moves the part of the
  version kept for functional releases.
- **Check what is live** (rule 30, principle 7): the commits are in `origin/<main>` fetched now, and
  the version read where the pivot says has changed. A source the pivot marks as not to trust does
  not count. With `deploy.provider` set to `easypanel`, follow the build of `deploy.app_service` to
  `done` and check the deployed commit (Easypanel reference, section 4); a killed or orange build of
  this push is relaunched once, as that section says.
- **Watch for 15 minutes after** (build green, or migration applied): the database's and the
  application's logs (requests per 5 minutes, 5xx, 429, permission errors, response time), where
  section 7 of the Build or the Support pivot says, against the hour before. A drift is told to the
  owner at once, with the rollback ready, before anything else. No log readable: say so. **No entry
  goes to `Released` before the end of this watch.**
- **The "Fixes" release note** (session) is the list of entries moved to `Released` with this
  `Version`: a filter on the backlog. No separate document until the product has an in-app changelog.

## Step 7: close the loop

- **Backlog:** each entry shipped goes to `Released`, with its `Version` and `Closed on` (the date it
  was checked live). `Dropped` and `Requalified dev` get `Closed on` too.
- **Messages:** one draft per person in `Customer to notify`, per customer who wrote a fixed in-app
  report, and, for one bug with no entry, per person the signal named. Rule 40 and section 5: their
  language, the direct link to the place that was fixed, three factual lines, no apology that nothing
  establishes. Drafts go to the mailbox when a Gmail tool is callable (`pos-tool-conventions`, Gmail
  reference), otherwise into the report. **The owner sends them;** this skill sends nothing.
- **In-app reports:** the team's own are marked handled (`intake.md`); a customer's are listed for
  the owner, who marks them as section 2 says, or nothing is written back.
- **Clean up** what the session created (rule 42): the temporary worktree and its branch once every
  commit is on origin, scratch files, captures that have become misleading.
- **The final report,** status first. Session: "Done. N bugs fixed and live in <version>; M closed
  without code; K remain in the backlog." One bug: "Done. <what works now>." Then the messages to
  send.
