# When something is missing

Annex of `pos-bug-kill`. Say it in one line, continue with what exists, and never invent what the
missing piece would have brought (principle 10).

| Missing | What the bug kill does |
|---|---|
| `databases.fix_backlog` empty | a session stops at Step 1: `pos-fix-backlog` first ("Create or check the base"). One bug goes on; if it is not fixed, it goes into a handoff (`pos-fix-backlog`, "When the base is not configured") |
| the Support pivot, or a section | names it, runs the steps that do not need it, and asks the owner only what a step cannot go without (the release path, the test space) |
| no `ID prefix` in section 3 | takes it from the first entry fetched (`<prefix>-n`), and proposes the line for section 3 through `pos-fix-backlog` |
| in-app reports (section 2 says none, or is empty) | skips that part of Step 1 and says so |
| the base has no `Closed on` property | the closing date goes nowhere; `pos-fix-backlog` proposes adding it |
| `databases.crm` empty | `Customer to notify` stays empty; the people to tell are listed in the report by their account; the mail search covers only the mirror of the in-app form |
| `databases.feedback` empty | no `Source feedback`; open product decisions go to the owner in the report |
| `modules.build` false and section 7 empty | asks how a fix release ships before Step 6 (production is the owner's, rule 13), then proposes the answer for section 7 and writes it on the OK |
| `modules.build` false, or no agent of a role | the main session does the fix and says so; QA runs from Step 5; L entries stay `To fix`, noted "no Build module"; the regression test stays with the fix |
| a zone of section 3 absent from `routing.zones` | said; the area's memory is found through the index, and a correction of section 3 is proposed |
| no Gmail tool | the mailbox is not searched, and that is said; drafts are given as text |
