# Campaign plan: sending strategy, sequence, segment, mails

> Annex of `pos-gtm`. Read in full as soon as the owner asks for a campaign, a sequence, mails, a
> segment or a sending plan, together with `facts-and-promises.md`. Writing the mails and sending are
> then `pos-campaign`.

**Before starting: section 12, "Channels open today".** When more recent than the steps below or than
a plan, that decision wins.

No quick answer replaces these steps, and no mail is written before the eight are done: every send
must pay off. Retouching drafts on the fly is forbidden: the reasoning is redone.

1. **Real material**, read only (agents in parallel allowed, rule 36: a three-sentence report, the
   detail in a scratchpad file).
   - (a) **The contact pool cut into ACCOUNTS** (the pool the appendix names): usable, by
     relationship temperature, role, country, freshness. Removed: anyone already in the CRM whatever
     their `Contact mode`, and anyone the exclusion rules of the sending strategy page rule out.
     - The CRM holds the person (`Email`, `LinkedIn`, `Connected on LinkedIn`, `Status`,
       `Contact mode`: `1:1 owner`, `Sequence`, `Do not contact`; CRM schema of `pos-setup`). The
       campaigns base holds one row per send (date, sending tool ID, sheet, sent, opens, clicks,
       replies read in the mailbox, bounces), related to the people of the CRM.
     - **The target pool lives IN the CRM**, never in session files (observed: a person could not be
       found, the pool being in temporary files): `Status` = `Lead`, a note "pool loaded on <date>,
       not contacted yet", `Last touch` empty until someone writes to them, the `Contact mode` the
       owner decided per persona (`1:1 owner` for decision-makers, `Sequence` for the others).
     - At each follow-up point, each result updates its record, as `pos-campaign` says
       (`references/routine-and-follow-up.md`, point d), no reply stays `Lead`, and the totals go on
       the campaign's row.
   - (b) **The customer's voice:** EXACT quotes, source, status (quotable anonymised, 1:1 only,
     internal).
   - (c) **Defensible promises:** each one = proof + limit + level.
   - (d) **Signals** (step 4).
2. **Earlier decisions re-checked against the facts.** One older than three weeks, or older than new
   insights or a release, is checked against the live site (pricing and product pages read on the
   web, not memory). If the owner questions it: "what still holds, what moved". Observed: an offer
   held as fixed while the live pricing page showed another.
3. **Cut:** relationship temperature, then role (the pain), then whether the product covers what the
   account needs, then calendar. Batches under 50, one or two contacts per organisation, one variable
   tested per batch. Say WHY each cut, and what is set aside.
4. **Signals:** fit (static), calendar (public dates, with how reliable the source is), engagement
   (ours). A signal chooses WHO and WHEN; never "I saw that you..." in a mail.
5. **Messages:** one mail = one idea (one pain in their words, one value, one defensible proof, a
   complete copywriting structure, one call to action). Structures differ from one mail to the next;
   each mail stands on its own.
6. **Figures:** expected rates per batch WITH how they are derived (the library's benchmarks, history,
   the product's funnel), and checkpoints set BEFORE sending. Hypotheses, never facts. The avatars
   criticise a text (an objection, a likely answer); they never produce a rate.
7. **Delivered in the shared base**, under the campaigns page, as an annex of the master plan (posture
   rule 0), with tables "Decisions taken" and "To decide", and the link in the reply. Never a temp
   folder or the scratchpad.
8. **A dated calendar** (who does what, day by day). What does not block is settled while sending.
