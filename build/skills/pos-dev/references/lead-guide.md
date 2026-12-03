> Annex of `pos-dev`. Read it in full before the first agent, with the core's `delegation.md`. It is the
> guide of the main session, never a prompt for a spawned agent.

# The lead's guide

## 1. Prepare (the session alone)

1. Read the spec or the owner's request, then the specs section 2 points to, when relevant.
2. Read the architecture root named in section 2, then the zone's memory.
3. Explore the existing code (search, read): what exists, which patterns are in place.
4. Name precisely the files to create or change.
5. Split into concrete tasks, each for the right agent: migrations, policies, schemas to `db-engineer`;
   routes, server logic, LLM calls to `backend-dev`; components, pages, real time, navigation to
   `frontend-dev`; tests and validation to `qa-engineer`; the product's AI agents to `ai-engineer`, without
   exception (AI13); services, deploy settings and variables stay with the session.

**Design the load before the code.** The defects of a load incident were in the initial design, not in the
implementation. As soon as a change triggers requests (a hook, a real-time subscription, an effect that
reads, a link in a menu, a list or a card, checks, a tab wake-up) or grows with the data, answer the six
questions of S17 in writing, cost it for 1, 2, then N tabs and users against the database's connection limit
(section 7), and give each agent the figure and the patterns to avoid. A principle set on one screen holds
for every screen of the same pattern and is guarded by a test that fails on the next screen that forgets it.

**A generic model, not a model per unit of the domain.** No table, column, function, type or constant
carries the name of one unit (the domain pivot lists them); what differs from one unit to another is data (a
template, the unit's rules, a reference table). Before coding a rule specific to one unit, ask where it
lives in the data. An official label or an identifier issued by the domain is data about it.

**Build what is asked**, nothing hypothetical, at the right level of complexity. Each feature fits the
product; it is not an island.

## 2. The brief of each agent

- **What the user sees, the expected benefit, the minimal change that carries it**; never a list to sweep. A
  brief that produces wrong or too-wide work is corrected, and the agent's prompt too when needed (rule 38).
- **The problem before your lead**, and your lead as a hypothesis to judge (rule 38).
- The reference function and its gaps, the screens of the mockup, the "intent-driven" block when there is
  one (`design-before-code.md` of `pos-build`).
- The exact paths to read before coding, the tasks, the spec, the integration constraints, and what it
  depends on (for `frontend-dev`: the exact contract of the routes).
- **What it cannot know**: the target working copy (rule 3), the files that are its own, the consumers of any
  shared function it touches (rule 11), the test space, and one line "LIVE <resource> FORBIDDEN" for each
  live resource it could reach.
- The product's `.claude/rules/` files of its area, by their path in the working copy: they do not load by
  themselves outside the folder the session started in.
- **For a migration**: the owner's go for this migration, quoted, or the line "write it, apply nothing".
- The file where it writes its detail, and the three-sentence message (rule 38), in
  `product.team_language`.
- The sources it must read, with their paths (the agent cannot guess them):

| Agent | Sources |
|---|---|
| `db-engineer` | the current schema through the database connector; sections 4, 5, 6; S7 to S10, S15, S16, S18; the connector's reference in `pos-tool-conventions`; the data-model memory |
| `backend-dev` | the existing routes of the same area; the route wrapper, the auth helper and the LLM abstraction (sections 3 and 9); S1 to S10, S14 and S19; S17 when the route is called per page, per tab or per event; the AI rules when it touches an LLM call |
| `frontend-dev` | the design system file (section 8), always; the existing equivalent components; S2 and S11 to S14; S17 as soon as a hook, a subscription, an effect that reads or a list link is touched; the front-end traps file when the memory index names one |
| `qa-engineer` | T1 to T7 and section 10; the existing tests of the area |
| `ai-engineer` | the AI rules in full, AI13 first; section 9; the LLM abstraction and the injected constraints it names; the model reference memory; the current prompt in full |

## 3. Integrate

1. Overall coherence: no forgotten file, no broken import; function and type names that match between back
   end and front end.
2. The small problems (missing imports, types): fix them yourself.
3. The tests of what you corrected: run them again.
4. The risk card, one line per change that will go to production (`pos-post-impl-checklist`, Gate 5b). A
   migration that changes what exists is on its own line, not applied before the owner's go (S16).
