# The sending tool, addresses, records

> Annex of `pos-campaign`. Read in full before creating a sheet, a campaign or a follow-up in the
> sending tool, verifying addresses, or loading records into the CRM. The step-by-step of the
> follow-ups is in the sequence texts (GTM pivot, appendix).

## Settings of a send

- **Follow-ups:** set when mail 1 is created, "if no reply". The delays are computed for each batch so
  that no stage falls on a weekend or a public holiday. The recipient count the tool shows is checked
  against the batch.
- **Addresses:** every batch goes through the verification tools the appendix names, in their order,
  before sending. Catch-all addresses go, noted in their record.
- **The personalised first line** is never empty in a sending sheet: it is filled, or the contact
  leaves the batch.

**When the tool is GMass (observed):** stages 1 and 2 of the follow-ups carry mails 2 and 3, "If No
Reply", in "Send text above original". Each stage counts from the original send. The "To" field must
show `<N>-recipients-…@gmass.co` with the right N. A follow-up appears in the API only once it has left
(`autoFollowups: []` before). The API at `https://api.gmass.co/api/` serves campaigns
(`/campaigns`) and reports (`/reports/<id>/bounces`, `/blocks`, `/unsubscribes`).

## Records and scripts

- **Records** are created in batches of at most 35 per call (observed with Notion). When Notion's
  hourly SQL quota is spent, page creation and search still work.
- **Worth scripting** (in the repository, it deploys nothing): loading a sending file into the CRM with
  its campaign row; preparing a batch from the pool (selection, first line, verification, sheet); the
  evening follow-up (mailbox and reports to the CRM, the unsubscribe list).
