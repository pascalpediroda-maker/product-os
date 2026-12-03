# Carousel and image recipes

> Annex of `pos-social-visual`. Read in full before writing the script of a carousel, a single image, a
> cropped or blurred capture.

## Technical pipeline

- **`sharp`:** PNG compositing. Backgrounds, text through inline SVG, cropping captures, the logo.
- **`pdf-lib`** assembles the PNG slides into a multi-page PDF. **Install it in the scratchpad**, not in
  the project (`cd <scratchpad> && npm install pdf-lib --silent`), then `require('pdf-lib')` with
  absolute paths. The product's `package.json` is not touched.
- Write a **re-runnable `.cjs` script** in the visuals folder the pivot names (for example
  `build-<post>-carousel.cjs`), never a one-shot: the owner iterates and the visual is regenerated in
  seconds.
- **Windows:** a PDF or PNG open in a viewer is locked (`EBUSY`). The script tests opening for writing
  and falls back to a numbered name (`-v2`).
- **Fonts:** librsvg has a limited set; use `font-family='Arial,Helvetica,sans-serif'`. **SVG text does
  not wrap:** one `<text>` per line. Check that no accent bar falls on a line of text.

## Carousel (portrait 1080x1350)

The first carousel built for the product is the reference template to copy; the appendix of the pivot
names it.

- **Cover (dark):** logo and wordmark centred, a two-line title in white, an accent bar UNDER the title
  (never over it), a muted subtitle, the product's domain name (section 1) at the foot.
- **Screenshot slides (full frame):**
  - the capture **full width, flush with the left, right and top margins** (`resize({width:1080})`,
    placed at (0,0)), as large as possible;
  - **a one-line title** in a **dark bottom band** under it, with a small logo, the wordmark and the
    domain name;
  - an optional **callout** (`<rect rx=12 stroke=<primary> width=5 fill=none>`) that **highlights ONE
    finding**. Adjust the coordinates by looking at the render;
  - no big product name at the top plus a redundant footer. The capture dominates.
- **Text or concept slide (tint):** a kicker in the primary colour, a dark title, a flow `A -> B -> C`.
- **CTA slide (dark):** a figure with its method asterisk, a punchline in the primary colour, a muted
  call to action, the domain name.

Then assemble the PNGs into a PDF with pdf-lib (pages `[1080,1350]`).

## Single image

- **Branded text card** (dark or tint): background, two-tone wordmark, title, a stamp if needed.
- **Cropped capture:** on a tinted canvas, a caption (one line of the post), the domain name, a light
  border.
- **Stamp** (for example "TESTED"): a double-bordered red rectangle, `rotate(-12)`, with a semi-opaque
  cream backing on a busy background.

## Anonymise a capture

Blur by zone: `sharp(f).extract({left,top,width,height}).blur(16)`, recomposited at the same position.
Look at the image first to find the zones (name, photo, header). Sigma 16 or more is not reversible.
Blurring a name and a photo does not anonymise the **text** that can identify (a programme and a
duration, a place and a role).

## LinkedIn formats

- **Carousel** = document post (PDF), swipeable with a counter. Portrait 1080x1350 (most space in the
  feed), or square 1080x1080 if the content is square. A document title is asked at upload.
- **Multi-image:** up to about 20 PNGs, swipeable too.
- **Single image:** 1200x1200 or 1200x1350.
- A link to the product's site in the post pulls its thumbnail; the rich visual as first comment is a
  valid tactic.
