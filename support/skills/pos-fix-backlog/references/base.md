# Create or check the base

Annex of `pos-fix-backlog`, with `schema.md` beside it. Read both in full before creating the base or
checking an existing one.

## When `databases.fix_backlog` is empty

**Before anything:** a Notion tool must be callable in this session (`pos-tool-conventions` rule 4). If
none is, say so and hand over to the core `pos-setup` skill, which connects Notion. Until the base exists,
a bug goes into a handoff (`pos-fix-backlog`, "When the base is not configured").

If `modules.support` is false, say that the config does not declare the Support module, and propose
`modules.support: true` in the same diff as step 6.

1. **Ask the owner, once, for:**
   - the parent page, where the other shared bases live. Without a parent, the connector creates the
     base as a private page at the workspace level, which nobody else sees;
   - the `Area` list. Propose the one in Support pivot section 3 when it is filled; otherwise ask for
     it, and suggest keeping an `Other` area;
   - the `ID` prefix. Ask whether this Notion workspace already holds another product's fix backlog.
     When it does not, propose `FIX`, the default; when it does, or the owner does not know, propose a
     prefix that belongs to this product, such as its initials or `BUG`. Say that Notion keeps the
     prefix unique across the whole workspace, and that it is final once entries exist, since commits
     and messages cite it. A prefix already in Support pivot section 3 is proposed first.
2. **Check every option name** (`Status`, `Severity`, `Priority`, `Area`, `Source`, `Effort`) against
   the schema reference, "Before creating: fix the names": no comma, unique regardless of case, and
   final. Renaming an option through the connector later erases its value on every entry that
   carries it, so the names are settled now, before the base exists and before any entry is imported.
   A name that breaks a rule is reported with a proposed replacement.
3. **Show the full schema:** the property table of the schema reference, with the prefix, the `Area`
   values and the relations that apply (`Source feedback` only when `databases.feedback` is set,
   `Customer to notify` only when `databases.crm` is set). Then: "OK, or adjust before I create it?"
4. **On the OK, announce the call:** it creates one base under the named page and, when
   `Source feedback` applies, adds one property (`Fix backlog`) to the feedback base. Read the create
   tool's own description in the session, then create the base with the statement in the schema
   reference and the approved prefix. Where the two differ, the tool's description wins.
   - **The prefix is taken** (the call answers 409, or says the prefix is already in use): another
     base in the workspace has it. Do not stop there. Fetch the parent page and check that the
     failed call created nothing: a base cannot be deleted through the connector, so a half-made one
     must be known before trying again. Tell the owner the prefix is taken in this workspace, propose
     another that belongs to this product, and on the OK create again with it.
5. **Fetch the new base.** Compare every property, type and option with the schema, and read its data
   source URL (`collection://...`) from the response. A difference is fixed now, while the base is
   still empty, then fetched again. The fetch does not show the prefix (the `ID` property reads as
   `auto_increment_id`; schema reference, "How the properties read back"): the creation that
   succeeded with the approved prefix is the evidence, and the first entry filed confirms it when its
   fetch-back reads `<prefix>-1`.
6. **Write `databases.fix_backlog`** in the config: show the diff (key, now, proposed, from where),
   and on the OK write the whole file once, strict JSON, key order and two-space indentation kept,
   then check that it parses. The core `pos-setup` skill writes the config the same way (its Step 6).
7. **Write Support pivot section 3,** below the separation line: the `ID prefix` line with the prefix
   the base was created with, and, if section 3 did not hold the Area list, the table: each area with
   the `routing.zones` key it loads, left empty where the owner has not said. Show the diff, write it
   on the OK.
8. **Commit** the config and the pivot by name (rule 28). Never push.

## When `databases.fix_backlog` is set

Create nothing.

1. Fetch the base. A base that does not resolve is reported as "configured, not reachable" (the
   signed-in account may lack access to it), never replaced.
2. Compare it with the schema reference, and its `Area` options with Support pivot section 3.
3. **Read its prefix and compare it with the pivot.** The base's schema does not show the prefix:
   find the most recent entry in SQL (highest `"userDefined:ID"`), fetch its page, and read its `ID`,
   `<prefix>-n`. Then:
   - the prefix matches the `ID prefix` of section 3: nothing to report;
   - it differs: report the mismatch. The base's prefix is the one Notion shows and the commits
     already cite, so the proposal is to correct the pivot, written on the owner's go;
   - section 3 holds no `ID prefix` (a pivot written before the line existed, or not filled):
     propose the line with the base's prefix, written on the OK;
   - the base has no entry yet: the prefix cannot be read through the connector. Say so, and when
     section 3 holds none either, ask the owner to read it in Notion (the `ID` property's settings).
4. Report each difference in one line: a missing property, a type that differs, an option spelled
   differently, an area in the base and not in the pivot, or the reverse, a prefix that differs or
   is missing from the pivot.
5. Change nothing without the owner's go. An option that entries carry is never renamed through the
   connector: the `pos-tool-conventions` Notion reference (section 4) says how a rename keeps its values.
   The base's `ID` prefix is never changed to match the pivot.
6. **`Status` options that differ from the schema's nine,** on the owner's go:
   - a missing option (`To clarify`, `Requalified dev`, `Ready to deploy` on a base created before
     them) is added by setting the full list, every current option kept and the new ones added
     (`ALTER COLUMN "Status" SET SELECT(...)`): options whose name is unchanged keep their values;
   - an option the schema no longer has (`Fixed (to release)`): first move each entry that carries it
     to `Ready to deploy` (its `Commit` stays), read back that none is left, then set the list without
     it. An option removed while entries carry it erases their status.
7. **A missing `Closed on` property** (a base created before it) is added on the owner's go, as a
   date. Entries already closed keep it empty: no backfill.
