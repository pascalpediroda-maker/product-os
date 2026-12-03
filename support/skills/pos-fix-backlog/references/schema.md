# Fix backlog: the schema

The fix backlog is the shared base where a bug that is not fixed in the session that sees it is
written down, so a bug kill session can empty it one entry at a time (core principle 8, collaboration
rule 20). The Support module owns it: the `pos-fix-backlog` skill creates it in Notion when
`databases.fix_backlog` is empty and the owner says yes, and checks an existing base against this
schema (`base.md`, beside this file).

The structure is in English whatever `product.team_language` is, so skills find its properties by
name and another product can reuse it as it is. Entries are written in the team's language.

**The ID prefix belongs to the product.** Notion keeps a unique ID prefix unique across the whole
workspace, so a second product whose backlog lives in the same Notion workspace cannot take the
first one's. The prefix is chosen with the owner when the base is created, recorded in the Support
pivot, section 3 (`ID prefix`), and every entry reads `<prefix>-n`. `FIX` is only the default: with
it, entries read `FIX-1`, `FIX-2`...; a product that took `BUG` reads `BUG-1`, `BUG-2`...

A base created earlier by the core `pos-setup` skill has this same schema: nothing to migrate.

## Properties

| Property | Type | Values or rule |
|---|---|---|
| `Bug` | title | one line: what the user sees go wrong |
| `ID` | unique ID, with the product's prefix | numbered by Notion (`<prefix>-1`, `<prefix>-2`...); the prefix is recorded in Support pivot section 3, `FIX` by default; commits and messages cite `<prefix>-n` |
| `Status` | select | `To triage`, `To clarify`, `To fix`, `In progress`, `Requalified dev`, `Ready to deploy`, `Released`, `Not reproduced`, `Dropped`. These nine only |
| `Severity` | select | `Blocker`, `Major`, `Minor`, `Cosmetic`; definitions in `grid.md` |
| `Priority` | select | `P0`, `P1`, `P2`, `P3`; set only by a bug kill, when it presents the entry to the owner |
| `Area` | select | the product's own list of areas: the Support pivot, section 3 |
| `Source` | select | `User feedback`, `Support`, `Interview / demo`, `In-app feedback`, `Audit`, `E2E`, `Dev session`, `Legacy notes` |
| `Users affected` | number | how many users are known to hit it |
| `Effort` | select | `XS`, `S`, `M`, `L`; definitions in `grid.md` |
| `Reproduction` | text | the steps, the account or space used (the team's test space, never a customer's), what is expected, what happens; for an in-app report, its marker `report:<id>` |
| `Reported on` | date | when it was first reported |
| `Source feedback` | relation to the base in `databases.feedback`, two-way | only when that base is configured |
| `Customer to notify` | relation to the base in `databases.crm`, one-way | only when that base is configured |
| `Commit` | text | the commit that fixes it |
| `Version` | text | the release that ships the fix |
| `Closed on` | date | when the entry was closed: the date the fix was checked live (`Released`), or the day it went to `Dropped` or `Requalified dev`; the statistics views of the base read it |
| `Created` | created time | set by Notion |

### What each status means

| Status | Means | Set by |
|---|---|---|
| `To triage` | filed, not verified yet | whoever files it (`pos-fix-backlog`, "File an entry") |
| `To clarify` | a question only the owner can answer (the field, the customer, the product scope), once the answer was looked for in the code, the official documents, the database and the captures. The question is written in the entry's page body, after what was checked, with a recommendation; the owner answers there | a bug kill, Step 2 |
| `To fix` | verified against the deployed reference: still present, to reproduce, or taken over by ongoing work (then not taken); or lowered by the owner as minor, with their remark | a bug kill, Step 2 |
| `In progress` | a session is fixing it | the session that starts the fix |
| `Requalified dev` | effort L: a project of its own, out of the bug kill. The page body holds the analysis (what the user sees, the verified cause at `file:line`, why it is a project) and the prompt ready to paste to start the build session | a bug kill, Steps 2 and 3 |
| `Ready to deploy` | coded, tested and committed, not live yet; `Commit` is filled | the session that committed the fix |
| `Released` | live, and watched for 15 minutes; `Version` says in which release, or since when | at release, or at verification when the deployed code already fixes it |
| `Not reproduced` | a real attempt did not reproduce it | a bug kill, Step 4 only; never from reading code |
| `Dropped` | a proven "not a bug"; a proven "Don't do" (a real defect whose fix brings nothing to a user and closes no real access, or costs more in risk than it brings); a test report from the team; or nobody remembers what it was. Or the owner said never to do it. Never an entry the owner only called minor | anyone, with the reason in `Reproduction` |

