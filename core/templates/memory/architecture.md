# Template: root architecture file

Skeleton version 1, maintained by `pos-core`.

**Use.** Copy everything below the separation line into `<memory.dir>/architecture.md`, fill it, add
its line to `<memory.index>`. It is the file `memory.always` names: every gated skill reads it, whole,
before it acts. So its size is a cost paid by every session.

## How to keep it useful

- **Under 20 KB.** It holds the principles, the map and what is true for the whole application. A
  subsystem has its own `archi-<subsystem>.md` (under 30 KB, split when it grows past it), read only
  when its zone is touched. Measured on a product: a single 231 KB file, imposed before any change, was
  the first cause of refusals and of skimmed readings; split by subsystem, the root fell to 19 KB.
- **A principle here is a rule the code never breaks**, with its reason and the test that locks it.
- **The map points, it does not explain.** One line per subsystem: what it is, its file.
- Tie each subsystem file to its code in `reading_gate.areas` of the product config, so that touching
  the code asks for the file.

---

<!-- PRODUCT-OS SEPARATION LINE: an OS update replaces everything above this comment and nothing below it. -->

# <product.name>: architecture

Verified in the code on <YYYY-MM-DD>, at <commit>.

## Principles

<!-- What the code never breaks: the rule, why, the test that locks it. -->

## Map of the subsystems

| Subsystem | What it is | File |
|---|---|---|
| <!-- name --> | <!-- one line --> | <!-- archi-<name>.md --> |

## True for the whole application

<!-- Stack, navigation, roles and permissions, how the server is reached. Short: details in the files above. -->
