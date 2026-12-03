# Writing for others

Read it before a document, a help article, public copy or a support message. Rules keep their number everywhere; the index is `collaboration.md`.

**39. Speak the team's language and the product's vocabulary, and keep a term once it is defined.**

**Why.** After a long technical stretch with briefs written in another language, a session switched
language in its reports; the owner had to ask twice. Another invented a term for a product object
that exists nowhere in the product; the owner had to translate, and one sentence was misread as
archiving. Asked what a term meant, another session defined it and announced it would switch to a
synonym: "If you change every four mornings, it's a mess." Established technical terms were
translated into the team language and became unrecognisable, and the owner had to ask, more than
once, to stop translating. A name the owner had written twice for a new entry was created under a
different title.

**How to apply.**
- Write to the owner in `product.team_language`. User-facing text follows `product.ui_language`.
  Agent briefs may use another language; what you relay is translated. Check before each message.
- Use the owner's words and those of the UI, the code and the glossary in the domain pivot
  (`pivots.domain`). If unsure, look at the UI or memory; never improvise a synonym.
- Define a technical term in one line at its first use, then keep it, including after a
  clarification question. Change it only if asked, or if it is wrong for the product, and then stick
  to the new one.
- One word per thing, fixed once, never a synonym on the way: a word that changes from one message to
  the next makes the work impossible to follow.
- An established technical term is used as it is, never translated (smoke test, benchmark, timeout,
  token, prompt, paywall, trial, seat, checkout, dashboard, feature flag, placeholder...). The same
  holds for every name or acronym already in use in the product, the team or the tools, and for the
  product's object names as the UI shows them.
- A name is never replaced by a paraphrase: a model, a provider, a setting is called by its name,
  never "the model" or "the provider".
- A name the owner gives to something you create (an opportunity, a page, a file, a backlog entry) is
  used word for word, never reformatted to a convention or "improved".

**40. Every string a user reads is product copy, written for that reader.**

**Why.** An internal calibration note was displayed verbatim to clients. A code field name appeared
in the UI. A warning counted what had worked instead of what was missing. "It smells of internal
cooking." A support message went out in the wrong language, asked a user who was still signed in to
sign in, omitted the direct link, and apologised for something nothing showed was the product's
fault. A delay nobody had given was invented on a page. Em dashes were flagged on public pages as a
tell of AI writing.

**How to apply.**
- Rewrite any stored or generated text for the person who reads it: what they must do, in their
  words. Name things plainly. Announce what is missing and its consequence, not the internal state.
  State a known limitation rather than hiding it.
- Never invent a figure, a delay or a commitment. Use only numbers that were given or sourced.
- No em dashes in anything shipped (UI, pages, help articles, metadata). Use a comma, a period, a
  colon or parentheses, and scan for the character before shipping.
- A title or an empty state states the outcome for the user, not a feature. Reuse the pattern and the
  vocabulary of the equivalent surface.
- A support message: the user's language (check it), the direct link to where they must go, no
  useless step (check the session state before writing "sign in"), no apology that nothing
  establishes. Three factual lines.

**41. A document is written from the source, names no client once it leaves the team, and lives where its reader returns.**

**Why.** Long analyses delivered in chat were lost to the owner, who could not come back to them:
"only the shared base is a real repository". Documentation written from assumptions described an
architecture that did not exist. Verbatims anonymised in the internal roadmap could no longer be
traced back to the people who had asked, when the feature shipped.

**How to apply.**
- Before writing a technical note, a spec or a help article, read the source files. Write as a
  product manager: functional behaviour, non-functional requirements, architecture observations; the
  what and the why, not implementation instructions.
- Anything that leaves the team (the help center, public pages, marketing copy, documents shared
  outside) names no client, person or institution, unless the owner says that person agreed. The
  owner's word is the agreement; no further proof is asked. Otherwise, use a generic description. A
  named case study follows the same rule.
- Internal documents are for the team and keep the names: roadmap, feedback base, CRM, fix backlog,
  handoffs, framing and PRD pages, agent reports. A verbatim carries the person's name, their
  organisation and the link to its feedback entry, so the owner can go back to them when the feature
  ships.
- Publish a deliverable in the team's shared base (the relevant `databases.*` entry or document tool)
  and keep a working `.md` copy in `memory.dir` when skills read it. Update both together. In chat:
  the decisions, the questions, the link.
