---
paths:
  - "<api routes folder>/**"
  - "<api helpers folder>/**"
  - "<auth helpers folder>/**"
  - "<middleware file>"
---
# API routes

Short forms. Full text: S1 to S9 in `saas-rules.md` of the `pos-build` plugin.

- **Routes only, no server action** whose identifier comes from the build (S1).
- **Every route authenticates** with the auth helper below, a local check of the session token. Not
  signed in: 401. A public route says why in a comment (S2).
- **Never a network "get the user" call** in server code, nor in the browser (S2). The allowed
  exceptions are listed in the guard test.
- **"Could not check" is not "signed out".** The auth helper throws when the auth server cannot be
  reached: let it propagate (503). Never turn it into a 401 or a redirect to login (S2).
- **The shared route wrapper** whenever possible (S3).
- **Answers** (S4): `{ data }`; `{ error: string }` with its status; a page of a list is
  `{ items, total, offset, pageSize, hasMore }`. Status codes: the table of S4.
- **Permission that fits the act** (S6): a route that writes content asks for the editor helper, never
  for membership alone.
- **The admin client** only when row-level security cannot do the operation, with a comment that says
  why (S8).
- **Two linked writes or more: one transactional database function**, never a chain of inserts (S9).
- **Errors**: multi-step work in try/catch, logged with who and what, never the content (S5).
- A route called per page, per tab or per event: `load-and-realtime.md`.

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: one line each, as the code spells it. Section 3 and section 4 of the Build pivot hold them. -->

| What | Name and path |
|---|---|
| Auth helper (server) | <!-- fill --> |
| Error thrown when auth is unreachable | <!-- fill --> |
| Route wrapper | <!-- fill --> |
| Permission helpers, by act | <!-- fill --> |
| Guard tests | <!-- fill --> |
