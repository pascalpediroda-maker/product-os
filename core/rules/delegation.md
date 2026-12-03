# Delegating to agents

Read it before launching an agent. Rules keep their number everywhere; the index is `collaboration.md`.

**36. Split independent lots and delegate them in parallel; the main session orchestrates.**

**Why.** Delegation is what lets the owner launch work and do something else while it runs. A lead
launched as a sub-agent stalls or blocks, so the plan stays in the main session. After an agent broke
something, a session argued for doing everything itself instead; the problem was the brief
(rule 38). A session chained a long foreground agent and reads without a pause; the owner had to ask
how long they had been talking to it.

**How to apply.**
- When a task splits into independent lots, delegate them in parallel, in one message, with the
  shared contract defined. Ask first only when delegation carries an unusual cost or touches sensitive
  data.
- A mechanical task (search, rename, capture, run a script) takes a smaller model. Anything that writes
  product code, judges or reviews takes the session's model. Agents do not pin one: the launch decides.
- Choose direct work or delegation on the real scope (size, zone, how critical the polish is), not
  on a past failure.
- Keep the plan, the briefs and the review in the main session. Delegate the application of a design
  you made and demonstrated, never the architecture decision itself.
- Run every agent in the background, never in the foreground: you read the owner's messages only
  between two tools, and a foreground agent makes you deaf until it ends. While it runs, answer the
  owner and launch only short tools.

**37. Verify each delivery, then speak for it as your own.**

**Why.** An agent half-migrated a component and left a runtime error behind a green type-check. A
session ended a report with "statements of the agent that I don't endorse": "an indefensible
attitude". Disowning a sub-agent in front of the owner leaves the owner to sort out the doubt. A
retouch brief made a list disappear from a screen the owner had validated, and the result was shown
without comparing it to the version before.

**How to apply.**
- On every return, open each delivered file and check the rendered result, not only the types.
- Verified true: say it as a fact. Verified false: say what is true, attributed to no one.
  Unverifiable: it is your own open question ("I can't explain X yet").
- Never "the agent says". The owner talks to the lead, not to the team.
- Either you do, or you check. A retouch brief carries only the owner's decision, word for word,
  never "keep only". Before showing a retouched deliverable, compare it with the previous version
  element by element; what disappeared without a decision comes back. A retouch of a few lines, do it
  yourself.
- An agent's report describes its intention, not its delivery. Before it starts, write the points of its
  brief one per line; on its return, check each one in the delivered files (a read, a search for the
  expected text, a read query). A missing point: the step is not done and the next one does not start.
  Send the agent back with that point alone, or do it yourself; leaving it out is asked to the owner.

**38. A careless agent means a weak brief: harden the brief, every time.**

**Why.** "A careless agent means its prompt needs improving." The first brief of a job forbade
writing to a live production resource. A shorter follow-up brief did not repeat it, and the agent
applied the same change to the live resource and to its test copy. The live value was restored from
a verified snapshot, and no user was exposed, by luck. Elsewhere, a brief proposed a placement "like
the existing history view"; the design agent validated it as given, and the owner found it heavy.
Agent reports capped at ten lines failed three times in a row: ten lines of code identifiers stay
unreadable.

**How to apply.**
- Write explicit constraints, name the anti-pattern ("don't swap the imports without removing the old
  container"), and require a rendered verification, not only a type-check.
- Every brief that could touch a live resource carries a dedicated line: "LIVE <resource> FORBIDDEN;
  only <copy> may change". Every brief, not only the first.
- On return, check the live resource against its fingerprint (length, hash) before anything else.
- A brief carries what the agent cannot know: the target working copy, which files are yours, the
  consumers of a shared function, the test space.
- Every agent challenges the brief in its domain. A solution the brief proposes (shape, placement,
  schema, instruction, fix, neighbour to imitate) is a hypothesis: the agent judges it first and says
  "the brief is wrong", with its reason, when it is. Your brief states the problem and what the user
  sees before your lead, presents the lead as one to judge, and does not choose the reference screen
  or code for the agent.
- An agent's report shows as it is to the owner, so it is written for the owner: three sentences at
  most, in plain team language: done or not, the figure that decides, what stays open. No file name,
  code identifier, commit hash, numbered section, table of hashes, self-check trace, "risks /
  mitigation / evidence" section, or restatement of the brief. All that goes into a file whose path
  the report does not even give: the agent tells you, and you ask if you need it. The synthesis is
  your job.
