---
paths:
  - "<components folder>/**"
  - "<pages folder>/**"
  - "<style files>"
---
# Interface

Short forms. Full text: S11 to S13 in `saas-rules.md` of the `pos-build` plugin. The design system file
below rules; read it before any component.

- **Reuse the design system's components.** Never rebuild a button, a dialog or a select by hand. "The
  same X" is the same component, shared.
- **Open the neighbouring screen first** and copy it trait for trait: component, variant, spacing,
  breakpoints, display level.
- **Tokens only**, no raw colour, radius or shadow.
- **The design system never bends to fit a screen**: no new variant, no class that overrides a state, no
  line added to it. Content (one more column, one more line) is the screen's and needs no asking. A look
  or a behaviour nothing provides is presented to the owner before any change (S11).
- **States**: loading, empty and error as the design system defines them. An error is shown next to the
  action, never in `alert()`; a list that grows loads by infinite scroll, never by page buttons (S11).
- **Text**: `product.ui_language`, sentence case, no em dash, never a text written for the team. Say what is
  missing and its consequence, not the internal state.
- **Check the render, not the type-check**: spacing, hierarchy, alignment, every state. No empty element
  or invisible placeholder. A breakpoint never hides what matters. No title hidden from sight when it
  should be read.
- **Nothing nobody asked for**: no badge, number, label, column or decoration.
- **Heavy components are lazy-loaded; server components by default** (S12).
- A control is enabled from the user's capabilities, not field by field (S6).
- A mockup goes through `pos-mockup`; a structural choice waits for the owner's go.

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: from section 8 of the Build pivot, short. -->

- Design system file, gallery, component library: <!-- fill -->
- Dark mode, mobile primitives, smallest touch target: <!-- fill -->
- Client permissions context and user helper: <!-- fill -->
- Colours and symbols reserved for one meaning: <!-- fill -->
- Icons, rich text, z-index: <!-- fill -->
