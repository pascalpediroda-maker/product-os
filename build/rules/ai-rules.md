# AI rules (AI1 to AI18)

Read it in full, the change protocol first (AI13), before any change to the product's AI agents, and before a bench. Rules keep their code everywhere. "Section N" is section N of the product's Build pivot,
`<pivots.dir>/product_build_context.md`, which holds the product's facts; a rule the product lifts is
written there, in the section concerned, with its code and the reason. "Collaboration rule N" is a rule
of `pos-core`.

| Reader | Rules |
|---|---|
| `ai-engineer`, `audit-ai` | all of them |
| `backend-dev` | all of them when it touches an LLM call |
| the session that designs a dialogue with the person | AI13, AI14, AI18 |
| the session that launches a bench | AI13, AI16, AI17, then "Running a bench" below |

## Rules: engineering the product's AI (AI)

They apply when `product.ai_agents` is true. Section 9 holds the product's facts.

**AI1. Every LLM call on user data goes through the abstraction.** Section 9 names the abstraction
and the resolver that picks the provider per tenant (a tenant may bring its own key). Never import a
vendor SDK or call a vendor API outside its provider class. A new capability (tools, streaming, a
reasoning setting) is added to the shared options interface and implemented in every provider.
Exception: a surface that processes only public data may call a provider directly; such surfaces are
listed in section 9. Before calling a surface an "own-key gap", check that list.

**AI2. No vendor name in shared code.** Not in the function names, variables, types or error messages
of a layer that serves several providers. Allowed: inside the provider class, metadata strings, constants
scoped to one provider, a comment that documents a quirk. It is a naming convention of shared code only:
a prompt, an output or a screen may name a provider or a model. Test: would the name still make sense if the tenant ran on
another provider?

**AI3. Temperature by family. This table rules; any other statement yields to it.**

| Family | Temperature | Why |
|---|---|---|
| factual, extraction (any agent that produces a ground truth, an audit, an import) | 0.30 at most, 0.20 by default | determinism on facts |
| drafting, generative (text the user will read and edit) | 0.5 | clamping generation degrades the writing |
| creative (divergence wanted) | up to 0.7, bounded by explicit grounding | |

Why: a file that said both "writers at 0.30 at most" and "0.30 to 0.50", and a compliance gate at
0.3 for all, led to every generator being lowered to the same value by one mass update. Nobody could
date it: the agents table had no versioning. Section 9 maps the product's agent families to these
rows.

**AI4. Grounding.** A factual agent receives its source content explicitly in the user prompt, never
"recall it". It receives a JSON schema or a strict structure when its output is parsed downstream. Its
system prompt says, concretely, "if a value is not in the source, return null or an empty array; do
not infer". An agent that produces a list cites the source location of each item. Anti-hallucination
forbids fabricated facts, not drafting latitude: a drafting agent keeps its freedom to phrase,
structure and propose angles. Base snippet, to adapt:

```
ANTI-HALLUCINATION GUARDRAILS:
- Use ONLY data provided in the context. Do NOT invent statistics, references, names, or capabilities.
- If data is insufficient for a section, state what is missing rather than fabricating content.
- Quantitative claims MUST be traceable to the input data or flagged as needing verification.
- Do NOT cite sources not present in the provided library.
```

For a generative agent, keep the first two lines and drop what constrains the writing.

**AI5. Malformed JSON is fixed with an output example, never a retry loop.** A JSON agent that
intermittently returns invalid JSON gets a concrete, fully escaped, valid output example in its
prompt, mirroring the agents that already carry one. No ad-hoc retry loop in the agent runner: it is
the wrong layer, it widens the blast radius and masks the fix. A bounded exception (one more ask in a
long pipeline where one malformed answer in dozens is random, then a loud failure, every attempt
logged without content) is recorded in section 9 and never replaces the example. An agent running
inside a parallel batch aborts the whole batch with one malformed output: harden it promptly, never
swallow the error.

**AI6. Forcing a tool call.** A prompt alone does not make a model call a tool first: an agent told
"never invent, call the search first" still produced invented results without calling it. When an
intent requires a tool, force the tool on round 1 only, then let the model choose (`auto`) from
round 2 so it composes the answer from the tool's results. Never force on a greeting, never on every
round, never a post-hoc "retry if no tool was called". **Never force a tool on a reasoning model:** it
writes its reasoning as a malformed tool call, at about thirty times the latency. Providers spell it
differently (`required`, `{ type: "any" }`); check that the abstraction supports the form before
using it.
One exception to round 1 only: a turn whose answer IS the tool call (an interview the model leads
through a tool, a writer that only submits its text).

**AI7. Tool loops that are persisted.** An assistant message that carries tool calls keeps
`content: null`, never an empty string. A provider silently drops an assistant message with empty
content and tool calls; the next tool message then follows the system message and the API rejects
the request (message order error). No intermediate layer converts null to an empty string.

