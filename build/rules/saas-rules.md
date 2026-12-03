# SaaS rules (S1 to S19)

Read it in full before code that touches a route, a query, the database, a screen or the load (tiers MINI and FEATURE), and before an audit. Rules keep their code everywhere. "Section N" is section N of the product's Build pivot,
`<pivots.dir>/product_build_context.md`, which holds the product's facts; a rule the product lifts is
written there, in the section concerned, with its code and the reason. "Collaboration rule N" is a rule
of `pos-core`.

| Reader | Rules |
|---|---|
| `pos-check-rls` | S7, S15, S16 |
| `pos-post-impl-checklist` | S2, S8, S10, S14, S16, S17 |
| `pos-audit` and its auditors | all of them, as the reference an audit checks against |
| `pos-mockup`, `prd-ux` | S11 |
| `db-engineer` | S7 to S10, S15, S16, S18 |
| `backend-dev` | S1 to S10, S14, S17, S19 |
| `frontend-dev` | S2, S11 to S14, S17 |
| the session, for infrastructure | S2, S8, S10, S14, S15 |

## Rules: building a multi-tenant SaaS (S)

These rules come from incidents on a product in production. They assume a web app with server routes
and a database with row-level security (RLS). On another stack, apply the equivalent and say which
rule does not apply.

**S1. The server is reached through routes only.** When the framework offers server actions whose
identifiers are derived from the build, none are used. Every deploy invalidates the identifiers held
by tabs already open: the browser posts an identifier the new server never registered, and the
button dies silently (it hit the activation path after every redeploy). A route URL survives the
deploy. Client forms call the route and read JSON.

**S2. Every route authenticates, with a local check.**
- Every route calls the auth helper named in section 3, which verifies the session token locally
  against the auth server's published keys and still refreshes the session. Not authenticated: 401.
  A route that must be public says why in a comment.
- **Never a network "get the user" call in server code.** Each one is a round trip to the auth
  server. All server traffic leaves through one IP and shares one per-IP rate-limit bucket: under page
  fan-out the auth server answers 429, the token refresh riding along fails, and users are logged out
  mid-session (incident: 200 such calls in 8 seconds). Two exceptions only: a user field absent from
  the token (creation date, confirmation date), or a revocation that must be observed at once rather
  than at token expiry. Both are enumerated in a guard test that fails on any new occurrence
  (section 3). In the browser, the network call is forbidden too (a round trip held under the
  cross-tab auth lock): use the client-side helper of section 3.
- **"Could not check" is not "signed out".** The helper returns no user only when there is no
  session or the auth server rejected it. When the auth server cannot be reached, it throws a
  distinct error: let it propagate (the route wrapper answers 503, the middleware shows a page that
  retries). Never catch it into a 401 or a redirect to the login page: that sent users with valid
  sessions back to login, tab after tab. Every database client goes through the guard of section 3,
  so that a 429 or a 5xx on the token refresh never makes the auth library delete the session cookie.

**S3. Prefer the shared route wrapper** (section 3) for consistent authentication and error logging.
A route that does not use it follows the manual pattern of S2 and S5.

**S4. Response format and status codes.**
- Success: `{ data }`, whose shape varies by endpoint. Error: `{ error: string }` with the status.
  Paginated: `{ items, total, offset, pageSize, hasMore }`.

| Code | When |
|---|---|
| 200 | success (GET, PATCH) |
| 201 | resource created (POST) |
| 400 | invalid input, missing fields |
| 401 | not authenticated |
| 403 | authenticated but not authorised (not a member, not an admin) |
| 404 | resource not found |
| 409 | conflict (duplicate, already exists) |
| 500 | server error (database failure, unexpected) |
| 503 | the auth server could not be reached (S2) |

**S5. Errors are handled and logged, never swallowed.** Multi-step operations in try/catch. The
structured logger of section 3, never a bare console error. Log the context (user, item, operation),
never the content.

**S6. One table turns a role into capabilities.** Section 4 holds it. It is enforced at three
levels: the access policies, the routes, the interface.
- Server: the helper of the capability the route needs (writing content needs the editor capability,
  an anchored comment the commenter capability, a read or a discussion message membership, members,
  settings and restore the admin capability). Same contract for all (the member's id and role, or a
  403). A guard test fails when a write route falls back to a membership check (section 4).
- Client: the permissions context of section 4, mounted once. Buttons are gated on capabilities;
  editors take their lock from the field layer, not field by field.

