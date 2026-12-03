---
name: pos-visual-identity
description: >
  Define, evolve or apply the product's visual identity: moodboard, art direction, palette, typography,
  shadows, radii, motion, design tokens. The whole process: research, three competing directions, the owner
  picks, tokens exported behind a flag, the design system file updated, the cascade into components. Use for
  "visual identity", "moodboard", "art direction", "redesign UI", "new theme", "design tokens", "change the
  vibe", "it looks bland", "no personality", "feels like every other tool", and when adding a visual primitive
  (illustration, signature icon, motion pattern) that could drift from the system.
---

# Defining the product's visual identity

Visual identity is not a styling patch; it is a direction decided upstream, then cascaded into
tokens, then into components. Skipping the upstream step produces a redesign that still feels
generic, just differently. A product whose users entrust it with high-stakes work cannot look
forgettable.

The owner decides. Expect the owner to want the identity **opinionated**, **premium**, **memorable**,
and **appropriate to the product's real screens** (a dense working tool is not a landing-page hero).
Never propose a direction without trade-offs; never commit tokens without the owner's approval.

"Rule N" is a collaboration rule of `pos-core`, "principle N" a working principle.

---

## Mandatory pre-flight: read the current state

Before proposing anything, read:

1. **The product config:** `product.*` (including `product.ui_language` and `product.ai_agents`),
   `modules.*`, `memory.*`, `pivots.dir`.
2. **The Build pivot,** `<pivots.dir>/product_build_context.md`: the stack, the design system file
   it names, the token file and where tokens are declared, the UI rules.
3. **The design system file** it names: current tokens (palette, typography, radii, shadows,
   components).
4. **The token file** (CSS variables, theme declarations) and any styling config the stack uses.
5. **The domain pivot** (`pivots.domain`) and, when `modules.discovery` is true, the Discovery pivot:
   who the users are, what they work on, what tools they come from.
6. **Any prior direction doc:** `<memory.dir>/ui_direction_v2.md` (may not exist yet).

Map 5 or 6 signature screens and note the actual visual state (not the documented one). The
documentation often lags the code (rule 1).

---

## Product context

Write these constraints down from the pivots before Phase 1; they shape every direction you propose:

- **Users:** who they are, how dense their data is, how long their sessions last.
- **Competitors in the user's head:** the tools they use daily. The identity must feel *at their
  level*, not below.
- **Perception stake:** what the users entrust to the product. Cheap UI = cheap product = they trust
  it less with that work.
- **Density requirement:** the share of screens that are list-of-entities + side panel. The identity
  must survive high information density without visual noise.
- **Accessibility:** contrast AA minimum. Users who work long hours tire on low-contrast "aesthetic"
  palettes.
- **UI language:** `product.ui_language`. No cultural or language-specific type choices beyond it.

Then read [references/product-traits.md](references/product-traits.md) in full, for each trait the product has:
**agentic** (`product.ai_agents` true), **collaborative** (several people on one item), **document** (the core
surface is a document; users come from a word processor or a spreadsheet). Each one says what every direction must
answer and which extra mocks it must deliver in Phase 2.

If a direction violates the constraints that apply, discard it; do not argue it to the owner.

---

## The process (5 phases, never skip)

### Phase 1: research and constraints recap

Produce a short brief (about 300 words) that captures:

- What the current identity signals (positive and negative)
- What the product means (its positioning, from the pivots)
- Adjacent references the owner should have in mind (for example Linear, Arc, Stripe, Pitch,
  Notion, Readwise, Superhuman, Things, Craft) with a one-line takeaway each
- The hard constraints from the context section above

Write it to `<memory.dir>/ui_direction_brief.md`. Get the owner's reaction before Phase 2.

### Phase 2: three competing directions

Never propose one direction; propose **three**, each internally coherent, each with trade-offs.
Example axes of differentiation:

| Direction | Personality | Reference | Risk |
|---|---|---|---|
| A: Editorial minimal | Quiet, confident, serif accents | Linear, Stripe docs | Bland if executed weakly |
| B: Organic warm | Approachable, human, earthy accent | Arc, Readwise | Too soft for B2B seriousness |
| C: Industrial premium | Dense, architectural, contrast-heavy | Figma, Pitch | Fatiguing for long sessions |

For **each** direction, deliver:

- 3-word personality tagline
- Palette: 1 primary, 1 accent, neutral scale (9 steps), semantic (success/warning/error)
- Typography: display font + body font + mono; tracking and leading per scale
- Shadow scale: 4 levels (flat, raised, floating, modal)
- Radius scale: sm/md/lg/xl with intentional mapping (input = md, card = lg, modal = xl)
- Motion language: 1 sentence (for example "spring physics, enter from below, never fade-only")
- Illustration and iconography stance: in-house illustrations? custom icon set? a curated library?
- 1 mocked signature screen as a concrete preview, plus the extra mocks the product's traits require

