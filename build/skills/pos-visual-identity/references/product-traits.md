> Annex of `pos-visual-identity`. Read it in full before Phase 1, for each trait the product has. A direction that
> violates the constraints that apply is discarded, never argued to the owner.

# What a direction owes to the product's traits

## When the product is agentic (`product.ai_agents` true)

An agentic workspace is not a form-filling tool with AI features bolted on. The identity must encode
this, not decorate it.

- **Persistent agents, each with a persona and a scope** (the build pivot names them): for example a
  workspace-level agent with a coaching tone and ambiguous inputs, and an item-level agent with an
  execution tone, grounded in the item's data.
- **An assistant panel that is omnipresent** rather than a modal you summon: users spend hours with it
  open.
- **Tool-based interactions:** agents do not just chat, they propose structured changes (cards,
  diffs, multi-step proposals) that users accept or reject.

Consequences to enforce in every direction:

1. **Two-territory layout is the canvas.** The identity is not "a screen" but "a conversation zone +
   a document/list zone, coexisting for hours". Tokens must define both territories distinctly
   (colors, density, motion) without creating visual war between them.
2. **Agent presence needs a visual language.** Each agent needs: an avatar or mark, a typographic
   voice (quoted messages vs interface chrome visually distinct), a color signature (agents
   distinguishable without reading labels), a motion signature (how a proposal card arrives, how
   streaming tokens render, how a tool call is surfaced).
3. **Proposal cards are a first-class component.** They are where the agentic value shows up. They
   deserve their own primitive with opinionated styling, not a generic card with a chat icon. Part of
   the Phase 2 deliverables.
4. **Streaming and async states drive motion choice.** A large share of pixels are being written or
   updated live. The motion language must distinguish: streaming token (live thinking), tool running
   (work in progress), proposal ready (action available), accepted/rejected (state closed). This is
   a system, not four one-off animations.
5. **Trust signals matter more than polish.** Agentic products live or die on whether users believe
   the agent. Visual cues for: grounded-in-source vs speculating, confidence level, reversibility of a
   proposed action. These are identity decisions, not just UI patterns.
6. **The identity is ambient, not loud.** Because agents push content into the UI continuously, the
   chrome must be calm enough that new agent outputs can *be* the visual event.

Each direction must answer these six points explicitly and mock: (a) the workspace with its
workspace-level agent open, (b) an item with its agent proposing 3 changes, (c) a streaming state.

## When the work is collaborative (several people on one item)

The identity must make collaboration *feel alive*, otherwise the product looks like a single-player
tool with a chat box.

1. **Presence is a first-class citizen.** Avatars of connected collaborators, cursors and selections
   of other humans, "X is editing this" indicators, last-editor attribution. The palette must include
   a distinguishable *user-attribution color space* (multiple human colors, stable per user,
   accessible on all surfaces) separate from the agent color space.
2. **Human vs agent authorship must be instantly readable.** When a part was last edited, the user
   must know at a glance: which human, or which agent. A *systemic* visual decision (avatar ring,
   accent color, micro-label), not a tooltip. Confusion here = trust loss on both sides.
3. **Comment and review threads are core UI,** not a sidebar afterthought. They need dedicated
   typographic and color treatment.
4. **Async activity must be legible.** Users drop in after days away. The identity needs an activity
   surface ("what happened since I was gone") that distinguishes edits by others, agent proposals
   pending, comments to read, review changes. A feed, a diff ribbon, pulse dots: the direction picks
   one pattern.
5. **Invitation, role, and access signals are brand moments.** Sending an invite, a pending member,
   switching role: these telegraph "this is a serious shared workspace" and deserve intentional
   styling.
6. **Collaboration motion is different from agent motion.** A collaborator arriving or leaving, a
   remote selection moving, a comment posted: *human-paced*, distinct from the streaming and
   tool-call motion. The motion system then has **three registers**: UI chrome, agent activity, human
   activity.

Extra mock for each direction: *an item with 3 collaborators online + the agent active + one inline
comment thread open + a recent activity indicator*. A direction that cannot handle this screen
without visual clutter is discarded. A direction that "works" by silencing collaboration (grey
avatars, tiny indicators) fails the brief.

## When the core surface is a document (users come from a word processor or a spreadsheet)

When the pivots say users spend their day writing long-form text in a document that real readers
will judge, this is **the most load-bearing constraint**; it overrides "SaaS dashboard" reflexes:

1. **The editing surface must read as a document, not an app screen.** Generous margins, a serif or
   high-quality sans for long reading, real leading (1.6 to 1.7), paragraph spacing,
   optical-size-aware type. Users judge "does this belong in the word processor's universe or in a
   chat clone" within 5 seconds.
2. **Typography is the primary brand signal here,** more than color. A direction that leans on color
   or illustration but treats body text as a commodity fails.
3. **Respect the word processor's conventions inside the document,** reinvent them at the workspace
   level. Headings, numbering, footnote markers, captions, quoted blocks look "document-grade".
   Ornamentation welcome *inside the document*; chrome stays clean *outside*.
4. **Print-adjacent mental model.** When the document exports to a file format, the on-screen
   rendering should foreshadow the printed output enough that users trust the export. A page-like
   preview must feel intentional, not a compromise.
5. **Tables and structured data need first-class typography.** Users coming from spreadsheets judge
   table legibility ruthlessly: tabular numerals (OpenType `tnum`), banding or no banding (decide),
   aligned decimals, proper small caps for headers.
6. **The bridge to their old tool is a brand moment.** Import, export, contribute-by-upload: "round
   trip is a feature, not a fallback". File icons, drop zones, diff views carry identity weight.
7. **Two-mode reading is real.** Edit (tools visible) and read (chrome fades) are one product, not two
   stitched together.
8. **"Feels like writing somewhere real" over "feels like AI-native".** The seat of gravity is the
   text the human writes. A direction that makes the agent panel visually dominant fails writers who
   need to stay in flow.

Extra mock for each direction: *the document in read mode*, a full page-like view with headings,
body, a figure with caption, a footnote, and tabular data. If a user could not print and circulate
it without embarrassment, the direction is discarded.

The workspace chrome can be contemporary app UI; the document surface cannot. Two dialects, one
system: shared primitives (palette, motion language) without either compromising.
