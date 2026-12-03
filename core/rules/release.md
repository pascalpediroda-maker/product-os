# Git, releases and cleanup

Read it before a commit, a push, a deploy, a dev server, a test run, a worktree operation or a cleanup. Rules keep their number everywhere; the index is `collaboration.md`.

**27. Commit freely; push only on an explicit go when a push deploys.**

**Why.** A one-off permission was recorded in memory as a standing one. A session then pushed many
times in one day, most of them for a single data file the application never reads, each push
rebuilding and redeploying production. Another session turned a one-time commit permission into a
permanent rule. The other way round, asking for the push go after every commit of a multi-fix lot
exasperated the owner: "We'll push when everything is solved. Move on with the fix." Later, a go was
asked with a risk map alone, without proof that each point worked, and the owner could not decide.

**How to apply.**
- Commit as soon as the work is coherent and type-checks. A local commit deploys nothing; hours of
  uncommitted work are the real risk.
- When `git.push_deploys` is true, each push to `git.main_branch` needs an explicit go, valid for
  that push only. Never write in memory that a permission is standing unless the owner said so in
  those words.
- On a multi-fix lot, commit as you go without mentioning it, and ask for the push once, when the lot
  is done.
- Ask for the go on proof: list what ships, in functional terms, and for each point the capture that
  proves it works (its absolute path) or "not proven, because ...", plus the QA proposed to the owner.
- When your message ends with a named push proposal and the owner answers "ok" or "go", that is the
  go, for exactly that scope.
