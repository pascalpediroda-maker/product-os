> Annex of `pos-build`, shared with `pos-dev` (its Step 4.5) and `pos-bug-kill`. Read it in full before
> launching the first agent of a MINI or a FEATURE.

# Step 4.5: check what an agent delivered

An agent's report describes its intention, not its delivery (principle 2, rule 37). "Everything was
delivered" proves nothing. Before moving on, for each agent launched:

1. **Before it starts**, write the list of the items of its brief, one per line.

   ```
   The back-end brief contained:
   [ ] Worker pipeline: enrichment step A
   [ ] Worker pipeline: enrichment step B
   [ ] Route POST /api/<items>/[id]/activate
   [ ] Migration script for the existing rows
   ```

2. **When it returns**, open every delivered file and check every item, by a read, a search of the expected
   text, or a read of the database.

   | Item of the brief | Check |
   |---|---|
   | "the worker runs enrichment step A" | search the call of step A in the pipeline file |
   | "POST /activate inserts a job" | read the route file and find the insert |
   | "the migration creates table X" | list the tables through the database connector, or query `information_schema.tables` |
   | "the worker logs the error's cause" | search the log line in the pipeline file |

3. **An item is missing:** the phase is not complete and the next one does not start. Relaunch the agent with
   a minimal brief ("you missed X; here is what to add"), or do it yourself. An item you propose to leave out
   is asked to the owner before going on.
4. **Read the end of its detail file**: real benefit, risks and side effects, mitigation, recommendation.
   Weigh each risk against the known failure modes of section 7, in the risk card (`pos-post-impl-checklist`,
   Gate 5b). A risk the agent wrote and the session did not weigh is the session's failure. A change with no
   proven benefit is withdrawn. An agent that did more than the request: back to the minimal scope.

Incident: a back-end agent delivered a worker pipeline without two enrichment steps that were explicitly in
its brief. The lead accepted the "all delivered" report without a cross-check. The product's assistant then
answered about publications that were missing from its data.
