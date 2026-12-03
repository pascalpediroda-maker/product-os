---
paths:
  - "<source folder>/**"
  - "<workers folder>/**"
  - "<migrations folder>/**"
  - "<scripts folder>/**"
---
# Data access

Short forms. Full text: S6 to S10, S15, S16, S18 in `saas-rules.md` of the `pos-build` plugin.

- **Check the access policies before writing a query** (`pos-check-rls`). An empty result is often a
  policy, not missing data.
- **Every query is scoped** to its tenant, and membership is checked: row-level security first, the
  application code second. Never data across tenants, even in an admin or debug route (S7).
- **A new table: its policies first**, in the same migration, reference tables included (S7, S16).
- **The admin client** bypasses row-level security: rare, justified by a comment, server only (S8).
- **Coupled writes are one transaction** (S9):

| Writes | How |
|---|---|
| 1 insert | plain route |
| 2 or more on tables linked by a foreign key | one transactional function, always |
| 2 or more on independent, non-critical tables | may stay in the route, with an error log and a status flag |
| delete then insert (replace) | one transactional function, always |

- **Migrations** through the connector's migration operation only. Every schema write, additive
  included, is shown to the owner and waits for its own go (S16). A column removed: list its readers and
  their git history first.
- **Analysis on the database is bounded**: `set local statement_timeout`, 10 s at most (S15). No test that
  locks a table outside a window the owner chose.
- **A foreign key points to the entity that carries the meaning** of the link (S18).
- **Files**: private bucket, link with an expiry (S10). A column name is read in the schema, never guessed.
- **Nothing of tenant A in a model call for tenant B** (S7).

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: from sections 3 to 6 of the Build pivot, short. -->

- Server client, browser client, admin client: <!-- fill: name and path -->
- Membership helpers of the policies, by tenant level: <!-- fill -->
- Tables scoped to each level, reference tables: <!-- fill, or point to section 4 -->
- The file that turns a role into capabilities: <!-- fill -->
- Traps of this schema (identity, status values, soft delete): <!-- fill, or point to section 5 -->
- Buckets that are public on purpose, with no customer data: <!-- fill, or "none" -->
