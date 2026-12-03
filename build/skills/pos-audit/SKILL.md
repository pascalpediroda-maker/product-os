---
name: pos-audit
description: >
  Audit the product's code, on one axis or on all seven (Security, Performance, Tests, UI Consistency, AI
  Agents, Code Quality, Architecture & Observability), always on the deployed reference. The main session
  launches the auditors in the background, opens the source of each finding it keeps, gives each one a
  verdict (fix now, fix backlog, don't do) and returns one report. It corrects nothing before the owner
  answers. Use for "audit", "full audit", "security audit", "perf audit", "audit and fix", "check the code",
  "is it clean", "global review", "/pos-audit". A vague word launches the targeted audit, not the seven axes.
---

# Audit

A full audit covers seven independent axes, each with its own expertise. The session orchestrates them itself
(principle 1): it launches the auditors, receives their reports, judges, delivers.

An audit corrects nothing. It says what is wrong, what that changes for someone, and what we do with it.

"Rule N" is a collaboration rule of `pos-core`, "principle N" a working principle; the S, AI and T rules are in
`${CLAUDE_PLUGIN_ROOT}/rules/`. `<main>` is `git.main_branch`.

## Which audit to launch

| What the owner says | What I launch |
|---|---|
| one axis ("security audit", "perf audit") | targeted: only that auditor, a report on that axis |
| a vague word ("check the code", "is it clean") | targeted: the axis the current subject calls for, on the area being discussed; with no clue, Code Quality on the changes of the work in progress. I announce the axis and the area in one sentence |
| "full audit", "global review", before a release | the seven auditors |
| "audit" or `/pos-audit` alone | I ask which one, in one line |
| "audit and fix" | the audit and its report, then stop. The corrections come after the owner's answer (Step 3) |

## The seven auditors

| Agent | Axis |
|---|---|
| `audit-security` | OWASP Top 10, auth, row-level security, XSS, headers |
| `audit-performance` | bundle, queries, front-end patterns, API, scalability |
| `audit-tests` | coverage, quality, critical zones |
| `audit-ui` | consistency with the design system, UI language |
| `audit-ai` | prompts, temperature, tool choice, tool config, anti-hallucination, compliance; not launched when `product.ai_agents` is false, and the report says so |
| `audit-code-quality` | dead code, refactoring candidates, duplication, inconsistencies |
| `audit-architecture` | tenant isolation (model context included), real time, API conventions, server and client, logging |

**Model**: the session's for all of them, at high effort (an audit's accuracy comes first). A model given as an
argument ("/pos-audit opus") wins. A model whose cyber classifier refuses security content (a false positive on
OWASP text) is kept for the other axes.

## Before launching

1. **Read**: the product config; the Build pivot, sections 1 to 9; the memory index and `memory.always`; the
   core's `delegation.md`.
2. **Read what is already known**: the open entries of `databases.fix_backlog`, and the audit reports already
   written. A measurement already made is not made again (rule 9). It goes into the briefs, so that nobody
   reports it twice.
3. **Choose the base.** An audit is only worth its base: the reference is `origin/<main>` (principle 7). A stale
   branch or uncommitted work produces false findings.

   ```
   git -C <repo> fetch origin --quiet
   git -C <repo> rev-list --left-right --count origin/<main>...HEAD   # left = behind, right = ahead
   git -C <repo> status --porcelain | wc -l                           # uncommitted files
   ```

   - Branch level and clean: audit it.
   - More than a few commits behind, or dozens of uncommitted files: do not check out `<main>` (work in progress
     would be lost, rule 28). Create a clean worktree on `origin/<main>`, point the auditors at its absolute path,
     remove it afterwards (rule 42).
   - The owner wants a specific branch audited: audit that one, and say so.
4. **Prepare what an auditor cannot get.** The auditors have no database and no server. For `audit-ai`: the rows
   of the agent registry, read by the session in a bounded query (S15) and saved in a scratchpad file. For
   `audit-tests`: the coverage, run by the session (T7), and its file; without it, the auditor gives an estimate,
   flagged as one.

## Step 1: launch

All in one message, in the background (rule 36). Each brief carries:

- the base (absolute path) and the area; the paths of the Build pivot, the design system file, the product's
  `.claude/rules/`, and the rules of this plugin;
- a detail file in the scratchpad (`audit-<axis>.md`), and the language of the report (`product.team_language`);
- for **each finding, what a caller or a user obtains today**, with the proof. "Nothing more than they already
  see" is a valid answer;
- the minimal fix that carries the benefit, never a sweep;
- what is already known;
- the three-sentence message (rule 38), and what is forbidden: no dev server, no full test run, coverage
  included.

## Step 2: judge

I read the detail files in full and open the source of each finding I keep. I judge each one at its real
severity (the severity scale of the fix backlog), without inflating the list. Each finding gets one verdict:

- **Fix now**: proposed to the owner as a decision. No backlog entry until the owner refuses or postpones.
- **Fix backlog**: a real defect, not for now. Filed with `pos-fix-backlog` ("File an entry", `Source` = `Audit`),
  never left in the conversation (principle 8).
- **Don't do**: the caller obtains nothing today, or the fix costs more in risk than it brings. The reason in one
  line.

## Step 3: present

In `product.team_language`, status first:

- **Summary**: how many findings, by severity and by verdict; the base audited (branch and commit).
- **Priority actions, ten at most, all axes together**: for each, what someone obtains or suffers today, and what
  the fix brings.
- **Detail by axis**: what goes to the backlog (number and title), what we do not do, with the reason.

Then stop and wait. What the owner accepts is fixed one subject at a time, by `pos-bug-kill` (one bug) or
`pos-build` (an evolution). What the owner refuses or postpones goes to the backlog, or gets "don't do". Never a
client, institution or person name in a report that leaves the team (rule 41).

## When something is missing

Say it in one line, continue, and never invent what the missing piece would have brought (principle 10).

| Missing | What the audit does |
|---|---|
| the Build pivot, or one of its parts | names it; the auditors read the product's `CLAUDE.md` and the memory index for the same conventions, and flag every check they could not ground |
| the design system file | `audit-ui` reports only on what the code itself makes consistent or not, and says so |
| `pos-support` not installed, or `databases.fix_backlog` empty | findings not handled go into the handoff (`pos-handoff`); accepted fixes go through `pos-build` |