**S7. Tenant isolation.**
- Every query is scoped: by the tenant's id, with membership verified. Never data across tenants,
  even in an admin or debug route.
- RLS is the primary gate; application code is the second gate (defence in depth).
- A new table: its access policies first, then the code that reads it.
- Never send data from tenant A to an LLM call made for tenant B.

**S8. The admin client is the exception.** The database client that bypasses RLS (the service role)
is used only when RLS genuinely cannot do the operation (for example a cross-user insert during an
invitation), with a comment that says why. Its key never reaches client code.

**S9. Coupled writes are one transaction.** A flow that inserts into more than one coupled table
(parent and children, parent and junction tables), or replaces rows (delete then insert), is one
transactional database function, never a sequence of inserts in a route. Why: a sequence of inserts
in application code is not transactional. A creation route chained eight inserts; the fourth could
fail silently, the route still answered 200, and orphan items reached production.
- One insert: a plain route. Two or more inserts on tables linked by a foreign key: a transactional
  function, always. Two or more on independent, non-critical tables: may stay in the route, with an
  error log and a status flag.
- The function: `SECURITY DEFINER`, `SET search_path = public`, inputs validated by `RAISE EXCEPTION`
  first (Postgres rolls everything back on a raise), inserts in foreign-key order, a JSONB result
  when the route needs several ids; then `REVOKE ALL ... FROM PUBLIC, anon, authenticated` and
  `GRANT EXECUTE ... TO service_role` (S16: revoking from PUBLIC alone left a function callable). Section 6 names the product's reference example.

**S10. Customer data is confidential.**
- Private storage buckets only; file access through time-limited signed URLs.
- No customer content in logs (texts, amounts, names of people or organisations).
- No public API route (S2).
- The service-role key stays on the server.
- LLM context is sanitised per tenant (S7).

**S11. Interface states follow the design system** (section 8).
- Loading: the design system's spinner. Empty: its empty-state container. Error: an inline alert
  box. Never `alert()` or `confirm()`.
- A large or growing list loads by infinite scroll (an observer on a sentinel element, a `hasMore`
  flag), never by pagination buttons.
- **The design system never bends to fit a screen, and it governs how things are built, not what
  they contain.** Appearance and behaviour are the design system's: no new visual variant or state on
  a component of the library, no class that overrides one of its states (an "always opaque" class on
  a disabled button), no line written into the design system file to legitimise what a screen does.
  Content is the screen's: another column of a table or another line of content in a card, built
  with the design system's tokens and components, is added without asking, and a brief never tells an
  agent to stop on it. First look for a layout the existing components cover. Only a new look or a
  new behaviour that nothing existing provides (checked) changes the design system: it is presented
  to the owner (what is missing, why nothing existing fits, the proposed pattern) and the design
  system is updated after the go, never in the same commit as the screen that needed it. Why: an
  agent added an option to a shared menu component and documented it in the design system in the
  same commit as the screen that wanted it.
- **Creating or changing a component or a rule of the design system means finding the screens
  already built on the same pattern**, and migrating them or listing them in the report. A status
  component that showed live progress was built for one screen and never propagated: another screen
  of the same pattern stayed frozen on "0 of 1" for two weeks.

**S12. Performance.**
- Heavy components (rich text editors, document editors, anything over about 30 KB with complex
  dependencies) are lazy-loaded.
- Server components by default; a client directive only when hooks are genuinely needed, never on a
  layout file unless there is no other way.
- Server-only modules (file system, paths) are never imported at the top level of a shared file.

**S13. Real-time and navigation.**
- Real-time subscriptions rather than a full page refresh. A one-shot refresh is acceptable for a
  rare action (creating an item).
- Never wrap the router refresh in a transition: the interface freezes.
- Drag and drop: optimistic local state, then a debounced save.
- Navigation state lives in the URL query parameters; every link is a real navigation with history.
- **Live is the default; costing keeps it within the budget, never gives it up.** A background job
  (a build, a read, an import, an evaluation) is followed on screen without a click, through the
  job-status component and the subscription layer of section 8: a subscription only while the job
  runs, re-reads grouped, zero at rest, a hidden tab parked. A "check again" button, a frozen progress
  bar or a polling loop is a defect: a session that meets one judges it instead of describing it.
  Giving up live is put to the owner. A ratchet test that forbids live cites the owner's decision;
  without one, it is contested, not obeyed (a screen stayed frozen for two weeks behind a test that
  had fixed that renunciation without asking).

