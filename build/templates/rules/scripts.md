---
paths:
  - "<scripts folder>/**"
  - "<benches folder>/**"
---
# Scripts and benches that call the product

Short forms. A paid run waits for the owner's agreement (collaboration rule 46). Benches: "Running a bench" in
`ai-rules.md` of the `pos-build` plugin.

- **The product's functions are imported typed** (a dynamic import of the real module), never as an untyped
  record nor with guessed names. Read the signature and the return type before writing the call.
- **A function that answers `{ ok: false }` does not throw**: the script counts that refusal as a refusal,
  never as a success.
- **Type-check the script alone before handing it back** when the scripts folder is outside the project's
  type-check: a temporary configuration that extends the project's and includes the file. (A bench called a
  write with a shape it does not have, and counted a refusal as applied.)
- **No one-off script patches data**: catching up existing data calls the production function in a bounded
  loop (collaboration rule 35).
- **A test script writes in the test space only**, and says on which data before it runs (collaboration rules
  33, 34).

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything between the frontmatter and this comment, and nothing else. -->

## This product

<!-- fill: whether the scripts folder is type-checked; the command that type-checks one file; the test space identifiers, by pointer. -->
