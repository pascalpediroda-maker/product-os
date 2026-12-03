---
paths:
  - "<assistant and agents code>/**"
  - "<llm abstraction file>"
  - "<api routes folder that streams>/**"
  - "<workers that call a model>/**"
---
# Calls to the models and AI agents

Short forms. Full text: `ai-rules.md` of the `pos-build` plugin. Read AI13 first: any change to a prompt, a
tool, an intent or the loop is done by `ai-engineer`. Without AI agents in the product, delete this file.

- **One layer.** Every call on user data goes through the abstraction below, with the provider resolved
  per tenant. A vendor SDK lives only in its provider class (AI1).
- **An assistant message that carries tool calls keeps `content: null`**, never `""`, from storage to the
  call (AI7).
- **Forcing a tool** comes from a declared intent, on round 1, never by view, never on a greeting, never on
  a reasoning model (AI6).
- **No output token cap by default** (AI8). No alias that moves (AI9).
- **The registry decides** the model, temperature and tools of an agent: a route reads it and adds no rule
  of its own (AI14).
- **Temperature by family** (AI3).
- **Full context**: the agent receives the whole context of the item; the client never filters it first.
  Everything injected comes from the current tenant only (S7).
- **Answers are structured**, through a tool or a schema; never free text to parse.
- **What the person writes is read by the model**, never by our code (AI18).
- **Renaming a field of a tool's answer**: find every reader first (AI14).
- **A wrong output is fixed in the prompt, or refused by a tool**, never cleaned after the call.

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: from section 9 of the Build pivot, short. -->

- Abstraction and per-tenant resolver: <!-- fill -->
- Surfaces on public data allowed to call a provider directly: <!-- fill, or "none" -->
- Agent registry, and what selects an agent: <!-- fill -->
- The assistants, and which file belongs to which: <!-- fill -->
- Turn trace (where a full turn is recorded): <!-- fill -->
