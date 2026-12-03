> Annex of `pos-build`. Read it in full as soon as the work touches a screen, has a validated mockup or a
> spec, or makes an AI talk with the person. Parts 1 to 3 hold before any opinion to the owner, any agent
> brief and any code.

## 1. The screens of the mockup

**All its screens opened, plus the untouched existing ones**, before any opinion to the owner (order of
the batches, a tab to remove, what the customer sees), any write to a shared document and any agent brief;
not only before the code. The answer says how many screens were opened out of how many. A screen never
opened is never cited. The full list of screens goes into each agent's brief.

Incident: a first batch was coded after 3 screens out of 25, with a team view and a second table nobody had
decided, and was withdrawn from production. The same evening, an opinion on the order of the batches was
given after 5 screens out of 25, one of them cited without having been opened.

## 2. The reference function

**It is read in the spec, before any brief.** The spec is what the owner validated, whatever its form (a
page in the shared base, a spec, a framing card in the session's plans). A validated card is not copied
elsewhere before the code. It must name one existing reference function and its gaps (the framing rule of
the Discovery module).

- It names none: I pick it from the code and write it into each brief, without making it a prerequisite.
- It names two, or an ambiguous sentence: that does not become a question for an agent. I look for the
  decision (spec, handoff, owner), I correct the spec, and each brief starts with "Reference function: X;
  describe only the gaps, each with its reason".

Incident: a brief that asked an agent to choose between two existing patterns produced a spec on the wrong
one; the owner had decided the other.

## 3. The "intent-driven" block

**Written before any brief or code, as soon as the AI exchanges with the person** (an assistant, a button
that opens a turn, any question the AI asks and waits for): AI18. It goes into my answer and into each
agent's brief, in three answers:

1. **Who reads what the person types?** The model, never our code. Otherwise the design is wrong and is
   redone.
2. **Which existing tools carry the facts?** Read in the tools file, and why they suffice or not.
3. **What does the code refuse, through which tool**, and what does the model do with the refusal?

Without it, no brief leaves and no code is written. It is an obligation of the session that designs, not an
optional check. A session that resumes a handoff checks that the block exists and holds; when it is missing
or wrong, it says so and redoes the design before the code. The owner's decisions are authoritative; a
session's design choices are not.

## 4. Components and neighbours

- **The design system first.** When it covers the need (button, dialog, form, state), follow it. The
  components and states of S11; `product.ui_language` for every string.
- **Every mockup goes through `pos-mockup`** before the owner sees it. A reference capture the owner gave is
  part of its brief.
- **Not covered by the design system:** find the similar pages and mirror them trait for trait.
- **Rereading the design system is not enough: compare with the neighbour.** For every control added, open
  the neighbouring screen that does the same thing and take the same component, the same variant or mode, the
  same label size and add button, the same display level (section 8). A field that links two items offers:
  link an existing one, create one already linked, one line of explanation, navigation both ways, in the
  natural order of the flow. The proof is the interface gate table (`pos-post-impl-checklist`, Gate 1b),
  filled by the session, not by the agent.
- **A missing function is not a fix.** Adding a field, a link or a button is a structural interface choice:
  a mockup, then the owner's go, then the code.
