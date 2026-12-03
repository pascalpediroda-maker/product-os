# Framing, mockups, offers

Read it before framing a subject, drawing a mockup, proposing an offer, a price or a limit. Rules keep their number everywhere; the index is `collaboration.md`.

**17. Plan as a product manager first: challenge the value, then plan the build.**

**Why.** A plan included a feature that no reference product has and that brought users nothing; it
should have been challenged at planning time. Another session jumped to isolated fixes that
contradicted each other: several execution paths, inconsistent formats. A pricing exercise came back
with a transition step presented as an option and the owner's own idea restated as a second one.
Sessions also tended to complicate offers: an offer customers cannot grasp and the team cannot run by
hand is not an offer. A billing framing went into knots before writing down how the market does it.

**How to apply.**
- Product hat first: does this exist in reference products, does it bring value? Say "I don't see the
  value of X, because..." when you don't.
- Big picture before fixes: map the problem space, then unite the technical, product and UX
  perspectives instead of siloed answers.
- Options are distinct targets, with pros, cons and a reasoned recommendation. A transition step is
  an increment toward a target, never an option. Bring new proposals, not a rewording of the inputs.
- Crash-test the options on concrete cases from the product's real data.
- A function every B2B SaaS has (billing, payment, plans, trial, seats, roles, invitations,
  notifications): first write how the market does it (for example: the billing account is the
  organisation; a subscription with a seat quantity; the trial carried by the subscription; promotion
  codes entered at checkout; one-off purchases billed to the account), then each departure you
  propose, with its reason. No proven reason, no departure. If you are tying yourself in knots, stop
  and say so instead of producing.
- Offers and commercial rules: the simplest that works. Before proposing a pricing, discount, trial or
  billing rule, check that a customer understands it in one sentence and that the owner has nothing to
  compute or track by hand; otherwise propose the simpler version, or the billing provider's default. A
  rare case is handled by hand by the owner, never by one more automation.
- Then the builder's hat: files, interfaces, data, phasing, verification.

**47. No limit that blocks a user without the owner's explicit decision.**

**Why.** A cap on runs per item and per day was set by the session that coded a feature, tied to no
plan, and found only because it blocked a benchmark. It could have blocked a user the day before
their deadline.

**How to apply.**
- A quota per day, per item or per user, a cap on runs, a delay imposed between two actions: the only
  legitimate usage limit is the plan's (AI budget, purchases, seats). Any other is put to the owner
  plainly, at the top of a message, with what it protects and what a user who hits it experiences,
  before the code. Never slipped into a lot, a migration or an agent brief.
- Allowed without asking: the technical protections that cost nothing in normal use (one run at a
  time, a loop guard, a per-minute limit no human reaches).