### Where an entry comes from (`Source`)

| Source | When |
|---|---|
| `User feedback` | a user told the team outside the product: a mail, a call, a message |
| `Support` | a support session did not fix it at once, or a customer's mail reported it |
| `Interview / demo` | seen in an interview or a demo |
| `In-app feedback` | a report made from inside the product; the entry carries its marker `report:<id>` |
| `Audit` | an audit finding not handled at once |
| `E2E` | a red end-to-end test not fixed at once |
| `Dev session` | met by a session outside its task, or left over after a fix |
| `Legacy notes` | imported from notes that predate the base |

### Choices, and why

- **One status between `In progress` and `Released`, and no other.** A fix coded, tested and
  committed but not live is `Ready to deploy`, with `Commit` filled; `Released` comes once it is live.
  The owner added that one status on the working base, so the fixes waiting for the push can be seen
  apart from the ones still being made. Statuses are the owner's to set: an earlier "fixed, to
  release" status, invented by a session, broke the owner's filters and was removed.
- **`Closed on` is a date, set at every closing** (`Released`, `Dropped`, `Requalified dev`): the
  statistics views of the working base read it.
- **`Status` is a select, not Notion's status type.** A status property sorts its options into
  Notion's fixed groups (`To-do`, `In progress`, `Complete`), and the groups themselves can only be
  changed in Notion. `Not reproduced` and `Dropped` belong to none of them. The connector's schema
  language also takes a list of options for a select, and none for a status (read in the create
  capability's own description).
- **`Source feedback` is two-way**, so a feedback entry shows the fixes it produced. Creating it adds
  one property to the feedback base: say so before creating.
- **`Customer to notify` is one-way**, so the CRM base's schema is not changed.
- **A relation whose base is not configured is left out**, not pointed at a placeholder. It is added
  later with the connector's update capability, once the base exists.
- **Customers are carried by the relation, never written in `Bug` or `Reproduction`.** The base is
  read by every session; a name in free text travels with every copy of it.
- **The prefix is the product's, not the OS's.** One prefix per Notion workspace means one OS-wide
  prefix would fail for the second product that shares a workspace. Everything else in the schema is
  the same for every product.

## Before creating: fix the names

- **No commas in option names.** Notion's API reference: "Commas are not allowed." Check every
  option, including the product's `Area` list.
- **Names are unique regardless of case.**
- **Names are final before anything is imported.** Notion's API "does not rename existing options":
  "New names add options", and "Omitted options are removed". A rename made through the connector is
  a removal plus an addition, and the entries that carried the old option lose their value. So the
  names are settled with the owner first, then the base is created, then entries are imported.
- **The prefix is unique across the whole Notion workspace.** Propose `FIX` when the workspace holds
  no other product's fix backlog; otherwise one that belongs to this product, such as its initials or
  `BUG`. The connector offers no way to check it in advance: the create call is the check. When it
  answers 409, or that the prefix is already in use, check under the parent page that no base was
  created, then propose another prefix and create again on the owner's OK (observed 2026-10-06: a
  second product's base was refused with a 409 because the first product's backlog already used
  `FIX`).
- **The prefix is final once entries exist.** Commits and messages already written cite
  `<prefix>-n`; a later change leaves them pointing at IDs the base no longer shows.
- **An `ID` number cannot be written.** Notion's reference: "You can configure the prefix, but you
  cannot write a page's number." An import numbers entries in the order it creates them; a legacy
  identifier, if one must be kept, goes in the entry's text.

## The creation statement

The connector's create capability takes the schema as a SQL `CREATE TABLE` statement. As read in its
description on 2026-09-26, the statement looks like the one below. The tool's own description in the
session is the contract: read it first, and follow it where it differs.

