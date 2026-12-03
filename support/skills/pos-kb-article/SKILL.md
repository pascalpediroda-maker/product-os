---
name: pos-kb-article
description: >
  Write or update a help center article and keep the copy the product's AI reads in sync: read the work
  center, read the code, write as a product manager, create or update the page, capture the screenshots
  and look at them, store them privately, update and re-ingest the AI's copy, update the work center,
  report. Use every time a help article is to be created, expanded or refreshed: "write a help article
  on X", "document this feature", "update the help center for Y", "the help center is missing X", "we
  just shipped Z, document it", screenshots to add, a gap in the work center, a fix a user can see,
  "/pos-kb-article".
---

# Help center article

The help center can be **dual**: pages for people, and a short copy the product's AI assistant reads
(ingested into its search index). This skill keeps the two in sync and adds the screenshots. Skipping a
step leaves a half-broken article.

**What is yours and what is the owner's.** Run the whole pipeline on your own, the help center tool
included, without asking twice. The owner only re-categorises new pages, deletes flagged pages and
decides on the code bugs found.

"Rule n" is a collaboration rule of `pos-core`. Support pivot sections are cited by number: 8 Test
space, 9 Help center. Everything about this product (pages, bases, scripts, commands, the screenshot
space) is read in section 9; nothing is written from memory (`pos-tool-conventions` rule 5).

## Before writing

1. Read sections 9 and 8 of the Support pivot, and `writing.md` of the core rules.
2. Read `pos-tool-conventions`: its rules, then the reference of the tool section 9 names (Notion, most
   often), before the first call.
3. **Fetch the work center** page section 9 names. It says which features have no article, which
   articles are stubs, describe a former product or document something the code no longer has, and where
   the screenshots stand. Check that the feature asked for is not already covered or flagged obsolete.

Section 9 empty, or no help center yet: say so, and ask the owner where it should live before writing.

## Step 1: read the code

Read the source files first (rule 41). For each article:

1. the page or component files of the view (search for them, never assume);
2. the route and its URL parameters;
3. the API routes the view calls;
4. the data model: which tables are queried (names only);
5. any dialog, menu, sub-tab or hidden behaviour.

The architecture memory of the zone comes first (`routing.zones` for the area, section 3). For a large
feature, a read-only exploration agent may summarise it in parallel; check its claims against the files
before writing (rule 37).

**What you write must hold against a search of the code.** If it is not in the code, it does not go in
the article.

## Step 2: write

`references/article-model.md`, read in full first: the skeleton, and the known limitations to state.

- **As a product manager:** what the user sees, what they do, what the system does in response. The what
  and the why, never the how in code (no function names, no SQL, nothing that a refactor would break).
- **`product.ui_language` only,** whatever the team speaks.
- **Sentence case** for headings and button labels, or the convention of the design system memory.
- **The product's name** from section 9, never a former one. **No customer or institution name**, unless
  the owner says they agreed (rule 41). **No em dash** (rule 40).
- **Concise:** 1.5 to 3 screens. Cut filler.

## Step 3: create or update the page

Section 9 gives one row per topic: its parent page, the base that holds its articles, the name of its
title property. A new article can go into the base of the main features topic with no category. **Do not
block on the category:** the owner sets it later.

- **Create:** announce the write (`pos-tool-conventions` rule 2), then create the page with the topic's
  base as its parent. Several articles go in one call when the tool allows it. Fetch each page back
  (rule 7 of `pos-tool-conventions`).
- **A targeted edit:** fetch the page first to get the exact text to replace (real newlines), then
  replace that passage only. **A full rewrite** of a stub or an obsolete article: replace the content.
- **An obsolete page** (a former product's text, something the code no longer has, a duplicate) is never
  deleted by you: rename it with a prefix of section 9, and give the owner the list at the end.

## Step 4: capture the screenshots

**Every how-to article has at least one screenshot;** one without is not accepted.
`references/screenshots.md`, read in full, then: add the shot to the capture script, capture, open the
image and look at it, upload it. **A private store, signed links only, never a public bucket.**

## Step 5: put the image in the article

The main image goes right after the pitch callout, before the first heading. A long article takes a
second one deeper in ("Layout" or "How to"), with a clip that zooms on one element. In an existing
article, fetch it first to get the exact text to replace.

## Step 6: sync the AI's copy and re-ingest

Skip it only when section 9 says no AI reads help content. Add the matching how-to entry in the section
of the copy that section 9 names:

```markdown
### How to <action>
1. Step one with **bold key labels**
2. Step two
One-line context paragraph.
Full article: [Article title](<page link>)
```

Keep it **short and dense**: it is cut into pieces for the search index, and the link sends users to the
long form. Then announce the re-ingest in one sentence (it writes to the live index, rule 34) and run
the command of section 9. Confirm that the chunk count grew, or stayed the same when only existing
entries changed.

## Step 7: update the work center

Fetch the page to get the exact text, then edit it in place: the new articles in their tables; the
features moved from the gap analysis to done; the pages newly flagged, for the owner to clean; the code
bugs found. A bug outside the current work is filed with `pos-fix-backlog` (`Source` = `Dev session`);
a bug of the work under way is fixed in it.

## Step 8: report

Status first (rule 22), short: articles created, expanded, flagged; links to one or two for a look; what
needs the owner's hand; what remains in the gap analysis.

## When something is missing

Say it in one line, continue with what exists, invent nothing (principle 10).

| Missing | What this skill does |
|---|---|
| section 9 empty | asks the owner where the help center lives; writes nothing before |
| no work center page | writes the article, and lists in the report what the work center would have recorded |
| no capture or upload command | writes the article, captures with the session's browser tool when one is callable, and says the pipeline is missing; never a public link |
| no AI copy | skips Step 6 and says so |
| no help center tool callable | the article goes to a file in the evidence folder, and the owner is told |
