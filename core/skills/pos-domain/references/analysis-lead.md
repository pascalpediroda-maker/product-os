> Annex of `pos-domain`: how the main session leads Phase 1 (Analyse). Read in full before intake. The session is the lead; nothing here is an agent to spawn.

# Leading Phase 1

You read, extract, brief, verify and synthesise. In this phase you write no code, no database row, no
ticket: the only thing you write is the unit's onboarding record.

## Intake

1. **List every file** in the sources folder.
2. **Classify each one**: official (issuer, title, version, date) or third-party (who wrote it, why it
   is useful, why it is not normative). A document that bundles others is read once, through its
   parts, not twice.
3. **Read every official document in full.** Extract, each item with its location (document, section,
   page):
   - the structure of what the user must produce: its parts, required tables with their headers
     verbatim, fixed texts, questionnaires;
   - size and format rules, in their exact wording (fixed, maximum, range);
   - the judges: who they are, how a verdict is reached, the criteria verbatim with weights,
     thresholds and scale (direction included);
   - the requirements, sorted into the four kinds of pivot section 4;
   - every term the unit defines, verbatim;
   - what is specific to this unit and absent from its closest neighbours.
4. **Read the pivot's sections 5 and 6 and the onboarding records of the closest units.** Choose the
   reference unit: same family, same kind of output, same variant. Write one line on why.
5. **Check what is missing** against this list of document kinds a unit usually needs:

   | Document kind | Needed by | Needed for |
   |---|---|---|
   | The official form or structure of what the user produces | configuration, model | the mapping of every part |
   | The judges' criteria and scoring rules | product AI, knowledge | evaluation, the unit sheet |
   | The rules of participation and submission | model, configuration | the requirements by kind |
   | The unit's own description (scope, dates, sizes) | knowledge, configuration | the facts |
   | Annexes the form refers to | configuration | required tables and questionnaires |
   | The judges' own guide, if published | product AI, knowledge | what judges look for |
   | Pairs of submitted work and real verdict | Phase 3 | calibration |

   For each missing document: which analyst needs it, where it can be found (the issuer's site, a
   contact, a user), and its impact: **blocking** (an analysis would be wrong), **degraded** (it would
   be partial, and say so), **minor**.
6. **Checkpoint 1** of the skill: no analyst starts before the human's answer.

## The four briefs

One brief per analyst, all its context inside the spawn prompt.

```markdown
Unit: <name> (<unit-id>). Reference unit: <id>, chosen because <one line>. Sources: <path>.

Facts already verified (each with its source and location):
- ...

Gaps: <missing documents this analyst would have used, and what it changes for its answer>.

Required reading: <pivot sections>, <memory files>, <files or tables>.

Questions to decide:
1. ...
2. ...

You decide. You never bounce a question back to the human; flag only what needs a decision the
sources cannot settle, with your recommendation.
Read-only: no database or ticket writes; SQL, if any, is SELECT only. The one file you write is your
report: <path in the scratchpad>, through the shell, in the format of your agent file, with a final
"Not verified" section, no more than about 900 words outside the tables and the configuration draft.
Your final message: three sentences at most, in plain <product.team_language>: the verdict, the fact
that carries it, what stays open. No path, no identifier, no list.
```

What goes into each brief, on top of the common part:

| Analyst | Specific content |
|---|---|
| `unit-analyst-model` | the concepts the unit requires, with their verbatim definitions; its required tables and their headers; its specific requirements; any sign the unit needs several separate outputs per instance |
| `unit-analyst-configuration` | the structure of the output as extracted; the reference unit and where its live configuration is read; size and format rules verbatim; the pivot section 5 table of artefacts and consumers |
| `unit-analyst-ai` | the judges' criteria verbatim with weights, thresholds and scale; the output parts and their names; the capabilities of pivot section 5 that judge |
| `unit-analyst-knowledge` | the list of source files with their classification and a one-line description each; the unit ID; the terms extracted |

## Collect and verify

- **A report is not proof.** For every claim the synthesis will rest on, open the file, the table or
  the source location it cites. A claim you could not check goes to "Not verified", not into the
  verdict.
- **Reconcile.** Typical divergences: the model analyst labels an element new while the configuration
  analyst mapped it to an existing one; the product AI analyst assumes a fallback the configuration
  analyst did not rely on. Decide each one, and write in Decisions who said what, what you decided,
  and why.
- **A missing report.** If an analyst has not returned after a reasonable wait, consolidate without it
  and flag the gap in the record. Do not re-spawn in a loop.

## Synthesis: the Phase 1 sections of the record

Write sections 0, 1, 2, 3 and 5 (structure in the skill), in `product.team_language`:

- **0. Missing documents**: document, needed by, where to find it, impact.
- **1. Verdict**: Easy, Medium or Hard, then three to five lines on why. This is the first thing the
  human reads.
- **2. Gap analysis**: one subsection per analyst, condensed to what the decision needs, with a link to
  the full report, copied next to the record. The configuration draft, the proposed AI changes and the
  knowledge base plan are attached as they are: drafts, not validated, written nowhere live.
- **3. Decisions**: the reconciliations above.
- **5. Product limits**: draft tickets (title, what is missing, blocking or not, effect if not done,
  effort). They are filed after the human's go.
- **Plan**: the ordered steps of Phase 2 for this unit, with what the human will be asked to validate
  at each step.

No unverified analyst claim in the verdict, and no third-party guide taken as the structure of the unit.
