# Article model

Annex of `pos-kb-article`, Step 2. Read it in full before writing or rewriting an article.

## Article skeleton

Every article follows this structure, adapted to the topic:

```
<callout icon="🎯" color="gray_background">
One-sentence pitch: what this feature is, why it matters.
</callout>

<the main screenshot, placed as section 9 says>

## Where to find it

The direct route and the navigation entry. One short paragraph.

## Layout / Sections / Sub-tabs (whichever applies)

A table or a short list of the panels, tabs or sub-views, with what each one holds.
For tab-based views, a table:
| Tab | What it holds |

## How to do common things

Step by step for the 3 to 6 most common actions. Numbered lists.
This is the meat of the article: most readers come for "how do I X?".

## Tips

3 to 6 bullets of good practice and gotchas. For example:
- **Start with X.** Why.
- **Watch out for Y.** Why.

## Related articles

3 to 5 links to other help articles.
```

Write in the tool's own markup (for Notion, its markdown dialect with real newlines, never a literal
`\n`: the `pos-tool-conventions` Notion reference). Tables with `| col | col |`; callouts as
`<callout icon="..." color="..._background">...</callout>`.

## Known limitations

Section 9 lists the limitations an article must state when it touches the feature (for example a
button disabled until a field is filled, a check that covers the narrative but not the budget, a choice
that cannot be changed after creation, a view that lives inside another as a sub-tab). State them as
current limitations, until the list changes. Check each one in the code
before an article repeats it, then correct or remove its line.
