# Data and client spaces

Read it before touching a client's data or a test space. Rules keep their number everywhere; the index is `collaboration.md`.

**32. A client's space is read-only: select, never drive.**

**Why.** To produce captures, a session pointed browser automation at a client's project space with
the owner's session. Only the owner's missing membership stopped it. "Unacceptable, for you and for
every session." The data was confidential and under agreement; a single write in the wrong place is
visible to the client at once.

**How to apply.**
- On a client's data, the only action allowed without asking is a read query. Browser automation,
  scripts, writes, adding a member, re-running a job: ask first, in an explicit question that waits for
  the answer, never in a sentence slipped between tool calls.
- In doubt about who owns a space, check its membership before acting.
- To illustrate or test, use the owner's test space, named in the product's `CLAUDE.md`.
- Exception: data that a bug of the product wrote without anyone asking is removed without asking.
  Check its current state first, check that nothing the user did depends on it, remove it through
  the same write the product uses (a soft delete if that is what the product does), and report it.
  This does not cover correcting the client's content, re-running a job or navigating their space.

**33. Test on a dedicated copy, never on reference or real imported data.**

**Why.** Sessions ran writing tests (typing, links, validations) on items imported from real
documents that serve as references. An editor bug damaged their formatting, and they had to be
restored from version history. One of them was even named as "the test item" in an automated test.

**How to apply.**
- Before any test that writes, check that the item is not a reference or an import.
- Use the designated test copy. If you need another one, duplicate through the product's duplication
  script (new identifiers, no link to an import).
- If a test touched a reference item, restore the prior state and say so.

**34. Say what a command does and on which data, before running it.**

**Why.** While the owner and the session discussed a partner's document, the session ran an
unannounced call to a stateless parsing service on that document. From the owner's side it looked
like a change to the partner's space, and the owner blocked it: "You don't explain what you do, so I
imagine, and I block." The block came from ambiguity, not from a ban on acting.

**How to apply.**
- One sentence before the call: what it does, on which data, read or write. ("I send the file to the
  parsing service; no database write.")
- This applies to harmless commands that look like writes.
- Don't conclude "do nothing in the product". The rule is to announce, not to abstain.
