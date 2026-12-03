# Persona avatars: the sheets

> Annex of `pos-gtm`. Read in full to create, update or calibrate a persona sheet.

**One agent, one sheet per persona.** The agent `avatar` of this plugin holds the common part: how it
reads, what it returns, what it never does. A sheet holds one persona: who they are, what vexes them,
what makes them reply, the grid questions they weigh first. The agent reads its sheet, then the review
grid, then the text, and says the persona's reaction; never a reply rate.

- **Where:** `<memory.dir>/gtm/avatars/<persona code>-<profile>.md` in the product repository, one
  line for the folder in the memory index.
- **Template:** `../../../templates/persona-avatar.md` (from this file); its header says how to fill it.
- **Which sheets:** one per persona of section 2 crossed with an adoption profile or a temperament
  that section names (early adopter, member of the majority, decisive senior, trust and compliance,
  senior expert, junior). The early adopter of a segment's persona is that segment's TARGET; the
  others are a vexation check.
- **From recorded sources only, never from imagination:** the persona sheet and the adoption profile
  (section 2), the verbatims (section 5), the feedback base, the real replies. Quotes are anonymised
  ("a peer", "another team").
- **When:** created on the owner's go, the first time a text targets a persona that has none;
  rewritten when its section 2 sheet changes.
- **Calibration before use and after any change** (sheet, grid or agent): run it on the texts whose
  real outcome is known (one that got replies, one that made a reader close, one per message type it
  will judge). An avatar that misreads them is fixed before it judges a new text.

**How to launch one:** the `avatar` agent, one launch per sheet, in parallel in the background (rule
36). The brief gives four things and nothing else: the sheet's path, the path of the review grid
(`../../marketing/copywriting/SKILL.md` from this file, its absolute path written out in full), the kind of text
(cold mail, follow-up, LinkedIn or 1:1 message, page, post), and the whole text or its path.

**How to read the reactions:** the library's `copywriting`, "How the avatars decide" (weights,
calibration, never a vote) and "Facts over the grid".

**A product that still has `.claude/agents/avatar-*.md`** (the earlier form): move what is specific to
each persona into its sheet, check that nothing is lost, recalibrate, then remove the old agents, on
the owner's go.

No avatar and no persona sheet: say so once, and review the text with the grid alone.
