---
name: pos-mockup
description: >
  Make a mockup of a product screen (a step-by-step HTML to scroll through, or a single screen), for the
  owner or for users: list the gestures and the screens that already have them, start from snapshots of the
  REAL pages in the test space, retouch only what the function changes, and pass six gates before showing
  anything (gestures, contrast, side by side with the app, components copied, information inventory, review
  by the UX agent). For every mockup, whichever skill asks for it. Use for "mockup", "mock it up", "show me
  the screen", "redo the mockup", "a prototype to click through", "/pos-mockup".
---

# Mockup

## Why this skill exists

Two defects come back in mockups, and they are the same every time:

- **An existing screen redrawn instead of taken over.** A screen drawn from memory, with the wrong
  icon and a tab replaced; the review of a spreadsheet built on the dressing of an old mockup, far
  from the real review screen, with a smaller font and extra blocks.
- **Grey on grey.** Table headers in light grey on a grey band, where the app sets its headers in
  dark text on the band.

Both passed the session's review and the UX agent's, which checked the decisions and the figures,
never the fidelity nor the legibility. So every mockup goes through this skill.

"Rule N" is a collaboration rule of `pos-core`; codes such as S11 or T1 are the rules in
`${CLAUDE_PLUGIN_ROOT}/rules/`; "section N" is a section of the Build pivot,
`<pivots.dir>/product_build_context.md`.

## Mandatory reads

- **The design system file** (section 8): tokens, components, states, typography.
- **T1 (`test-rules.md`) and section 10:** the dev server port (a queue between sessions), the test setup
  and the test space.
- **The product's `CLAUDE.md`:** the evidence folder (rule 25) and the test space (rule 32), and the
  rule on structural interface choices (`pos-build`, its `design-before-code.md`, part 4).

## Config

| Key | Use |
|---|---|
| `build.test_auth_state` | the saved session state of the test account, relative to the repository, written by the test setup of Build pivot section 10. `snapshot.cjs` reads it and stops when it is missing |
| `product.ui_language` | the language of every string the mockup shows |

The space where snapshots are taken is the test space the product's `CLAUDE.md` names (rule 32):
never a customer's space, even read only.

## Where the files live

- **Sources** (the working HTML, data, scripts specific to the mockup, notes): the session's
  scratchpad, folder `<scratchpad>/<topic>-mockup/`. Never under `.claude/` (each write there asks the
  owner for an approval).
- **What is shown** (the final HTML, the captures of each step, the comparisons): the evidence
  folder of the product's `CLAUDE.md`, `<evidence-folder>/<YYYY-MM-DD>-<topic>/`, given to the owner by
  its absolute path (rule 25).
- The scripts of this skill: `${CLAUDE_PLUGIN_ROOT}/skills/pos-mockup/snapshot.cjs`, `check.cjs`,
  `compare.cjs`, `scenario.js` (the header of each file is its usage). They need `playwright` and
  `axe-core` in the product's `node_modules`.

## Procedure

### 0. The pattern is found before it is drawn (blocking)

- **The design system file is read IN FULL**, its business composites included, before any idea: the
  case often already has its precedent (a refusal dialog, a paywall, a floating alert, a job-status
  component). Name that precedent in writing, or write that nothing covers the case, with what was
  searched.
- **The problem goes to `prd-ux` first, in the background, without the session's idea:** what the user lives,
  the constraints, the owner's remarks. The UX agent proposes the pattern; the session judges it; then it
  builds. A UX review made afterwards on the session's idea does not replace this step. (A permanent five-line
  warning was drawn under a document row without reading the design system, which already had the refusal
  dialog for the same kind of case; the UX agent, briefed on that idea, validated it.)
- **The gestures before the screens.** Before writing to the UX agent, list each gesture the screen asks for
  (write a text, choose, save, cancel, delete, read only) and, for each one, the screen of the product that
  already has that gesture: opened in the app or in its code, with its way of doing it (where one writes, when
  it is saved, which buttons). The mockup does the same. A dialog, a save button, a Cancel or an "unsaved"
  state is drawn only when the reference screen of the same gesture has one. A gap is said to the owner before
  the drawing, with its reason. An old mockup is no reason to keep a gesture the app no longer has.
