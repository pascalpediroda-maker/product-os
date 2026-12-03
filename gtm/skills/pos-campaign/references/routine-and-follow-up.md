# Routine of the day and follow-up of a campaign

> Annex of `pos-campaign`. Read in full at the opening of a campaign day, after a send, and each
> evening of follow-up.

## The routine: the deliverable of each step

1. **Opening.** The state in figures (contacts sent, bounces, human replies, first meetings obtained
   and targeted this month, verification credits left). Then the campaign of the day ALREADY ready:
   the sheet created and shared, given by its NAME as the sending tool's picker shows it; the subject;
   the full body; the follow-up settings with their dates; the follow-up texts in full.
2. **Within the hour after the send.** The sending tool ID noted, the number sent checked through its
   API, every record of the batch in the CRM, and the campaign's row created in the campaigns base
   (date, ID, sheet, sent), related to the records.
3. **During the day**, when the product prospects on LinkedIn. The profiles of the batch searched and
   checked by hand (namesakes); invitations without a note, at most 20 a day and 100 a week; the URL
   and a note "LinkedIn invitation <date>" on each record. Who validates them:
   `linkedin-prospecting.md`.
   - **The URL goes in the record's `LinkedIn` property, never only in the notes, in the same pass as
     the invitation**, from the output file of the invitation script (name to URL).
   - Deliverable ticked in the evening: the query "records whose notes mention a LinkedIn invitation,
     or with `Connected on LinkedIn` ticked, and whose `LinkedIn` property is empty" returns 0.
     Observed: dozens of records invited without their URL; with no output file, they had to be
     searched again.
4. **Evening.** The full follow-up (below); the totals on the campaign rows; **the next day's batch
   entirely ready** (sheet shared, text, follow-ups).
5. **The owner's 1:1s.** The handoff's list kept current, ranked by value, each message ready to copy
   in the record's `Ready message` property (emptied once the owner has sent it).

## Following up a campaign (the day of the send, then every evening, unasked)

Observed: the CRM of two batches not loaded, the unsubscribe list never kept, a human reply left
without a verdict; the owner had to ask for each.

- **(a) The mailbox:** every reply to the subjects of the sequence (`subject:(...) after:<date>
  -from:me`) and the bounces (`from:mailer-daemon OR subject:"Delivery Status Notification" OR
  subject:Undeliverable`). Addresses shown by a Gmail search may lose their dots (observed): the exact
  address is taken from the sending file.
- **Check which mailbox the connector reads.** It may read one that only receives copies, while the
  sending tool and the owner work in another. Sending notices, blocks and some bounces may never reach
  it: blocks and bounces are read in the sending tool's reports, never in the mail search alone. A
  filter, a label or a click in the owner's mailbox is the owner's move, and I cannot test it.
- **"No bounce" is never written on the day of a send from a single reading.** I give the time of the
  reading, the mailbox AND the sending tool, and I re-read in the evening and the next morning.
  Observed: "without any bounce" written from a search run at the very minute one arrived.
- **(b) The sending tool's reports for EACH campaign still active:** bounces, blocks, unsubscribes,
  statistics. The mailbox does not see every bounce. The tool's reply counter may undercount: the real
  replies are read in the mailbox.
- **(c) The unsubscribe list**, given to the owner ready to paste into the sending tool, with the
  reason for each address (refusal, left, bounce, absent beyond the end of the sequence), BEFORE the
  next follow-up that would reach it.
- **(d) The CRM, the same day:**

| Result | Record |
|---|---|
| bounce, or left | `Status` = `Lost/dropped`, `Contact mode` = `Do not contact` |
| refusal | `Lost/dropped`, `Do not contact` |
| refusal in the name of the organisation ("we are not interested") | all its records the same way, and all its addresses on the unsubscribe list, follow-ups of other batches included |
| unsubscribed | `Do not contact` |
| negative, not now | `Lost/dropped`, or `Cold` with a date |
| absent beyond the sequence | `Cold`, `Do not contact`, `Next step` dated at their return; removed from the sending list |
| short absence | `Next step` dated |
| positive reply | `Prospect` or `In demo`, and an interaction in the feedback base |

  An existing record never loses its `Notes`: write in `Next step`, or complete.
- **(e) Anyone an automatic reply names as the right contact** (a colleague, a team's generic address)
  enters the CRM and the next batch.
- **(f) A human reply** gets, in the same message, my decided verdict (answer or not, why) and the
  text ready to copy, also as a draft in the mailbox when Gmail is callable (never sent). The passage
  of our mail that provoked it is quoted from the mail received, never from memory. The text is
  re-read as that person would: it does not defend itself, reopen the dispute or compare experiences.
  An answer to questions also follows `pos-gtm`, `references/texts-and-documents.md`, rule 19.
- **Reported to the owner in one point:** what they have to do at the top (unsubscribes to paste, a
  reply to send, 1:1s), the rest done and said in one line.
- **The wave's handoff is updated** (`pos-handoff`) at each batch sent and each evening.
