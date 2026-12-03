> Annex of `pos-post-impl-checklist` (Gate 1b). Read it in full as soon as a screen is touched, before Gate 2.

# The interface gate: compare with the neighbour

"Reread the design system" is not enough: the **comparison with the neighbour** is what catches the gaps.
Incident: on a chain of linked items, a grey add button and a component mode that no other screen used, a
field of the detailed level visible in the summary view, no create button, no explanation of the links, labels
of mixed sizes. Shipped to production, then found by the owner.

The session fills this table itself, never the agent in its place:

| Element added or changed | Neighbouring screen opened (file or URL) | Same component, same variant or mode? | Gap | Aligned, or choice owned |
|---|---|---|---|---|

For each element, check **in the neighbour's code, not from memory:**

1. **The same component AND the same variant or mode.** A shared component with several modes: take the
   neighbours' mode, not the most convenient one.
2. **The same sizes and tones:** field label, add button (size, colour), spacing, help text (never the tone
   the design system reserves for placeholders).
3. **The same display level:** a field the product shows only at a deeper level of detail does not appear at a
   shallower one (section 8).
4. **A field that links two items always offers:** link an existing item, create a new one already linked, one
   line of explanation (what the link means for the user), navigation both ways. And the order follows the
   natural flow (what comes in before what goes out).
5. **Every state rendered and looked at** (never a capture sent without being looked at, rule 10): empty,
   filled, locked or validated, each level switch, an element disabled by configuration, the narrowest width.
6. **A missing function is not a fix:** adding a field, a link or a button is a structural interface choice, so
   a mockup (`pos-mockup`) and the owner's go come before the code.
7. **The same behaviour, not only the same look:** for any background job on screen, does the screen follow its
   state without a click, as its neighbours do (S13)? A still capture does not show it: check while the job
   runs.

A gap neither aligned nor justified is fixed before Gate 2.

The working table keeps the neighbour's file: it shows that the comparison was made in its code. Only the copy
in the Gate 8 report replaces it by the name of the screen or its URL, because the owner reads that one.
