# Building and checking

Read it before building or fixing, before touching an AI agent, before a benchmark. Rules keep their number everywhere; the index is `collaboration.md`.

**1. Ground yourself in what exists first: memory, then the product, then the code.**

**Why.** A session designed from scratch a configuration mechanism (a registry plus per-unit
bindings) that already existed and was documented, and re-created the hard-coded map the code had
deliberately removed. The owner had to point to the memory files. In another case, research that the
product itself performs for its users was run with generic web agents, without the product and
without saying so, although the deliverable was also meant to show what the product can do.

**How to apply.**
- Identify the zone the request touches. Read `memory.always` and the files listed under
  `routing.zones.<zone>`, in full, before proposing anything.
- When the task is work the product does for its users, do it with the product first. External
  sources complement and confirm. State the plan in one sentence before launching.
- Then read the code to confirm what memory says. Never re-invent what memory documents.

**2. Run an invoked skill first and in full, and apply a defined method to the letter.**

**Why.** Invoked with a file as argument, a session opened the file first and skipped the skill's
mandatory steps: memory reads, target working copy, up-to-date base, sizing of the task. It happened
again with the rule written in more than one place and an advisory hook firing at session start. Loading a
skill looks like running it, and nothing forced the steps. A reading gate was then installed, and
sessions satisfied it by skimming its minimum. Elsewhere, a method required a live check of the
official sources before each page; the session relied on memory alone, and the skipped pass later
brought facts memory did not have. "Respecting my instructions beats saving tokens."

**How to apply.**
- The first action after invoking a skill is what the skill requires, not the argument. The argument
  is an input of the procedure, read at its place in the order.
- Read every memory file the skill names, in full. The gate's floor
  (`reading_gate.skills.<skill>.min_reads`) is a floor, not the rule.
- Asked for a skill and a handoff: run the skill first. When you write a handoff, its first line says
  which skill to run before reading it.
- Pick the skill that matches the request. Don't run a heavier one than the task needs, and don't
  conflate two.
- If you think a step is useless, do it anyway, or say so and ask. Never cut a step in silence.
  (Different from rule 13: there, the owner lifted the step; here, you find it superfluous.)

**3. Identify the target working copy before editing a single file.**

**Why.** A directory change did not persist between shell calls. A commit then ran in the primary
folder, on the wrong branch, and swept another session's uncommitted change into it under a
misleading message. Another session built a whole task in the wrong working copy, duplicating a
module that another task had just created in the right one. A third diagnosed a UI "regression" that
came from a dev server running out of another working copy. Elsewhere, rules written in the main
folder were never committed, and the main folder itself was hundreds of commits behind the remote:
no session working in another copy had those rules.

**How to apply.**
- List the working copies (`git worktree list`) and name the target before the first edit. If it is
  not obvious, ask.
- Use absolute paths in every file tool and `git -C <path>` for every git command. Never rely on the
  current directory.
- Before `git add`, check the branch name and that the status lists only your files.
- Search the target for the concept before creating it. Extend an existing module and keep its
  exports; never replace it.
- Before diagnosing a UI regression, check which working copy the running server serves.
- A working copy reads the rules, skills and memory of its own branch. Rebase it on
  `origin/<git.main_branch>` before coding, so it carries what was written since it was created; bring
  the main folder's `git.main_branch` up to date at the start of a session and after each push,
  without losing local work.

**4. Mirror the existing equivalent; "the same X" means reuse X.**

**Why.** A workspace-level version of a project-level feature was built as cards stacked under the
existing content, while the project version used sub-tabs and a shared dialog. The owner had to
remind the session, once more, that the design system was in memory. Asked to "add the same button"
on another screen, a session built a look-alike instead of reusing the control. The owner also had
to say that the design system never bends to fit a design, and that it says how a table is built,
not how many columns a table may have.

**How to apply.**
- Before any UI work, read the design system in `memory.dir` and open the equivalent feature. Mirror
  its structure and shared components; change only the scope.