**AI8. Output token cap.** Not sent by default: a cap truncates JSON or cuts text mid-sentence. Set it
only for short, predictable agents (a classification, a single field) or a benchmark that must stop
early. Cost is observed through usage tracking, not capped. Exception: a provider whose default cap,
when none is sent, is low (8,192 tokens) gets the model's real maximum set explicitly. A thinking
model can spend that budget before writing: on extraction, disable thinking with the smallest value
the model accepts (an alias may refuse zero). A truncated answer fails loud (finish reason "max
tokens" raises an error) and nothing partial is written.

**AI9. Model aliases move.** What an alias ending in `-latest` designates can be re-pointed by the
vendor without notice. Pin a dated version where behaviour must be stable. Read what an alias
designates from the vendor's model list, never from memory.

**AI10. Long calls under concurrency** use a fresh connection (no keep-alive) and an abort signal
with a timeout, so a dropped connection gives a clean timeout instead of a vague fetch failure.

**AI11. Diagnose a provider error from the server log line** that carries the provider's status and
body (logged long enough to read), never from the message shown to the user: a friendly message
replaced the raw one and named the wrong provider for two weeks.

**AI12. Compliance of every agent.**
- User-facing output in `product.ui_language`, declared in the prompt.
- The output format declared: HTML (the format, examples, sanitisation: no script, no inline
  JavaScript), JSON (a schema or an example, and validation downstream), markdown (the heading
  hierarchy).
- No customer or institution name, no internal data (tenant ids, slugs, table names) in user-facing
  content.
- Missing input is stated ("the source does not contain X"), never invented.
- The compliance query of section 9 runs after every agent insert or update; its temperature gate is
  calibrated per family (AI3). A gate that contradicts the rule it enforces is worse than none.

**AI13. The change protocol.** Any change to a prompt, a tool definition, a tool executor, a stream
route (intent, tool choice, loop), the LLM abstraction, the agent registry or a pipeline of agents
follows it, without exception.
1. **Read before editing:** these AI rules, section 9, and the current version in full (select the
   stored prompt, read the file). Identify which assistant the change concerns (section 9 lists the
   product's assistants and their zones): a change made to the wrong one breaks the wrong AI.
2. **The AI engineer role does the change,** even a small tuning. The lead does not edit these zones
   unless the owner explicitly accepts the shortcut (a clear revert).
3. **Verify each delivery:** open the files and rows actually changed and check them item by item
   against the brief.
4. **Never test on the live row.** A prompt stored in a database that local and production share is
   live the moment it changes. Put a copy under another key that production never resolves, select
   it locally only (section 9 says how), run the local QA on the copy, push on the owner's go, then
   promote byte for byte after a full snapshot of the live value, and deactivate the copy. Every brief
   carries the line "LIVE <row> FORBIDDEN; only <copy> may change".
5. **A bench before and after,** several runs, with a judge per item rather than a string match
   (collaboration rule 9). Its cases come from the whole history of the subject (the fix backlog,
   handoffs, real conversations): each incident ends in a case, or in a written reason for not having
   one. Before any paid run, read the input each case actually sends and check that it tests what the
   measure must decide; a case that cannot leaves the bench before any spend (two paid runs out of six
   measured nothing: the item chosen sent only its code, name and description).
6. **A full snapshot before any update of a stored prompt:** the complete text, not its length. A
   rollback delivered truncated made a revert impossible.

**AI14. Anti-patterns, forbidden.**

| Anti-pattern | Why |
|---|---|
| Detecting intent by keyword matching on the user's message | false positives and negatives; breaks the intent the request already carries |
| Forcing a tool unconditionally, by view | breaks conversations (the assistant can no longer ask a clarifying question) |
| Prompt bloat: stacking "NEVER fabricate X" sections | models ignore repeated instructions; the fix is a tool that rejects, not a prompt rule |
| String magic on the user's message (`if message.includes('[MARKER]')`) | couples interface and route through text; use the request's intent field |
| Renaming a field of a tool response without tracing its consumers | breaks downstream agents and code; search the field name everywhere first |
| Editing a prompt without reading its current version in full | adds a section that duplicates or contradicts what is there |
| Applying a change meant for one assistant to another | distinct architectures; the wrong AI breaks |
| Forcing a tool by name without checking that the abstraction supports that form | providers expect a precise format |
| Editing a stored prompt without a full rollback snapshot | no version history on the database side |
| A global regex guard to catch one agent's fabrication | over-reaching (threatens tuned flows, false positives) and covers one format only; fix the prompt and ground through a tool |
| Asking the model to compose an identifier from several sources | the tool returns a pre-formatted field (a link, an internal URL) |
| Leaving to the prompt what a tool can enforce | the tool rejects invalid input explicitly (hallucinated ids), and the model corrects |
| Deciding in a route a setting the agent registry carries (model, temperature, tools of an agent) | two sources for one decision: the registry's column lies. The route reads the registry; if it does not, that is the defect to fix, never one more rule beside it |

**AI15. Reflexes.**
- A tool rejection beats a prompt instruction: when a behaviour must be forbidden, the tool returns
  an explicit error the model reads and corrects.
- The request's intent field beats keyword matching: an interface element that must trigger a special
  behaviour sends an explicit intent.
- A format instruction does not hold once large tool results follow it. What holds: the model writes
  only its own part through a tool that validates it and rejects otherwise; the code composes the
  rest from declared data.
- A tool that answers empty to an invalid argument is a silent failure: the model reads "nothing" as
  "there is nothing" and answers confidently beside the point. A missing or out-of-range argument is
  rejected explicitly (valid values, examples, "this does not mean it is empty"). A failed read never
  becomes an empty list.
- Measure with the real inputs: the real text a button sends, and the real tool arguments read in the
  server logs or the stored messages, not in a truncated display.

**AI16. Drift.** Symptoms: an output schema that breaks, invented values, a format regression, the
same input pattern giving very different outputs, a judge score that drops on the bench. Then: RED,
capture the bad output with its real inputs; compare with a known-good output to localise; GREEN, fix
the prompt at the root, never a parser downstream; REFACTOR, add the case to the bench with a judge
per item, so the regression cannot pass silently again.
- **The first gesture is to read everything the agent receives.** Before any hypothesis, any bench
  and any spend: get the full text of a real turn (the composed prompt, the common rules, the context,
  the notes, the tool definitions and the tool results) and read it in full yourself. A size, a sample
  or an agent's report does not replace that reading. What is in it is judged scope by scope: an
  instruction written for one use ships only on that use. Why: a rule written for one assistant's
  drafting task ("everything in English, use the codes") shipped on every assistant; its weight showed
  on every bench, and nobody opened it.
- **The text of a real turn comes from the trace, never from one more paid run.** An AI agent whose
  turns are not recorded in full (instructions, message, raw answer, verdicts applied or rejected) is
  an observability defect to fix before tuning, not a reason to pay for runs.
- **What worked and no longer works is dated before any proposal:** the rate before and after on the
  data already there, what the model received in a case that works and in one that breaks, the
  commits of the breaking date. One failed case is never presented as a trend.

**AI17. Choosing a model or an effort starts from the model reference.** The memory file section 9
names records every measurement that settles something about a model (the case, the setting, the
figure, the verdict, the source). A session that measures a model adds its result there at each
decisive measurement; a session or an agent that works on a model receives that file, never only the
figures of the last bench. Why: a setting was copied from one assistant to another without reading
what it had given, and a higher effort was considered for a whole assistant without the measurements
already made on another feature.

**AI18. A dialogue with the person is led by the model, never by the code.** As soon as the AI
exchanges with the person (an assistant, a button that opens a turn, a question the AI asks and
waits for), the design writes, before any brief or code, a block with three answers:
1. **Who reads what the person types?** The model, never our code. Otherwise the design is wrong and
   is redone.
2. **Which existing tools carry the facts** to where they are stored (read in the tools file, and why
   they suffice or not)?
3. **What does the code refuse, through which tool**, and what does the model do with the refusal?
Without this block, no brief leaves and no code is written. A session that resumes a handoff checks
that the block exists and holds. Why: a dialogue was filled by code (a short message read as a name,
a recognised word as a country); in production, the person's sentence about the product became the
name of a record.

## Running a bench

The spend itself waits for the owner's agreement (collaboration rule 46).

- **A bench's cases come from the whole history of the subject, before any request to spend**
  (AI13, step 5). When the subject has a register of incidents (the fix backlog, handoffs, feedback,
  real conversations), each incident and each patch ends in a case or in a written reason for not
  having one, with a traceability table; the cases play the real words, a "yes" when the method
  depends on it, and a variant the prompt does not contain. A list taken from the owner's latest
  conversations is not a bench (five cases taken from recent threads, while the register held 175
  lines).
- **A bench entrusted to an agent is driven by gates, never relayed.** Gate 1: the bench's reference
  reproduces what the product shows (the counter, the panel, the screen), part by part, BEFORE any
  run. Gate 2: before the runs, the session itself rereads what is asked and what is offered, with
  each exclusion counted and proven. Gate 3: each measurement is read against the reference before it
  is announced. The agent stops at each gate (a message to the session) and waits for the go. Its
  progress events are not relayed to the owner: only verified results are. (A bench's reference gave
  77 pages where the product showed 85, a whole part was wrongly excluded, and a conclusion was drawn
  from a worthless run; the owner found all three.)