Output: `<memory.dir>/ui_direction_options.md` + an optional moodboard page in the team's workspace.
Present to the owner as a choice question with preview blocks.

### Phase 3: the owner picks (checkpoint)

**Hard stop.** Do not start encoding tokens until the owner confirms:

- Which direction (A/B/C or a mix)
- Scope (global redesign vs signature screens first)
- Animation budget (discreet everywhere vs loud signature moments)
- Illustrations: in-house yes/no

Save the decisions to `<memory.dir>/ui_direction_v2.md` as the new source of truth. This file
supersedes any older direction memo.

### Phase 4: token export

Translate the chosen direction into code:

1. Update the token file the Build pivot names: new variables, semantic variables (for example
   `--surface-raised`, `--surface-sunken`, `--accent-warm`, `--border-emphasis`,
   `--shadow-floating`).
2. If the stack has a styling config that also declares tokens, mirror them there.
3. Update the design system file's sections (colors, typography, shadows, radii, motion) so future
   components are written against the new system.
4. Add a feature flag or a `data-theme="v2"` switch on the root element so the old and new themes
   coexist during migration.
5. Create a dev-only gallery route that renders every primitive under both themes for visual diffing.

Do **not** refactor any real component in this phase. The goal: tokens ready, old UI still works.

### Phase 5: component cascade (handoff to the normal build flow)

Hand off to the Build module's build skill when `modules.build` is true, otherwise to the main
session. Order of refactor:

1. Button, Input, Badge (cheap wins, visible everywhere)
2. Card, Modal, ListItem (structural)
3. Sidebar + Topbar (sets the overall temperature)
4. Signature screens
5. Long tail

At each step, use the motion library the product already has for enter/exit and hover; the motion
language decided in Phase 2 is the contract. Render every step and look at it before showing it
(rule 10).

Remove the old-theme flag only when **all** screens have been migrated.

---

## Deliverables checklist

A completed run of this skill produces:

- [ ] `<memory.dir>/ui_direction_brief.md` (Phase 1)
- [ ] `<memory.dir>/ui_direction_options.md` with 3 directions + mocks (Phase 2)
- [ ] The owner's decision in `<memory.dir>/ui_direction_v2.md` (Phase 3)
- [ ] The updated token file (Phase 4)
- [ ] The updated design system file (Phase 4)
- [ ] The dev-only gallery route (Phase 4)
- [ ] The feature flag for old/new coexistence (Phase 4)
- [ ] Optional moodboard page (Phase 2)

If any deliverable is skipped, the identity will drift. Flag it explicitly to the owner rather than
silently skipping.

---

## Anti-patterns (learned from prior sessions)

- **Don't propose a component library's defaults renamed.** The owner spots it in one screen.
- **Don't use a UI-generation tool as the source of truth.** Use it only to generate variations
  *during Phase 2 ideation*, then discard.
- **Don't refactor a component and tokens in the same commit.** Tokens land first (behind the flag),
  components cascade after.
- **Don't invent illustrations with AI image tools** without the owner's explicit approval: the
  stylistic inconsistency is worse than no illustrations.
- **Don't touch typography without checking glyph coverage** (Cyrillic, diacritics) for the names and
  languages the product's users write.
- **Don't kill density for "breathing room".** Users who need to see many entities on one screen
  lose them. A direction that breaks density is discarded.

---

## When something is missing

Say it in one line, continue with what exists, and never invent what the missing piece would have
brought (principle 10).

| Missing | What the skill does |
|---|---|
| the Build pivot | asks the owner for the design system file and the token file before Phase 4; Phases 1 to 3 run on what the code shows |
| no design system file yet | Phase 4 creates it from the chosen direction, at the path the owner agrees, and the Build pivot is updated to name it |
| no Discovery pivot or personas | the user constraints come from the domain pivot and the owner; the brief says which constraints are unsourced |
| `modules.build` false | the main session runs the Phase 5 cascade itself and says so |

---

## References (inspiration, not templates)

- [triptease/claude-skill-design-system](https://github.com/triptease/claude-skill-design-system): design system skill structure
- [julian-oczkowski: 7 Claude Code Design Skills](https://medium.com/@julian.oczkowski/7-claude-code-design-skills-that-follow-a-real-design-process-b871b8673d05): upstream process
- [ComposioHQ/awesome-claude-skills: brand-guidelines](https://github.com/ComposioHQ/awesome-claude-skills/blob/master/brand-guidelines/SKILL.md): application of brand
- [Anthropic: Package your brand guidelines in a skill](https://claude.com/resources/use-cases/package-your-brand-guidelines-in-a-skill): official recipe

Read these once when evolving this skill; do not copy them slavishly. The product's context
overrides generic advice.