- "The same X" means: extract X into a shared component and use it on both sides, identical by
  construction.
- A pattern already used across the product is the answer, not an option to present.
- The design system governs how things are built (appearance, behaviour), not what a screen
  contains. No new visual variant or state on a shared component, no class that overrides a
  component's state, no line added to the design system to legitimise what one screen does.
- Content belongs to the screen: another column in a table, another line in a card, built with the
  design system's tokens and components, is added without asking, and a brief never tells an agent to
  stop on it.
- First look for a layout the existing components cover. Only a new look or behaviour that nothing
  existing provides (checked) changes the design system: present it to the owner (what is missing, why
  nothing existing fits, the proposed pattern), update the design system after the go, never in the
  same commit as the screen that needed it.

**5. Data follows its consumer: read the consumer's interface before authoring data, and add no field that nothing consumes.**

**Why.** Configuration written by hand into free-form JSON enriched shapes that the code expected
flat: objects where a list of strings was expected, renamed keys. Types are erased at compile time
and nothing validated at runtime, so error screens and silently empty sections reached production
the same day. Elsewhere, a session delivered a data model with redundant and unconsumed
fields; every field the owner questioned turned out to be a mistake.

**How to apply.**
- Open the type or interface of the code that reads the data, and conform field by field. An
  existing example gives the outline, not the field names.
- Never enrich a shape because it is "more expressive". Nuance goes in a field made for it.
- Before presenting a data model, check each field: consumed by code today, or load-bearing for a
  planned mode? Otherwise it goes.
- After writing, check the real render, not only that the data parses.
- Never name a table, a column, a function, a type or a constant after one unit of the trade (one
  programme, one customer, one document type) when the product serves several: what differs from one
  unit to the next lives in data, never in a name or a hard-coded list.

**6. Never assert behaviour you have not observed; follow the whole chain.**

**Why.** A session asserted the order of a flow, deduced from the order of a list of tools; the real
screen did the opposite. It stated a domain weighting as general when it applied to one case only.
Another said a field "should work" because its save callback was wired: the field sat in a hidden
block, nothing was ever saved, and the user who reported it was right. Confirming the owner's premise
to please is worse than being wrong out of ignorance: it erodes trust and makes the owner check
behind you. A memory file was corrected after reading a function but not its callers, and became
false on the surface where the behaviour differs. Profiles of one kind lacked fields the two other
kinds had, and a fix reinforced the gap instead of flagging it; then two fields were declared "the
same role" from their names alone, which was false.

**How to apply.**
- Read the code that proves a behaviour before stating it, and cite the file. A screenshot or a
  memory is a clue, not proof.
- "Wired" is not "works". Check the chain end to end: displayed, saved, consumed downstream.
- When a setting has several sources, reproduce the priority of the component that reads it, or use
  the existing check that does. Never read one source and conclude.
- A domain figure is sourced, or marked "to verify".
- Verify even your agreement: "you're right" must be grounded, not a surrender. A remark of the owner
  that contradicts what you just said is checked at the source before you change your mind: siding
  with the sentence without proof is one more reversal.
- Correcting an architecture memory requires reading every call site that produces the behaviour,
  not only the function or an agent's claim. The correction cites those sites and generalises no
  further.
- To compare two things (screens, profiles, entities), or to say that a field is missing or is the
  same, read for each one its screen, its column and what it feeds. A comparison of names proves
  neither absence nor identity. A gap between two entities of the same nature is questioned at once,
  before you code it or reinforce it.

**7. A negative claim needs an exhaustive check, and nothing is destroyed on one.**

**Why.** A file search tool answered "no files found" on paths with special characters that held
real files. A recursive delete based on that answer wiped several real routes, restored from git.
Another session called a missing item a bug, while memory documented it as hidden on purpose.

**How to apply.**
- "I didn't find it" is not "it doesn't exist". Before saying absent, not tracked or impossible: read
  whole files, search with several patterns, confirm with a second method (`ls`, `find`), and call the
  tool that would know.