- **The UX brief says what the person wants to obtain**, never a list of operations or states ("create, edit,
  delete, unsaved"): that list orders a machine nobody needs. Each exception the UX agent proposes ("here it
  needs a button because...") is checked in the code before it is drawn.

  Incident: a settings text field was drawn as a dialog with Save, Cancel and Delete, although the code of the
  neighbouring settings (saved by themselves) had been read and the UX agent had recommended the same. Every
  other gate was green; the gestures were wrong.

### 1. The screens touched

List each screen the mockup shows: **existing** (taken over), **existing and changed** (taken over,
then retouched), **new** (no equivalent: it is built with the classes and components of the snapshot
of a neighbouring screen, never with a redrawn dressing). For each new screen, name the closest
existing screen: it provides the frame, the typography and the components.

### 2. The snapshots (the session's gesture, never an agent's)

- The dev server, taken as T1 says (the port probed in the same command as the start, never a second
  port; ask the owner before starting one, rule 8), on a checkout up to date with `origin/<main>`.
- A renewed test session: the test setup of Build pivot section 10.
- `node ${CLAUDE_PLUGIN_ROOT}/skills/pos-mockup/snapshot.cjs <repo> <scratchpad>/<topic>-mockup/base <name> <url> ...`
  in the test space, at 1440 x 900: one PNG and one standalone HTML per screen (its real DOM and CSS,
  fonts and images included).
- The server stopped by its process id as soon as the snapshots are taken; tell the session that was
  waiting for the port.
- A page that lands on the sign-in page means the test session must be renewed, not a page to draw.

### 3. Build on the snapshots

- **The mockup starts from the snapshot's HTML:** rail, top bar, toolbars, panels, tables and
  components stay the app's, byte for byte. Only what the function changes is retouched, with the
  classes already present in the snapshot's CSS (the design system's tokens). Forbidden: starting from
  the CSS of an old mockup, redrawing a component that exists, inventing a colour.
- **Step-by-step format: the scenario bar is the skill's, never a bar redone:** `scenario.js`, pasted
  into the mockup's `<script>` after `STEPS` (the header of the file is the contract). The product
  sets once its insets (the width of its navigation rail and side panel) and the design system's
  classes for the bar, read in the snapshot's CSS. Same look on every mockup, always above dialogs and
  overlays, Previous and Next, the keyboard arrows, the step in the URL. (A redone bar slipped under a
  dialog's overlay, "I can't do anything any more"; another mockup had a bar of another colour.)
- **The CTAs of the journey are clickable:** each step declares in `next` the labels of the real
  buttons that move the story on (Confirm, Merge, Export, a menu item, Open); `scenario.js` makes them
  go to the next step and draws a ring around them. A user who tests clicks on the screen, not only on
  Next.
- **Nothing the app does not have:** no mention, state or control that no screen of the same kind
  shows, even copied from another kind of screen ("Changes save automatically" in a page's toolbar,
  taken from the foot of a dialog: saving is automatic everywhere and is never announced).
- **Two lists of the same object have the same columns, in the same order;** a column specific to
  one goes last, just before the "..." menu, and the width breakpoints are the same. (Two lists of the
  same object were delivered different three times.)
- **A new object that can be shared is drawn with its comments from the first mockup,** through the
  product's existing comment mechanism, never deferred to a later mockup.
- Interface strings in `product.ui_language`, sentence case, no em dash; the product's vocabulary
  (the domain pivot's glossary, rule 39).
- Data: fictitious and consistent from one step to the next; nothing real copied from a customer
  (amounts, names of people); an official figure (a reference, a rule of the domain) comes from its
  source, never invented.
- An agent may build (`frontend-dev`): its brief gives the paths of the snapshots, this procedure,
  and forbids in so many words starting a server or starting from another mockup.

### 4. The six gates, before showing anything

Read [references/gates.md](references/gates.md) in full, then pass them in order: gestures, contrast, fidelity,
components copied element by element, information inventory, review by `prd-ux`. Then the session opens each
step capture (rule 10), rereads the two lists (gestures, information) against the captures, and fixes what
remains.

### 5. Show

A short message: the status, the absolute path of the HTML and of the captures folder, what changed
since the previous version, what is not drawn. Then wait (rule 25). A mockup for external users is
anonymised (fictitious names and amounts) and the owner rereads it before anything is sent.

## The owner's feedback on a mockup

Each remark first gets the session's argued verdict (agree, nuance or disagree, with the reason and
what it breaks elsewhere), which the owner reads before any retouch (rule 15). The retouch goes
through the six gates again.

## When something is missing

Say it in one line, continue with what exists, and never invent what the missing piece would have
brought.

| Missing | What the skill does |
|---|---|
| `build.test_auth_state`, or no test setup | no snapshot: said; the owner is asked for the test setup; nothing is drawn from memory |
| no test space named | no snapshot (rule 32: never a customer's space); the owner is asked which space to use |
| no dev server, and no go to start one | no snapshot: said; the mockup waits |
| `playwright` or `axe-core` not in the product | the gate that needs it is declared not run, with the reason; the mockup is not shown as passed |
| no design system file | said; the snapshots are the only reference, and gate 1 runs on them |
| a new screen with no existing neighbour | said in step 1; the closest screen of the product provides the frame |

## How it fits

| Skill or agent | Relation |
|---|---|
| Discovery module (framing, spec) | asks for a mockup; this skill makes it |
| `pos-build` | a structural interface choice: mockup through this skill, the owner's go, then the code |
| Support module | an evolution met in support goes to a build, with a mockup through this skill |
| `prd-ux` | proposes the pattern (step 0) and reviews the result (gate 5) |
| `frontend-dev` | may build the mockup from the snapshots, never start a server |
| `pos-visual-identity` | defines the tokens the mockup reuses; never invoked to "fix" a mockup |
