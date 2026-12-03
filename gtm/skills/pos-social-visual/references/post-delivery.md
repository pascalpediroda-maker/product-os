# Filing a visual, delivering a post

> Annex of `pos-social-visual`. Read in full before filing a visual or delivering a post in the posts
> base. Conventions: `pos-tool-conventions`, Notion reference.

## File and follow up

- Output in the visuals folder the pivot's appendix "Canonical sources" names.
- Log the image reference in the content backlog file the appendix names, if any, and on the post's
  page in the posts base (through `pos-gtm`).

## Deliver a post ready to publish

The posts base is the one the appendix names, with its title property, its status values, its account
property (the owner's own or the product's) and its axis property. Fetch its schema first. Take an
existing status value: one cannot be created through the API.

1. Upload the carousel PDF or the video (20 MB at most, the tool's limit, observed):
   `notion-create-file-upload {filename}`, then ONE multipart POST to `upload_url` with the headers it
   returns (`curl -F "file=@<path>;type=application/pdf"`). The answer gives
   `<pdf src="file-upload://..."></pdf>`, copied as it is.
2. `notion-create-pages` in the base, status = its "ready to publish" value. Content: the post's text in
   a `plain text` code block (line breaks kept, copyable as is), then the PDF, then three lines on the
   slides and the path of the `.cjs` script that regenerates them.
3. Nothing is posted on the network: the owner publishes.

**No posts base:** the post's text and the paths of the PNGs or the PDF are given in the reply, said in
one line.
