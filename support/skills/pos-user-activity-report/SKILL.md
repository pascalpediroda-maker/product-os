---
name: pos-user-activity-report
description: >
  Read the real usage of the product: one named person or customer ("how does X use it", "did X try
  Y?"), or the latest sign-ups. Crosses the product's database, the analytics timeline and what people
  said to the product's AI assistant, gives each sign-up an engagement cohort, writes the feedback
  entry and creates or updates the CRM record. Tables and events come from the Support pivot. Run by
  the owner, never on a loop. Use when someone says "activity report", "who signed up this week", "the
  latest sign-ups", "how are the new users doing", "analyse the usage of X", "has X tried Y",
  "/pos-user-activity-report".
---

# User activity report

A product people sign up to alone has nobody in the loop. Without this report, the owner does not know
**who** signed up, **where** they are, or **what to do** (follow up, cover the unit they explored, mark
them lost). It turns the product's tracking into one clear point, a trace in the feedback base and an
up-to-date CRM record. The owner runs it when they want to take stock.

"Rule n" is a collaboration rule of `pos-core`. Sections of the Support pivot,
`<pivots.dir>/product_support_context.md`, are cited by number: 4 The team, 10 Activity.

## Input

- **A window:** "the last 7 days", "since Monday", "the last 20 sign-ups", an email domain. Without one,
  the default window of section 10.
- **A named person or customer:** `references/one-person.md`, read in full before any query. It replaces
  steps 1, 3 and 5 of the pipeline.

## Read first

1. **The product config:** `databases.*`, `analytics.*`, `pivots.dir`, `product.team_language`.
2. **The Support pivot,** sections 10 and 4. Section 10 empty: say so, list what it must hold, and stop.
   Never guess a table or an event name.
3. **`usage.md` of the core rules** (rule 49), before reading a figure; the stages of the user's work in
   the GTM pivot (`<pivots.dir>/product_gtm_context.md`, section 1); the list of what the product does,
   when the memory index names one. No GTM pivot, or section 1 empty: say so, and give no rate of use.
4. **The analytics memory and the database traps** the memory index names.
5. **`pos-tool-conventions`:** its rules, then the database, analytics and Notion references, before the
   first call of each.
6. **The schemas of the feedback base and the CRM:** `pos-core`, `skills/pos-setup/references/bases/`
   (`feedback.md`, `crm.md`). Property names are the OS's, in English.

## Sources

Every query is a SELECT, announced first (rule 34), within the limits the product sets for production
queries.

| Source | What | Where it is named |
|---|---|---|
| Accounts | the sign-ups: ID, email, created, confirmed | section 10, Accounts |
| Server event log | the server-side funnel: action, details, date, space, user | section 10, Server event log |
| Sessions | start, last heartbeat, end, duration, entry page, referrer, source. A column section 10 marks as empty (device, place) is read in the analytics. The duration is the time a tab stayed open, not working time | section 10, Sessions |
| Profile | who the person is | section 10, Profile |
| Analytics | the timeline per user, with event properties. The views opened inside an item are often only in the page location | `analytics.project_id`, by the join key, never by email (a lookup by email can answer "not found" for a user who exists). Output too long: a file, read by script |
| Assistant conversations | what the user said to the product's AI assistant, **and what it answered** | section 10. Only when there are some |
| Functions used | which functions, stage by stage, each read by its own marker, with its traps (a marker shared with another function; a row that only means a page was opened) | section 10, Function use |
| Failed jobs and requests | an import or a run that failed, a unit someone asked for that is not covered | section 10, Failed jobs and requests |
| Server logs | the course of a session, when needed | section 10, or the logs memory. Only when there are some |

Join every source on the **join key** of section 10, and check its traps there. Check the schema before
any unusual query: wrong column names are the most common error.

## Cohorts

The default ones, unless section 10 sets its own, in the **event roles** of section 10:

| Cohort | Definition |
|---|---|
| **Never engaged** | sign-up confirmed, no "first exploration of a unit", more than 7 days since sign-up |
| **Explorer stuck** | at least one "first exploration of a unit", not Committed, more than 21 days since the last session |
| **Uncovered interested** | at least one exploration of a unit **the product does not cover yet**, with intent (a long view, a click on a call to action, a return visit), and no covered unit used |
| **Committed** | emitted "activation" |
| **Habit user** | at least 3 "session start" in 14 days |
| **Power user** | at least 5 "deep usage" events, or one deep run, in 30 days (often absent from early tracking) |
| **At risk** | Engaged or Committed, more than 21 days since the last session |

Just signed up, no signal yet: **Fresh, too early**. Do not force a cohort; say so.

## Pipeline

1. **List the sign-ups** of the window: ID, email, created, confirmed. Leave out the team (section 4).
2. **For each user, cross:**
   - the server event log: which actions, when, so where they stopped. Sign-up started and never
     confirmed: **a suspected mail delivery problem**, grouped by email domain. Confirmed, no space:
     stopped at onboarding. A space, no activation: not activated. Section 10 says what each step means;
   - the sessions: how many, total duration, entry page, source; device and country from the analytics
     when the table leaves them empty;
   - the profile, the analytics timeline (which units, with what intent), the functions used, each placed
     in its stage of the chain of work, and the assistant conversations.
3. **Assign the cohort.**
4. **Infer the persona** from the role or profile, among the feedback base's options; otherwise empty.
5. **Write one feedback entry per notable user.** The "Fresh, too early" users with no signal go in one
   line of the summary.
6. **Create or update their CRM record.**
7. **A unit asked for and not covered:** look it up yourself (rule 5 below) before proposing anything.
8. **Write the summary for the owner.**

## The feedback entry

Base `databases.feedback`. Empty: say it is not configured, give the entries in the report, and offer
`pos-setup`. Announce the write, create the page with the data source as its parent, fetch it back
(`pos-tool-conventions` rule 7).

```
Name     : "<name, or email> (<organisation if known>) (self-onboarding)"
Type     : "self-onboarding"
Persona  : one of the base's options when it can be identified, otherwise empty
Date     : the sign-up date, YYYY-MM-DD
Tags     : ["Onboarding"] (+ "Usage" when there is real activity)
Verbatim : the most telling thing said to the assistant (200 characters at most), otherwise empty
```

Body: **Profile** (role, organisation, professional ID if any, country, entry page and source).
**Funnel** (where they are or stopped, with timestamps and their timezone). **Stage and path.**
**Cohort,** and why. **Mail delivery,** flagged when a sign-up on an institutional domain was started and
never confirmed. **What they said to the assistant,** or "No conversation with the assistant".
**Action** (the CRM record).

## The CRM record

Base `databases.crm`; writing it is tracking, so it needs no go (rule 16). Empty: the action is only
suggested in the entry's body. For each notable user:

- search the contact first (email, name, organisation); it exists: update it; otherwise create it;
- `Name`, `Org`, `Email`, `Status` (`In trial`, `Active` or `Lost/dropped`, from the cohort), `Source`
  (`Inbound` for a self-onboarding), `Motion` (the product's inbound one), `Persona`, `Contact mode`
  (`1:1 owner` by default: a sign-up never enters an automatic sequence), `Last touch` (the sign-up or
  the last activity), `Next step`, `Notes`. A value the base already holds and the data does not
  contradict stays;
- link the feedback entry through `Interactions`.

Tell the owner afterwards, with the link. A message to send still waits for their validation (rule 48).

## Output (10 to 15 lines)

In `product.team_language`, status first (rule 22). A named person: `references/one-person.md`, point 4.
Sign-ups:

- **N sign-ups** in the window, by cohort and by stage of the chain of work.
- **The 2 or 3 users to act on first** (Uncovered interested: cover their unit; Committed: build on it;
  a suspected mail delivery problem on an institutional domain).
- **Mail delivery,** in total: sign-ups started and never confirmed, by domain.
- **Links** to the feedback entries and CRM records.

## Rules

1. **Never invent** a quote, a cohort or an action the data does not support.
2. **Client events can be missing** (fired only in production, dropped by ad blockers). An empty timeline
   is not inactivity: rely on the database, and cross two sources before writing a fact.
3. **The entry, the record and the report are internal: they keep the names** (rule 41). A user who
   matches a known contact is said, and their record is updated.
4. **Stages nest inside each other: say the highest one reached,** never the list of what depends on it.
   When the functions of a stage only exist inside an item, "no item created" says it all; "no item, no
   evaluation, no export" mixes the levels. Say each user's stage and path, and read a rate of use only
   against those who reached the stage (rule 49).
5. **A unit the product does not cover is found by you, never by asking the user for its documents.**
   Look in the product's own base first (and its last sync date), then in the official sources
   section 10 names. The report says which case it is: in the base; published but not in the base; or
   not published at all.
6. **Read the assistant's answers, not only the questions.** A defect seen in the thread (a file it
   refuses to read, a rating that flips, the wrong unit quoted) is filed in the same turn
   (`pos-fix-backlog`, `Source` = `Dev session`, linked by `Source feedback`).
7. **Don't flood the base:** one page per notable user.

## How it fits

`pos-support` sends every question about usage here, and rebuilds one user's journey itself only to
understand a bug. The Discovery module reads the entries this skill writes, and its voice of the
customer uses the sources above.
