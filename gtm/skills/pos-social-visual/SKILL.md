---
name: pos-social-visual
description: >
  Social post visuals for the product's account or the owner's: single images (branded text cards,
  cropped or blurred product captures), multi-slide PDF carousels, short product videos. The image
  stops the scroll, stays readable on a phone, uses real brand assets, and is looked at before
  delivery. Not the post's copy nor the choice of priority (`pos-gtm`). Use when someone says "make an
  image for the post", "a carousel", "a LinkedIn visual", "slides", "a PDF carousel", "a product
  video", "crop this capture", "blur this screenshot", "/pos-social-visual".
---

# Social post visuals (images, carousels, videos)

## Role

Produce the **visuals of posts**, for the product's account or the owner's own: single images,
multi-slide PDF carousels (LinkedIn document post), short product videos. `pos-gtm` orders the
production and logs the follow-up.

Not here: the post's copy (`pos-gtm`, with the voice of section 7), the brand identity (the product's
design system), the choice of the GTM priority (`pos-gtm`).

Rule numbers refer to the collaboration rules of `pos-core`; sections to the GTM pivot
(`<pivots.dir>/product_gtm_context.md`).

**Read before the first script:** the GTM pivot (section 2 personas, 3 pains, 7 voice, 8 proof points
and how a figure is hedged, 16 confidentiality, and the appendix "Canonical sources" for the posts
base and the visuals folder), and the product's design system, found through the memory index.

**Annexes (`references/`), read in full at the moment named:**

| Annex | When |
|---|---|
| `carousel-and-image.md` | before writing the script of a carousel, a single image, a cropped or blurred capture |
| `video.md` | before preparing or shooting a product video |
| `post-delivery.md` | before filing a visual or delivering a post in the posts base |

## Rule 0, before anything: the image is the A of AIDA, not the product sheet

A post image has **one job: stop the scroll** (Attention). The post's text carries the rest. An image
that explains, lists or documents has already failed.

**The reasoning, in this order, BEFORE opening a script:**

1. **Which persona is scrolling?** One persona of section 2, one precise person, never "the audience".
2. **What do they hope for, or dread?** Not what the product does: what they live. The outcome they
   wait for, the rejection they fear, the late discovery of what a judge wrote.
3. **Which VISUAL OBJECT from their world carries that emotion?** The document they wait for, the stamp
   that falls, the result screen, the person who wins: recognised in 0.3 seconds, without reading.
4. **Only then:** layout, tokens, script.

**The recurring mistake:** a dark card with a title and three feature bullets. The owner's verdict:
"Engineering work, not communication." Looking at the render does not catch it; step 1 does.

**What was validated instead:** a reproduction of the very document the audience waits for (its
layout, its issuer's mark at the top, identifying fields masked), stamped in red with the result they
dream of. No feature on screen.

**Corollary:** if the punchline is already the first line of the post, the image does not repeat it.
It shows what the text cannot show.

**Exception, the testimonial.** It shows the person. Their face, their name and their strongest quote
go large on the image, with the context of what they did clearly visible, even when the quote also
opens the post: the image travels alone in the feed, and a peer's face is the social proof. The visual
goes with the post to the person for validation, so there is no separate request for a photo. The photo
of a person quoted under their name goes on the visual; it is not a question to the owner. Formats of
visuals are not compared one post at a time.

**Confidentiality:** a real customer document NEVER serves as the source, even cropped. Reproduce the
layout and mask the identifying fields (section 16).

## Look for the asset BEFORE redrawing it

As soon as a brand, a logo or an identifiable icon must appear, **look for the source file before
writing a single line of SVG that imitates it.** A drawn lookalike is a fake, never a shortcut.
Observed: the owner had put a tool's icon on disk and mentioned it; a hand-drawn shape was presented as
that icon, with no search and no word about it.

1. `Glob` the plausible places (the post's folder, the visuals folder, the scratchpad, Downloads, any
   path the owner just cited) **before** writing the SVG.
2. Found: integrate it as it is (`sharp().composite()` for a raster, or read the SVG). Never retraced,
   even "to fit the style".
3. Not found after a real search: say so ("I cannot find the file there, can you give me the path?"),
   rather than deliver an approximation in silence.
4. A third-party logo has a fixed shape: its proportions and base colours are never changed.

## Legible in a mobile feed

A visual is seen at the size of a phone thumbnail. "Readable when zoomed" is unreadable.

- **Floor sizes** (portrait 1080x1350): title 70 to 80 px, subtitle 34 to 38 px, list body 32 to 36 px,
  source line 28 to 30 px. Below that, it is not published. Observed: a 26 px title and 20 px captions,
  "the text is 20 times too small".
- **Air between blocks.** Fewer words, bigger, more line spacing. One slide carries ONE idea.
- **Every slide is understood on its own**, read out of the post's context. "Your scientific
  references", not "your references". Same rule for the title of the uploaded PDF.
- **The source is written in full on the slide that carries the data** (authors, year, short
  reference).
- **No soft title, no vague phrasing:** the word the audience uses, not a paraphrase.
- **Name the actors.** An anonymised ranking interests nobody: if the study names the models or the
  tools, so does the visual. **If the product, or the model provider it relies on, is in the study, it
  is in the visual**, even when the figure is not flattering.
- **Missing data is fetched, never given up.** When values exist only in a figure of a PDF, extract the
  embedded images (`new PDFParse({data}).getImage()`, pdf-parse) and `Read` the PNGs. The script's
  header says which values come from the text and which were read on a chart.
- **A data slide is a chart:** "like slide 1 of the last post" means the same chart, rendered and looked
  at, never a text description.

## Rule 1: check your own output

**After EVERY generation, `Read` the PNGs produced and really look at them before delivering** (rule
10). It catches accent bars across text, misplaced callouts, truncated text, unreadable UI. A defect:
fix the script, regenerate, look again.

## Rule 2: product captures that work

Failed captures almost always come from **a screen that is too wide** (1900 px and more): shrunk into a
portrait slide, the UI swims in white.

- **I capture myself** (Playwright on the test space), without launching a processing or writing
  anything, in a narrow window (about 1000 to 1200 px, side panels folded).
- **Always on the test space** the product's `CLAUDE.md` names, never a real customer item (rules 32 and
  33). Check that it is test data before publication.
- A capture to anonymise (a private message, a profile) is blurred by zone (`carousel-and-image.md`).

## Copy constraints

- No em dash, no hashtags, the language the post targets (section 7).
- No customer, institution or project name (rule 41), except a person the owner says agreed (the
  testimonial of rule 0).
- **Figures** hedged ("in our tests"), an asterisk with the method (date, number and kind of cases),
  never a confidential raw figure (section 8). An accuracy figure comes from the claims reference
  (appendix), with its base.

## Brand tokens

From the product's design system, never invented: primary, dark, tint, light accent, muted greys; the
logo file; the wordmark and how it is coloured; the reusable visual assets. A visual primitive it lacks
is proposed to the Build module (`pos-visual-identity`), not improvised here.

## Product video

A function that shows itself by a gesture is shown in video, not in a carousel: proposed unasked. No
paid processing is ever launched for it. Detail: `video.md`.

## Delivering a post

Procedure: `post-delivery.md`. The text is also given to the owner in the chat, in a code block.
Nothing is posted on the network: the owner publishes.
