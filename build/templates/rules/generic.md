---
paths:
  - "<source folder>/**"
  - "<migrations folder>/**"
  - "<workers folder>/**"
---
# All code

Short forms. Full text: the rules of the `pos-build` plugin (S, AI, T codes) and the rules of `pos-core`.

- **Read before you write**: the memory of the zone (`routing.zones`, `reading_gate.areas` of the product
  config), then the neighbouring code. A service, a worker or a pipeline is reused after reading what it
  is not for: "already deployed" is not "fit for this use".
- **Fix the cause, at the right layer.** No timer, no regex, no fix view by view to hide a symptom.
  Logic that several views share lives in one shared layer.
- **The model is generic.** No table, column, function, type or constant carries the name of one unit of
  the domain. What differs from one unit to another is data.
- **No vendor name in code that serves several providers** (AI2).
- **A field exists because something consumes it.** Configuration written by hand follows the type of
  the code that reads it.
- **Nothing sensitive in a log**: no content, no amount, no name of a person or an organisation (S10).
  The structured logger, never a bare console call (S5). No error swallowed in silence.
- **Renaming a field** that other code or a model reads: find every reader first.
- **No limit that blocks a user** without the owner's decision (S19).
- Code, names and comments are in English.

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: the logger (name, path); the folders that are never edited by hand (generated files); the registries of services and workers; the naming conventions; anything a newcomer gets wrong in this code. -->
