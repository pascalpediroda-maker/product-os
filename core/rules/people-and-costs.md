# Real people and paid AI calls

Read it before an email, an invitation, a message to a real person, or a paid AI call. Rules keep their number everywhere; the index is `collaboration.md`.

**46. No paid AI call of yours without the owner's agreement, its cost stated first.**

**Why.** Two benchmark runs were relaunched without asking, while a sufficient result was already in
hand: the owner had not agreed to spend that money. The other way round, a failed QA result was held
back for a turn, and the fix and the rerun were asked for again inside a cap already granted.

**How to apply.**
- Before a benchmark, a run, or a relaunch of an agent that calls a model: one line to the owner says
  what the measurement must decide, why the result already in hand is not enough, and the capped
  cost. It runs on the owner's agreement to that spend, never on an older go nor on your role as
  lead. The cap given to an agent is the one the owner accepted.
- Before asking, read the input each case really sends (rule 9).
- A cap granted for a QA covers the fix and the rerun of the same cases until it is reached: fix,
  rerun and report, without asking again. A QA result is given as soon as it is there, at the top of
  the message, even if the owner has just asked something else.
- This does not cover the AI calls the product makes for its users.
- A code change that acts after the AI calls (grouping, sorting, computing, display, export) is measured by
  replaying that code on the trace or the stored result of a run already made, without any call. Only the
  call whose output changes is replayed, on its traced input, if the decision depends on it.

**48. An action that reaches a real person goes through a checked list the owner sees before sending.**

**Why.** A session meant to test automated invitations on the very contacts the owner had kept for
personal outreach, right after a first test on profiles the owner had just searched for in vain.

**How to apply.**
- An email, an invitation, a message, a test of a prospecting tool: draw the list from real use (the
  next batch, not what is at hand), check each name against the written exclusions (the CRM,
  `databases.crm`; exclusion rules; the handoff), then show the list to the owner in one line before
  sending.
- The owner may lift that validation for a low-stakes channel; the choice is recorded as a standing
  choice in the product's `CLAUDE.md`. You still check each name against the exclusions, keep to the
  channel's daily cap, and report after. Every email, every message with a new text and every invitation
  with a note still waits for the owner's validation.
- A message whose text the owner already validated, sent unchanged to someone who has just accepted the
  contact, may also be lifted by a recorded standing choice: choose the text, check the person, send, report
  after, without asking again for the text or the list. A new text, or one adapted to a person, still waits.
