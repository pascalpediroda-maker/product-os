# Help center screenshots

Annex of `pos-kb-article`, Step 4. Read it in full before capturing or uploading a screenshot. The
capture command and the upload command are in section 9 of the Support pivot.

## Adding a shot

Section 9 says how a shot is added to the capture script. For a browser automation script that holds a
list of shots, an entry usually carries: a slug (the file name), the article it serves, the alt text,
the URL in the screenshot space, the viewport, a selector to wait for, an optional preparation (clicks,
scrolls, hovers) and an optional clip of a region. Then capture only that shot, and upload.

## Pre-flight before capturing

1. **The dev server:** probe its port (section 8). A real HTTP code, even an error, means it is up.
   When it is down, ask the owner before starting one (rule 8). A background task that reports
   "completed" does not prove the server died: probe the port.
2. **Sign-in:** the capture script signs in as section 9 says.
3. **The screenshot space** of section 9, never a customer's space (rule 32), never a reference or an
   imported item (rule 33). Views that show an empty state there are still useful: most new users see
   exactly that on day one.

## Selectors that work

- `text=Some Visible Label` for unique text;
- `text=/regex|alt|union/` for one of several;
- CSS selectors as a fallback.

Avoid waiting for network idle on navigation: a dev server with hot reload keeps long-polling, and
network idle never fires. Wait for the DOM, then for the selector.

## Look at every captured image

Read each captured image before uploading it (rule 10). If it shows an empty state you did not expect,
or the sign-in page, debug with a temporary script that prints the page URL, its title and its text.

## Upload and storage

- The upload writes to the real storage: announce it in one sentence first (rule 34).
- **A private store only, files reached through signed URLs only. Never a public bucket,** whatever
  the content: a public bucket is the one place where a capture that shows more than intended stays
  readable by anyone.
- Section 9 says how an image reaches an article. A signed link expires: when the help center tool can
  hold the file itself, the image is uploaded into it rather than linked.
- Re-running the upload replaces a file of the same name.
- A partial capture run can rewrite the script's list of shots: files already stored stay, but a list of
  links built from it may be incomplete. Keep the merge the upload script does.
