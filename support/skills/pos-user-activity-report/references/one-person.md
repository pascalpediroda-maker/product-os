# The usage of a named person

Annex of `pos-user-activity-report`. Read it in full as soon as the owner names a person or a customer
("how does X use it", "did X try Y?", "how is it going for X"). It replaces steps 1, 3 and 5 of the
pipeline. The sources, the rules and the CRM record of `SKILL.md` stay the same.

Observed: a session analysed a customer's usage without this skill, which could only treat the latest
sign-ups at the time.

1. **What is already known, before any query:** their CRM record, their feedback entries, the handoff
   of their subject if there is one, their recent mails when a mail tool is callable. What they are
   preparing, their deadline, whether they delivered.
2. **Find them in the database** by their email (accounts table, section 10), with their space and their
   items. Read only. Period: since the fact the owner mentions (a release, a mail, a call), otherwise
   their whole history.
3. **Their journey,** from the sources of the table in `SKILL.md`. The function the owner names is read
   in full, not only counted: each run (finished, failed, cancelled), its results, what is missing from
   them, the file it worked on, and what the person changed between two versions.
4. **The answer** (rules 22 and 24): first the owner's question ("did they try it?": yes or no, how many
   times, when last), then what the person got out of it, then what got in their way. A difference in
   score is compared with the difference between two runs on the same file before it is called progress.
5. **The follow-up:** their feedback entry and their CRM record are completed (a new feedback entry only
   if there is none). Each defect found is searched in the fix backlog, then completed or created
   (`pos-fix-backlog`, "File an entry"). No cohort to assign.
