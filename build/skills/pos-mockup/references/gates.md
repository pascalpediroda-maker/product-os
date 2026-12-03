> Annex of `pos-mockup`. Read it in full before showing a mockup or a retouch of one.

# The six gates

`<skill folder>` is the absolute path of the scripts given in `SKILL.md`.

0. **Gestures:** the list of step 0, reread against each capture. A button, a dialog or a state that the
   reference screen of the same gesture does not have is redone, even when the other gates are green.
1. **Contrast:** first `check.cjs` on each snapshot (`<base>/<name>.html`, output
   `<base>/baseline-<name>`), to know the defects the app already has; then
   `node <skill folder>/check.cjs <repo> <mockup.html> <evidence>/<version> <base>/baseline-*/contrast-report.json`,
   which renders a capture per step and the axe-core contrast audit (WCAG AA), and checks on each
   step that Next can be clicked (nothing covers the bar) and that the CTAs declared in `next` exist
   on the screen. Zero NEW defect, or each new defect justified in writing (a disabled text the design
   system wants).
2. **Fidelity:** `node <skill folder>/compare.cjs <repo> <evidence>/<version>/compare <name> <real.png> <mockup.png> ...`
   for each existing or changed screen: the app on the left, the mockup on the right.
3. **Components copied, element by element:** every element that exists in the app (a check, a
   card, a menu item, a pill, a list row) is COPIED from the snapshot's DOM, never rebuilt, and nothing
   is added to it (a link, a line of explanation, a pill). For each one, a cropped comparison: the
   app's element and the mockup's side by side. (A mockup's check had an "Open" link, a "Why" line and
   a grade pill that no check of the app has; the comparison of whole screens did not show it.)
   **A component absent from the snapshots is rendered from its source**, never retyped: the real component
   rendered to static HTML by a script, inserted as it is. Before drawing one, list the existing cards and
   components of the area. Then every `class` string of the mockup that no snapshot and no component carries is
   listed and explained; one without a source is redone. What the function adds to a component is said to the
   owner, element by element. (Cards were rebuilt by hand, with a button, a source line and an identifier lost
   and a block invented; the element comparison had been skipped.)
4. **Information inventory,** for every retouch: screen by screen, the list of what the previous
   version showed (columns, figures, units, states) and where each piece of information lives in the
   new one. Information that disappears without the owner's decision comes back. (Moving to a list
   and a detail, a summary table and a unit of effort disappeared without being placed anywhere.)
   Every figure shown carries a readable unit (no thousands with one decimal that reads as a thousands
   separator).
5. **Review by `prd-ux`,** in the background, with three distinct questions: (a) fidelity, image by
   image of the screen and element comparisons: frame, text sizes, colours, spacing and components
   identical except what the function changes, each gap named; (b) the information inventory
   (gate 4); (c) the owner's decisions, step by step. An agent that finds no gap on fidelity looked
   too fast: the session looks at the comparisons itself.
