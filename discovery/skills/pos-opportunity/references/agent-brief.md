> Annex of `pos-opportunity` (step 3), shared with `pos-prd` (Phase 1). Read in full before writing the brief of an agent. The rules common to every agent are in the core's `delegation.md`.

# The brief of a framing agent

## Which agents

| Perspective | Agent | Why this type |
|---|---|---|
| UX | `prd-ux` (from `pos-build`) | flows, moments of the journey, the design system, the surfaces (desktop, mobile) |
| Tech | `general-purpose` | needs Notion, web fetch and SQL; `prd-tech` has neither Notion nor the web |
| Voice of Customer | `prd-voc` | the feedback base, the personas document, the in-app reports, the real usage; never fabricates a verbatim |
| GTM | `prd-gtm` | business value, pricing, competitors, the owner's time, the runway |

`pos-prd` has its own table: it adds `prd-pm` and launches `prd-tech`.

## What each brief carries

**For every agent**

- The inventory table of the existing functions (step 2bis).
- The facts already verified, with `file:line`, so it starts from there without proving them again.
- The mandatory reads: memory, design system, files, the pivot sections it needs.
- The questions to settle, numbered. They state the need and suggest no shape of solution (never "two
  linked comments, a list in the hub, other"). For any screen question, the first question is the
  inventory of the existing surfaces that already do something close (a list to process, a decision, a
  merge), reused as they are before a new one is proposed. (A brief suggested comments in the margin
  and the UX agent followed, while a review screen already did list, detail, approve, adapt, reject and
  merge.)
- "You decide; you send no question back to the owner."
- Read only: no write to the code, a database or Notion. SQL is SELECT only, each query in a transaction
  that starts with `set local statement_timeout = '5s';` (rule S15 of `pos-build`). The only write allowed is its
  analysis file in the scratchpad, written once with `Write`, or through the shell when `Write` is
  refused or missing, then checked on the disk.
- The output in two parts, because an agent's report shows as it is to the owner (rule 38):
  - the full analysis, in a scratchpad file whose path the brief gives: `product.team_language`, 700
    words at most, one section per question, `file:line`, a final section "Not verified";
  - the final message: three sentences at most, in plain words, with no file name, path, identifier or
    numbered section, and not a word on its method (word count, writing tool, deviation from the
    brief).

**For UX**

- Every mockup follows `pos-mockup`: snapshots of the real pages, contrast, side-by-side comparison,
  fidelity review. The brief gives the paths of the snapshots, which the session made itself. Without
  `modules.build` that skill is missing: say it rather than draw a mockup another way.
- A decision "of the owner" read in a handoff is checked at its source before it is drawn. (A screen
  drawn from memory got the wrong icon, a tab replaced by a link, and a selector presented as a
  decision the owner had never taken.)

**For the Voice of Customer**

- The path of the core's `usage.md` rules file, to read in full before a figure.
- The allowed sources, listed explicitly. No other source (a calendar, a mailbox) unless listed. Never
  fabricated data.
- Each verbatim carries the person's name, their organisation and the link to their entry in the
  feedback base (rule 41: internal document).
- As soon as the subject touches an existing function: its real usage in production, database and
  analytics crossed (clicked then abandoned, or never seen?), source 5 of the `prd-voc` prompt.

**For GTM: the competitive watch**

- Mandatory on the function framed, as soon as a UX or a GTM agent goes. Without a GTM agent, the
  session does it itself.
- Read the competitor sheets (`<memory.dir>/gtm/competitors/` and its pricing landscape file, when
  `modules.gtm` is true), then search the web, six searches at most, for who already does this
  function. For each competitor: what it does with it, its price, what the product does more or less,
  each fact sourced (a URL or a sheet). Name apart any competitor that has no sheet yet.
- `prd-gtm` writes neither in Notion nor in the sheets. The session carries its watch into the STEAL
  section of the opportunity's page, and creates or completes the sheets as `pos-gtm` says. When
  `modules.gtm` is false, the watch stays in the opportunity's page and the missing sheets are named in
  the output.
