# Product video recipe

> Annex of `pos-social-visual`. Read in full before preparing or shooting a product video.

A function that shows itself by a gesture (a click, a result that appears, a value corrected
everywhere) is shown in **video**, not in a carousel, which can only tell the gesture.

**Storyboard:** (1) the work view in a wide shot (the viewer sees a SaaS and the object the user works
on); (2) a zoom on the button that triggers the function; (3) a cut to the result in a wide shot; (4)
zooms on ONE item of the result: what it found, the choice, the action; (5) the corrected value where
it lives; (6) an end card (the function's name, one line of promise, the logo, the domain name). 20 to
30 seconds.

**Never launch a paid processing for the video:** hover the button without clicking, then open an
existing result. Never a fake loading.

**Format:** a desktop-only screen is filmed at 1440x900 and output as a **square 1080x1080** (on a
phone, 16:9 becomes a strip, and a portrait crop loses the screen). Subtitles burned into dark bands at
the top and bottom (48 px, white at the top, the light accent at the bottom), no sound needed.

**Shooting** (a re-runnable script in the visuals folder, copied for another function): Playwright on
the test space the product's `CLAUDE.md` names, on demonstration data only (rules 32 and 33); sign-in
with the test account; `deviceScaleFactor: 2`; **a 2x PNG capture at each state** (it makes the video:
the raw Playwright video is too blurry once zoomed); a network guard that blocks any processing launch
and any write outside the filmed item; a single write (the filmed action), undone right after and
checked in the database. The shooting can go to a background agent with these constraints (rule 36).

**Editing** (a second re-runnable script, taking the captures folder): sharp crops each state (to the
ratio of the useful area, 1080x780, with a zone blur on whatever must not be read, test notes of the
demo data included); ffmpeg (on the shell's PATH) makes a slight zoom-in per shot (`zoompan`), lays the
bands, chains the shots with 0.4 s crossfades (`xfade`), and outputs an H.264 mp4 with `+faststart`.
Before delivering: extract 6 to 8 frames (`-ss`) into a contact sheet and look at it (rule 1 of the
skill).

**Publication:** the same video, native, on the company page AND on the owner's account, the same day,
with two texts (the page speaks of the function, the owner in their own name); never a mere reshare.