**S14. Load is costed before it ships.**
- Any mechanism that runs per page open, per tab or per element (a real-time subscription, a
  re-read, an automatic relaunch, a check) is costed before delivery: requests per trigger x triggers
  per minute x tabs x users, against the database's connection limit (section 7). Count the
  reconnections, the tab wake-ups and every change of identity of an array or object in a hook's
  dependencies.
- No client loop without a server guard (grouping, a cap per item). Incident: one item open in two
  tabs made about 2,000 requests a minute and production went down.
- For a load incident, the costing is set at RED, before any fix is proposed: the formula written,
  the inputs measured (cost of one cycle, cycles per minute read in the logs, the saturation threshold
  observed), the result in requests per minute for 1, 2, then N tabs and users. A load report
  without that line is incomplete, even when the mechanism is found. The mechanism that amplifies is
  not the cause that starts it: a cause is stated only once its trigger is measured.
- The costing is designed before the code, with the questions and patterns of S17, and goes into the
  brief of each agent, not only into the final report.

**S15. One production database: analysis is bounded.**
- Every analysis query sent through the database connector runs inside a transaction that starts with
  `set local statement_timeout` of 10 s at most:
  `begin; set local statement_timeout = '5s'; <query>; rollback;`. A cheap plan proves nothing: four
  regex queries on a table of 58 rows, with a planner cost of about 1,800, ran 25 s each while the
  production API timed out. Regex, a text cast of a JSONB column, an unbounded join and
  `generate_series` are heavy by default. A bigger analysis runs on a local export, never on the
  database. The `guard-heavy-sql` hook of this plugin refuses such a query when it is not bounded.
- No `ALTER TABLE`, `LOCK TABLE`, `TRUNCATE` or `DISABLE TRIGGER` for a test, except in a time window
  the owner chose, with the owner's go: each takes a lock on the whole table for every tenant until
  the transaction ends, and users' saves wait behind it. To neutralise a trigger in a test, use a
  transaction-local setting that the trigger function reads (`set_config('<flag>', 'on', true)`), or
  measure with the triggers active.
- A test transaction lasts a few seconds. After a series of tests, check `pg_stat_activity`: no
  session idle in transaction, no strong lock left.
- A function time measured through the connector is not the real time: the application's API layer
  has its own statement timeout, and a timeout set on a function does not extend the call in progress.
- Shared services (a document parser, a background worker): one heavy test job at a time, never
  during a deploy.

**S16. Migrations.**
- Through the connector's migration operation only. Never `CREATE TABLE` in direct SQL outside a
  migration: backup tables of customer data created that way sat exposed to the anonymous key.
- **RLS on every table, reference tables included.** "No tenant filter" does not mean "no RLS": read
  that way, dozens of tables stayed readable and writable with the publishable key for months. A
  reference table: RLS enabled, a read policy `USING (true)` for the signed-in role, no write policy
  (the server writes, and the service role bypasses RLS).
- The policies are written in the same migration as the table. When the product has an event trigger
  that enables RLS on every new table (section 6), a new table is closed to everyone but the server
  until its policies exist.
- **A `SECURITY DEFINER` function** runs with its owner's rights and bypasses RLS: either it checks its
  caller (a membership helper, `auth.uid() = <param>`), or `REVOKE ALL ... FROM PUBLIC, anon,
  authenticated` then `GRANT EXECUTE ... TO service_role`. Revoking `anon` and `authenticated`
  without `PUBLIC` changes nothing: Postgres grants EXECUTE to PUBLIC by default.
- After any DDL, read the database's security advisors.
- Before a `DROP` or an irreversible `ALTER`, list the consumers and their history
  (`git log --all --source -- <consumer>`). Without that check written down, the migration is not
  applied.
- **Every schema write, additive included, is shown to the owner before it is applied.** A new
  table or a new column: what it adds, why the existing model does not already carry it (the links
  reread in the data-model architecture file), and who will read it. It is applied on its own go,
  never on the go of a code batch. Why: a links table was applied without being shown, and it
  duplicated a path the model already carried through another table.
- **A migration that changes what exists** (GRANT or REVOKE, a policy of a table in service, a
  function the policies call, a column live code reads, a deletion) is also written with its rollback
  migration and presented on its own line of the risk card (`pos-post-impl-checklist`, Gate 5b).
- Two gestures stay the session's own, said to the owner afterwards: adding a table to the database's
  real-time publication, once the S17 questions are answered with measured figures; and removing what
  the session itself just created by mistake.
- The public-surface invariant test (section 6) stays green.

