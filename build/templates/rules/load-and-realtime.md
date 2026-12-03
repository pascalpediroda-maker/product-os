---
paths:
  - "<components folder>/**"
  - "<pages folder>/**"
  - "<hooks folder>/**"
  - "<real-time layer folder>/**"
  - "<middleware file>"
---
# Load, triggers and real time

Short forms. Full text: S13, S14 and S17 in `saas-rules.md` of the `pos-build` plugin. Read S17 before a hook,
a subscription, an effect that reads, a link in a menu, a list or a card, or a route called per page, per
tab or per event: answer its six questions in writing before the code.

- **Live is the default; costing keeps it within the budget, never gives it up** (S13). A background job is
  followed on screen without a click. A "check again" button, a frozen bar or polling is a defect. Giving up
  live is the owner's decision.

## Client

- **A link in a menu, a list or a card** of the signed-in app prefetches on intent, never because it is
  visible.
- **Data that several people change** uses an existing channel of the shared layer, never a new one. An
  event re-reads the table that changed, not the collection.
- **No full refresh on an auth event or a tab wake-up.** Never wrap the router refresh in a transition.
- **A hidden tab is parked**; one catch-up on return.
- **An identical re-read keeps its reference**: a new array in the dependencies relaunches everything.

## Server

- **A route called per page, per tab or per event carries its own guard**: grouped per item (not per user
  and tab), capped, the same answer reused. Never a client loop without a server guard (S14).
  Hidden tabs, reconnections and wake-ups arrive in bursts: the server does not count on the client to spare it.
- **Put a figure on it**: calls per minute x database requests per call x tabs x users, against the
  connection limit below.
- **Quota, counter, seat**: checked in the database under a row lock, never counted on the client.
- **The guard ships with the pattern**: a test that fails the day someone repeats the mistake elsewhere.

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: from sections 7 and 8 of the Build pivot, short. -->

- Database connection limit, number of app instances: <!-- fill -->
- Subscription layer, job-status component, link that prefetches on intent: <!-- fill -->
- Guard tests: <!-- fill -->
- Where a full refresh is still accepted: <!-- fill -->