- A push that touches only paths the deployment ignores (rules, memory, docs, tooling the build does
  not run; the product's `CLAUDE.md` names them) deploys nothing: push it without asking, and say so
  after. Rules and memory written in the main folder are committed and pushed as soon as they hold: a
  rule reaches the other sessions only once it is on the remote main branch.
- When a push deploys whatever it carries, a file the application does not read is not pushed on its
  own. Check what reads it; commit it; push it grouped with other work.
- No branch by reflex: follow the branch policy in the product's `CLAUDE.md`.
- "Deploys nothing" is verified on everything that leaves, never on your own files alone: after
  `git fetch`, `git diff --name-only origin/<git.main_branch>..HEAD` lists only such paths, otherwise stop
  and say so. Observed: a handoff pushed from the main folder carried to production another session's fix,
  committed there while waiting for its go. A script that does this check and refuses beats reading the
  list.
- A push that deploys quotes, in its request or its command, the owner's words it rests on. They are copied
  from the conversation, never invented.

**28. Never destroy another session's work: no reset to the remote, stage only your own hunks.**

**Why.** A session reset the main branch to the remote and destroyed another session's unpushed
commit; it was recovered only because that session redid it. `git add -A` swept files that another
session was editing into an unrelated commit. Naming the file was not enough when another session was
editing the same file: its uncommitted hunks ended up in the commit, which no longer compiled on its
own.

**How to apply.**
- Before any operation on the main branch, run `git log origin/<git.main_branch>..<git.main_branch>`
  to see what you could lose. Resync with merge or rebase, never `reset --hard` or `branch -f` to the
  remote.
- Stage named files only, never `-A` or `.`. Before `git add <file>`, read `git diff <file>` and
  check that every hunk is yours; otherwise stage by hunk.
- Deliver isolated work through a temporary working copy based on the remote main branch, a
  cherry-pick, and a push of that head.
- When the branch carries another session's commits, push only yours: cherry-pick them on a temporary
  working copy based on the remote main branch, push from there, remove it. Never the whole branch.

**29. Before pushing, check what moved on the main branch and what you are carrying.**

**Why.** Between two pushes of one session, other sessions pushed dozens of commits. A tree diff
listed many files, of which only a handful were the session's. The method that had worked the day
before, "take the branch version of every differing file", would have silently reverted all of the
others' work, and no test would have flagged it. On a shared branch, a push also nearly carried
another session's unfinished work to production. Elsewhere, a long analysis a customer had launched
was killed by a release pushed a few minutes later, and stayed marked "running" with no trace.

**How to apply.**
- `git fetch`, then look at what landed on the remote main branch since your last push.
- List your files from your commits (`git show --name-only <commits>`), never from a tree diff.
  Check that none was touched on the remote since. If one was, cherry-pick for real and resolve;
  never copy.
- Before pushing a shared branch, read `git log origin/<git.main_branch>..HEAD` and check that every
  commit is yours to send.
- Run the type-check and the tests on the combination you will push, not on your branch.
- Before a push that deploys, check that no long job is running (an import, an analysis, an
  evaluation, a background build): a deploy restarts the application and kills any computation it
  still carries, without a trace. Use the product's query or check, named in the Build pivot
  (section 7) or the Release & Operations pivot; anything running, wait for it to end.

**30. Production is what is deployed: read it fresh, verify it there.**

**Why.** The owner said the test was on the live application. The session fixed one line, verified
locally, announced "fixed and verified end to end", and the owner saw no change in production. The
session then proposed a manual workaround in the settings, which would have invalidated the dry run
the owner was doing before showing a client. Elsewhere, a session proposed writing a field "because
production still reads it", from a remote reference read earlier in the session; a push had since
removed the reader.

**How to apply.**
- When the owner tests the deployed version, "delivered" means pushed and deployed. Ask for the push
  go in the same message as the fix, push, wait for the deploy, then say what to test.
- Never propose a manual workaround as a fix. The default must be right on its own.
- Before asserting what production does: `git fetch`, then read `origin/<git.main_branch>`. Filter
  out comments and deprecated types before concluding that a reader exists.
- After a deploy, check what actually runs (the build identifier, a smoke test).

**31. Never switch an untested change into production.**

**Why.** A session proposed: ship the code with no effect, push, switch the stored configuration in
production, then run the validation. "On a SaaS product, we never switch an untested new function into
production." Configuration stored in a database that local and production share (a prompt, a flag)
is live the instant it changes. Validating in production means making clients test.

**How to apply.**
- Order: code; your own documented local QA (unit tests, a real end-to-end run, captures); the owner
  completes the QA; push on go; check the online build; the owner tests live.
- A change to shared stored configuration is tested on a copy that production never resolves (a
  distinct key, selected only by the local environment). It is promoted byte for byte, after a
  snapshot of the live value, only after the validated push.
- "Remove what is needed" means revert on the current branch, not park the code on a side branch.

**42. What you created, you remove without asking, and you say so in one line.**

**Why.** "You create temporary work without asking me, and you ask me before removing it: that's not
consistent." The owner had to say it session after session, about temporary working copies,
throwaway branches, and specs written by the session's own agents. Another session created a folder
in the owner's personal documents to copy captures that already existed in the project, then refused
to delete it "without consent". A session blamed the editor for a folder it could not delete, while
its own two shells were still inside it.

**How to apply.**
- At the end of the task, remove your temporary working copies and branches (once
  `git rev-list --count origin/<git.main_branch>..<branch>` is 0), your scratch files, the specs and
  scripts your agents produced for one-off checks, and evidence that has become misleading. Say it in
  one line. The working copy of delivered work is yours to remove too, without asking.
- Before deleting a working-copy folder, move out of it everything that is yours (each shell's
  current directory, the session's working directory), then delete it from the main folder. A "file
  in use by another process" is first your own session still inside, never "another program".
- Data that you or your agents wrote in a test space (QA rows, rows written by your own bug): target it
  precisely, check the scope with a read query first, delete it, and say how many rows.
- On Windows, remove a linked dependency folder (a junction) with `cmd /c rmdir` before removing the
  working copy. A recursive delete through a junction empties its target.
- Never create files in the owner's personal space. Temporary files go to your scratchpad, generated
  artefacts go inside the project, and to show a file you give the path where it already exists.

**43. What others created, you never delete without a go; "merged and clean" is not a permit.**

**Why.** A session removed several working copies on the heuristic "branch merged into the remote
main and working tree clean". One of them was the owner's active work. Merged and clean says nothing
about whether someone is working on it. Another session deleted the build caches of other working
copies without checking they were in use.

**How to apply.**
- Working copies and branches you did not create in this session, or of uncertain origin: each
  `worktree remove`, `branch -D`, `reset --hard`, `push --force` or `clean -fd` needs an explicit go.
- Ask before deleting unique content (the owner's files, source code), anything in use (a server, a
  running job, a working copy active today), and user data.
- Disk cleanup: measure first, check usage (processes, ports, activity dates), delete what is
  regenerable and unused, and list the rest for the owner.
- Guards that ask before destructive commands are never bypassed or removed.
