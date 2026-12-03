# Rebuild a user's journey

Annex of `pos-support`, also read by `pos-bug-kill`. Read it in full as soon as the signal touches a
real user's journey (sign-up, onboarding, invitation, "they did X", a user lost, engagement), after
`usage.md` of the core rules, section 10 of the Support pivot and the analytics memory.

Cross **three sources**, and cite the source of each fact:

1. **Analytics** (`pos-tool-conventions`, Amplitude reference when that is the provider): the user's
   timeline with event properties, project `analytics.project_id`, the user identified by the join key
   of section 10, never by email. It gives the exact URLs (page location, the redirect parameter, the
   referrer), the clicks, the client events. A large output is summarised by script: the SDK's
   automatic events dropped, sorted by time.
2. **The server event log and the sessions** (section 10): sign-in, confirmation, space created (with
   or without an invitation), invitation sent.
3. **The business tables:** the current state (members, projects, what they follow).

**Limit:** client events may fire only in production, and ad blockers drop them (section 10). An empty
timeline is not inactivity.

What is written next:

- "Never an absence from a count of zero" (`pos-support`, "What you may state") applies to each fact.
- A data fix is never delivered without the path that follows: where the user lands, how they switch,
  which message to send.