**S17. Triggers and fan-out are designed before the code.** Every default below was a defect of the
initial design, not of the implementation: none was visible on the finished screen, all became
visible with several tabs and several users (one item open in two tabs reached about 2,000 requests
a minute and production went down).

Before the code or the brief of any change that triggers requests or grows with the data (a hook, a
real-time subscription, an effect that reads, a link in a menu, a list or a card, checks, a relaunch
on tab wake-up, a list that can exceed 50 rows), answer in writing:

1. What triggers this work? A click, or also: a visible link, a tab wake-up, a reconnection, another
   user's event?
2. How many reads per trigger, and are they bounded to what changed?
3. What does the cost become with seven tabs and five users on the same item?
4. Live is the default (S13): not "do we need live?" but "how do we keep it within the budget?"
5. Which existing channel carries it? If none, why a new one?
6. Which test fails the day someone repeats the mistake elsewhere?

Triggers: what starts server work without a click.

| Pattern to avoid | Do instead | Why |
|---|---|---|
| A framework link that prefetches, in a menu, a list or a card of the signed-in app | a link that prefetches on intent (hover, focus, touch) | the framework prefetches every link that enters the screen: tens of server renders a minute for one account, invisible in development where nothing is prefetched |
| A refresh or a re-read on every auth event | refresh only when the token changed, once (debounced), visible tab only | the auth library broadcasts its sign-in event to every tab on each return to the foreground: T tabs, T server renders |
| A wake-up listener (visibility, online, focus, real-time reconnection) that re-reads everything | count each such listener as a trigger; one catch-up on return, no re-read of data read less than a minute ago | wake-up relaunches multiply by tabs x tables |
| A new array or object (same content) in the dependencies of an effect or a hook | compare the content before replacing the state; an identical re-read keeps its reference | a new array relaunched a series of checks on every reconnection |
| A hidden tab that stays connected and re-reads | a hidden tab is parked: no reconnection, no re-read, one catch-up on return | users keep five to seven tabs open all day |

Fan-out: one write, how many reads.

| Pattern to avoid | Do instead | Why |
|---|---|---|
| An event that re-reads the whole collection, or every links table | re-read only the table that changed | editing one indicator went from 25 requests to 7 |
| A pass of checks per user and per tab | one pass per item (a server-side coalescer keyed on the item, membership checked before joining a pass, a server cap) | U people on one item meant U passes |
| Subscribing to tables the item's template never writes | listen only to what the template writes | one tab opened about a hundred subscriptions, a third of them on empty tables |
| Several channels per tab, one per feature | one channel per scope (the item, the user's notifications) through the shared subscription layer of section 8 | real-time messages are events x subscribed tabs; connections count too |
| A delete listener without a filter | no new unfiltered delete listener: a delete event does not carry the filter, so any deletion wakes every tab | |
| Listening to a table without checking it is published | check the real-time publication first | the listener stays silent, with no error |

- A principle set on one screen holds for every screen of the same pattern. It is guarded by a
  ratchet test (a closed list, any addition to which fails), never by the memory of whoever codes. A
  pattern of this catalogue shipped without that test is not delivered: the guard goes in the same
  batch.
- A load fix is measured before and after with the same bench. What works in development (one tab, a
  dev server that prefetches nothing) proves nothing.

**S18. In the database, one rule per direction of a relation, without exception.** A foreign key
points to the entity that carries the MEANING of the link (a partner of this item points to the
item's partner row, never to the global organisation). When the target of a relation changes, every
column with that meaning migrates, found in the catalogue of constraints (`pg_constraint`), never in
a hand-made list, with its unique constraints, guards and scripts (duplication, snapshots). Only a
column whose meaning differs stays on the old target, with its reason written. No special case, no
two lasting columns for one fact. Why: two kinds of links were left on the old target "so as not to
break anything", and the model carried the same fact twice.

**S19. No limit blocks a user without the owner's explicit decision.** A quota per day, per item or
per user, a cap on runs, a forced delay between two actions: the only legitimate usage limit is the
plan's (its AI budget, its seats, what the customer paid for). Any other is put to the owner in
plain words, at the top of a message, before the code: what it protects and what a user who hits it
lives. It never slips into a batch, a migration or an agent's brief. Allowed without asking, because
they cost nothing to normal use: one run at a time (no duplicate), a guard against a loop, a
per-minute limit no human reaches. Why: a cap of ten runs per item per day, set by the session that
coded the feature with no link to any plan, was found only because it blocked a bench; it would have
blocked a user the day before a deadline.