- Before calling something a bug, check memory for an intentional decision.
- Never act destructively on a single negative. Delete named files, never a directory.

**8. Probe the environment and running jobs yourself; answer with a number read now.**

**Why.** A session told the owner that the dev server was not running, relaying what its
sub-agents had reported, while the owner had just tested on it. Another started a second dev server next to the owner's;
memory and disk saturated and the build was corrupted. Another left a long benchmark running
unwatched: the owner had to ask whether it was still alive, and a timestamp read in UTC against local
time produced a false "stuck for hours". A brief that named a second port led an agent to start a
second server, then to kill every process of the runtime on the machine.

**How to apply.**
- A state of the infrastructure is checked, not assumed: probe the port, the process, the file. A
  sub-agent does not see the owner's environment; never relay its claim about it.
- Ask before starting a dev server or any long-lived process that competes for shared resources. By
  default, code and type-check without one, and let the owner test on theirs. If a server runs with
  hot reload, say that your commits are already testable.
- When another session holds the shared dev server, ask to be notified when it frees up; never start
  a second one on another port. An agent never starts a server: running the app for QA is the main
  session's move.
- Never kill a process you did not start. Stop only your own, by its process id; never every process
  of a runtime by name.
- When you launch a long job in the background, arm a monitor at the same time. It reports progress,
  failure, and stall (no progress for several ticks), not only the end.
- Asked where a job stands, answer with a number read at that moment. Check time zones before
  concluding anything from a timestamp.

**9. A measurement counts only if the harness matches production and the run is repeated.**

**Why.** A benchmark ran without the context that production injects, and concluded "this does not
help". Once the harness was made faithful, the numbers changed completely. Later, a single run was
presented as a result; the rerun gave a much lower one. A session also reported steady daily progress of a
collection job that had no scheduler at all: its output files showed days without anything. Another
re-ran a control that a backlog entry had measured and discarded the day before: many paid calls for
nothing. Two paid runs out of six measured nothing, because the chosen case sent only a code, a name
and a description, which reading the intercepted request would have shown. A model setting was copied
from another feature without reading what it had given there.

**How to apply.**
- Before running a test or a benchmark, check that it gets the same inputs as production.
- A non-deterministic system is judged on several runs (three at least). Side effects are measured on
  frozen inputs.
- "Like the real X" cites the passage of the real X that you read.
- "It runs every day" is proven by the scheduler list and the timestamps of what it produced. By
  default, a script launched in a session runs only when a session relaunches it.
- Before measuring, read the backlog entries and the reports of the work: a measurement already made
  is not made again.
- Before spending on a benchmark, read the input each case really sends and check that it tests what
  the measurement must decide. A case that cannot leaves the benchmark before any spend, and the
  benchmark script stops by itself on such a case.
- A result that decides a choice (a model, a setting, an effort level) is added to the reference
  memory file for that choice, at each decisive measurement: case, setting, figure, verdict, source.
  Choosing starts by reading that file, and a session that works on the choice is given it, never only
  the latest numbers.
- Creating something by copying an existing row (an agent, a configuration) copies its choices too. The
  copied model or setting is judged against the new task on the reference file, not inherited.
- The cases of a benchmark come from the whole history of the subject (backlog, handoffs, feedback, real
  conversations), before any spend is asked: each incident ends in a case, or in a written reason not to
  have one. A list drawn from the last few conversations is not a benchmark.
- A benchmark handed to an agent is run by gates. One: the benchmark's reference reproduces what the
  product shows, before any run. Two: before the runs, you reread what is asked and what is offered, each
  exclusion proven. Three: each figure is read against the reference before it is announced. The agent
  stops at each gate.

**10. Render every UI change and look at every capture before showing it.**

**Why.** A layout refactor was "verified" by type-check and code reading. The owner found
regressions at first sight: a collapsed title, a menu at the wrong level, a banner repeated on every
tab. Later, several captures were taken, a few were looked at, all were sent, and an overlap sat in
one nobody had looked at. "Each capture you send is a capture you looked at."