```sql
CREATE TABLE (
  "Bug" TITLE,
  "ID" UNIQUE_ID PREFIX '<prefix>',
  "Status" SELECT('To triage':gray, 'To clarify':orange, 'To fix':blue, 'In progress':yellow, 'Requalified dev':purple, 'Ready to deploy':pink, 'Released':green, 'Not reproduced':brown, 'Dropped':default),
  "Severity" SELECT('Blocker':red, 'Major':orange, 'Minor':yellow, 'Cosmetic':gray),
  "Priority" SELECT('P0':red, 'P1':orange, 'P2':yellow, 'P3':gray),
  "Area" SELECT(<the product's areas, each 'Name':color>),
  "Source" SELECT('User feedback':blue, 'Support':purple, 'Interview / demo':pink, 'In-app feedback':green, 'Audit':orange, 'E2E':gray, 'Dev session':brown, 'Legacy notes':default),
  "Users affected" NUMBER,
  "Effort" SELECT('XS':green, 'S':blue, 'M':yellow, 'L':red),
  "Reproduction" RICH_TEXT,
  "Reported on" DATE,
  "Source feedback" RELATION('<feedback data source id>', DUAL 'Fix backlog'),
  "Customer to notify" RELATION('<crm data source id>'),
  "Commit" RICH_TEXT,
  "Version" RICH_TEXT,
  "Closed on" DATE,
  "Created" CREATED_TIME
)
```

`<prefix>` is the one the owner approved (`FIX` by default, for example `PREFIX 'FIX'`). Drop the
`Source feedback` line when `databases.feedback` is empty, and the `Customer to notify` line when
`databases.crm` is empty.

## How the properties read back

- In SQL, the unique ID column named `ID` reads as `"userDefined:ID"` (a property named `id` or `url`
  takes the `userDefined:` prefix), and the dates read as `"date:Reported on:start"` and
  `"date:Closed on:start"`.
- **The `ID` value depends on how it is read** (observed 2026-10-06):
  - in SQL, `"userDefined:ID"` is an integer column and gives the bare number (`152`);
  - a fetched entry page gives the full ID with its prefix (`"userDefined:ID": "FIX-152"` on a base
    with the default prefix);
  - a fetch of the base or of its data source shows the property as `auto_increment_id`, without
    its prefix.

  So the prefix of an existing base is read from a fetched entry. On a base with no entry yet, it
  cannot be read through the connector: the owner reads it in Notion, in the `ID` property's
  settings, or the first entry filed shows it.
- A relation is written as a list of page URLs (page IDs are also accepted), never as titles.
- `Reproduction` is rich text: SQL returns it lossy (mentions, links and formatting can be missing).
  Read it in rows mode, or fetch the page, before relying on it or rewriting it.

The rest of the connector's behaviour is in the `pos-tool-conventions` skill, Notion reference.

## When the base already exists

When `databases.fix_backlog` is set, nothing is created. The base is fetched and compared with this
schema and with the Support pivot's Area list, and the differences are reported (a missing property,
an option spelled differently, an area in one list and not the other). Its prefix, read from a
fetched entry, is compared with the pivot's `ID prefix`: a difference, or a pivot that does not hold
one, is reported too. Nothing changes without the owner's go, and an option that entries already
carry is never renamed through the connector.

## Sources

Read on 2026-09-26, unless marked otherwise.

- Notion API, data source properties: https://developers.notion.com/reference/property-object
  ("Commas are not allowed.", option names unique regardless of case, the unique ID prefix, one-way
  and two-way relations).
- Notion API, update data source properties: https://developers.notion.com/reference/update-data-source-properties
  ("Omitted options are removed.", "New names add options.", "The API does not rename existing
  options or change their colors.", status groups `To-do`, `In progress`, `Complete`).
- Notion MCP, supported tools: https://developers.notion.com/guides/mcp/mcp-supported-tools (the
  create database and update data source tools; data source IDs from `collection://...` tags).
- The `CREATE TABLE` syntax (`UNIQUE_ID PREFIX`, `SELECT('opt':color)`, `RELATION('id', DUAL 'name')`,
  `CREATED_TIME`, `STATUS` taking no options): the create database tool's own description, read in a
  connected session. It has no public URL; re-read it in the session before use.
- Observed in use, September 2026: renaming select options erased the values of the renamed options;
  the unique ID column read as `"userDefined:ID"` in SQL.
- Read on the working base, 2026-11-13: the nine `Status` options (`Ready to deploy` between
  `Requalified dev` and `Released`) and the `Closed on` date property.
- Observed in use, 2026-10-06: creating a second product's backlog in the same Notion workspace with
  the prefix the first product's backlog already used failed with a 409; SQL returned the `ID` as a
  bare integer, a fetched entry page returned it with its prefix, and a fetch of the base or data
  source showed the property as `auto_increment_id` without its prefix.