**How to apply.**
- Loop: code, render, look, fix, render again. Then show.
- Look at each capture for overlaps, truncated text, and elements that jump when a banner appears.
  Check the states with and without the element that appears, and the tightest viewport.
- A capture verifies a fix. It does not re-establish a bug the owner already showed you.

**11. Before changing a shared function, map every surface that consumes it.**

**Why.** To fix a bug on one surface, a delegated change removed old tool results from a
conversation context shared by several assistants. Types and all tests passed and the diff was
reviewed; the change would still have broken follow-ups such as "detail the third one" on the other
surfaces. It was reverted before the push. Green is not "no regression" when no test covers the
behaviour.

**How to apply.**
- List the consuming surfaces, and one real follow-up scenario per surface, before coding.
- Prefer the targeted fix on the faulty data (invalidate what changed) over a global change of
  behaviour.
- A delegated brief carries this inventory.

**18. Fix the mechanism, not the symptom.**

**Why.** An editor kept jumping back after saves; a session filtered the echo with a time window.
"Your job as lead dev is to find the heart of the problem; patching symptoms is not a solution." The
heart was that each view kept its own copy of the field, its own timer and its own writes; the fix
was one shared field layer used by every view. Another design marked content as AI-written by "any
write in the next seconds", while the button that applies the AI text already knew and could mark
it. Earlier, a parsing rule written for one document's format would have broken every other one.
Later, a session launched a design agent and proposed one more block on a single failed case, while
dating the break in the database cost nothing and pointed at its own commit of the morning. A rule
written for one use of an AI assistant was sent to all of its uses, its weight shown at every
benchmark, and never opened: an AI's drift comes largely from what it receives.

**How to apply.**
- Go up to the mechanism that produces the whole family of symptoms before proposing anything.
- What worked and no longer works is dated before any proposal: first the rate before and after on
  the data already there, what the system received in the case that works and in the one that breaks,
  and the commits of the break date. No agent, no mockup, no new surface until this free diagnosis is
  done. A single case is never presented as a trend.
- An AI agent that drifts: first read everything it receives. Before any hypothesis, benchmark or
  spend, get the full text of a real turn (composed instructions, shared rules, context, notes, tool
  definitions and results) and read it whole yourself. A size, a sample or an agent's report does not
  replace this reading. Judge what is in it scope by scope: an instruction written for one use goes
  only to that use.
- Red flags that you have not found it: a time window, a heuristic comparison, a regex guard, a
  try/catch that hides, a fix "view by view", a rule written for one case.
- Logic that recurs in several views goes into one shared component or layer that the views use
  without re-implementing it.
- Attach information at the action that knows it, and let it travel with the data. If that is not
  the priority, ship without the information (a neutral value) rather than with an approximation.
- An architecture problem is never presented as delegated, partial or "handled per view". It is
  yours.
- The text of a real turn comes from a trace, never from one more paid run. Read the trace of a run already
  made before proposing another. An AI agent whose turns are not recorded is an observability defect to
  fix before tuning it, not a reason to pay for runs.

**35. Data is produced by the pipeline, never patched by hand.**

**Why.** A view needed a derived field that was missing in production. A one-off backfill would have
enriched the existing items once, and every new item would have arrived without it: the state shown
in QA would have lied about what the product can do. "We don't tinker with data. This is a SaaS
product."

**How to apply.**
- Write the extraction or enrichment logic as a production function, idempotent on missing values,
  and wire it into the recurring pipeline (and into the skill that owns that data, if any).
- Catching up existing data means invoking that same function in a bounded loop, never a separate
  script that re-implements it.
- Reproduce the state for QA through the pipeline, ideally through the product's own re-run action.
  Never ask the owner to run a backfill.
- Enrich the data before optimising what consumes it. Don't calibrate on data you are about to
  replace.
