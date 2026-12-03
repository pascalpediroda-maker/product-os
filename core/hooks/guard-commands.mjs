// Command guard: refuses the few gestures that already cost an incident although a
// written rule forbids them.
//
// WHY THIS EXISTS. Each of these was written in a rule, read, and done again: a commit
// that swept another session's files in with `git add -A` (rule 28), every process of a
// runtime killed by name, which took down every session's server (rule 8), an agent run in
// the foreground that made the session deaf to the owner for minutes (rule 36). A
// sentence informs; it does not stop anything (principles.md, the rungs).
//
// It denies, unlike the destructive guards that ask: there is always another way to do the
// same thing (named files, a process id, the background), and the message says which.
//
// Only in a repository that has a product config: a plugin installed for the user reaches
// every repository, and these habits are the OS's, not everyone's.

import { appendFileSync, mkdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const HOOK = 'guard-commands';
const WIN = process.platform === 'win32';

// ---------------------------------------------------------------------------
// Shared prelude. Every core hook carries its own copy on purpose: the hooks are
// independent safety nets, and one broken shared module would disable all of them.

const dataDir = () => process.env.CLAUDE_PLUGIN_DATA || join(tmpdir(), 'product-os');

// The log never records command text, which can carry secrets. It rotates at 1 MB.
function log(message) {
  try {
    const dir = dataDir();
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${HOOK}.log`);
    try { if (statSync(file).size > 1_000_000) renameSync(file, `${file}.1`); } catch { /* no log yet */ }
    appendFileSync(file, `${new Date().toISOString()} ${message}\n`);
  } catch { /* logging is best effort and must never block a tool */ }
}

async function readInput() {
  if (process.stdin.isTTY) return {};
  let raw = '';
  process.stdin.setEncoding('utf8');
  for await (const chunk of process.stdin) raw += chunk;
  const parsed = JSON.parse(raw.replace(/^﻿/, '') || '{}');
  return parsed && typeof parsed === 'object' ? parsed : {};
}

function toNative(p) {
  let s = String(p);
  if (WIN) {
    const msys = /^\/([a-zA-Z])(?:[\\/](.*))?$/.exec(s);
    if (msys) s = `${msys[1]}:/${msys[2] ?? ''}`;
  }
  return resolve(s);
}

function productRoot(input) {
  const cwd = typeof input.cwd === 'string' && input.cwd ? input.cwd : '';
  return toNative(process.env.CLAUDE_PROJECT_DIR || cwd || process.cwd());
}

function hasConfig(root) {
  try {
    const raw = readFileSync(join(root, '.claude', 'product', 'product.config.json'), 'utf8');
    return JSON.parse(raw.replace(/^﻿/, '')).schema_version === 1;
  } catch { return false; }
}

// ---------------------------------------------------------------------------

// Words inside a heredoc, a here-string, a quoted message or a comment are not commands.
const withoutHeredocs = (command) => String(command ?? '')
  .replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n\s*\2(?=\n|$)/g, ' ')
  .replace(/@(['"])\r?\n[\s\S]*?\n\1@/g, ' ');

function bareCommand(command) {
  return withoutHeredocs(command)
    .replace(/'[^']*'/g, "''")
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/(^|\s)#[^\n]*/g, '$1');
}

// The start of a command: the line, a separator, a shell keyword, then any VAR=value.
const START = '(?:^|[;&|({\\n]|\\bthen\\b|\\bdo\\b|\\belse\\b)\\s*(?:[A-Za-z_][A-Za-z0-9_]*=\\S*\\s+)*';
const GIT = 'git(?:\\s+-[Cc]\\s+\\S+|\\s+--[a-z-]+(?:=\\S+)?)*';
const RUNTIME = '(?<!\\w)(?:node|python3?|java|ruby|deno|bun|php)(?!\\w)';

const REFUSALS = [
  {
    name: 'git-add-all',
    // `git add -A -- <file>` names its files.
    test: (bare, at) => at(`${GIT}\\s+add\\s+(?:(?!--\\s)[^;&|\\n}])*?(?<=\\s)(?:-A|--all|-u|--update|\\./?|\\*)(?=\\s|$|[;&|})])(?![^;&|\\n}]*\\s--\\s+[^\\s.*])`),
    reason: 'Named files only, never `git add -A`, `--all` or `.`: it sweeps in secrets, personal files and another session\'s work (collaboration rule 28). Stage the files you changed, by name.',
  },
  {
    name: 'git-commit-all',
    test: (bare, at) => at(`${GIT}\\s+commit\\b[^;&|\\n}]*\\s(?:-(?!-)[a-z]*a[a-z]*(?=\\s|$)|--all\\b)`),
    reason: 'Named files only, never `git commit -a` (collaboration rule 28). Stage the files you changed, by name.',
  },
  {
    name: 'kill-by-name',
    test: (bare, at, code) => code(`(?:taskkill\\b[^;&|\\n]*\\/+IM\\s+${RUNTIME}|Stop-Process\\b[^;&|\\n]*-Name\\s+["']?${RUNTIME}|pkill\\b[^;&|\\n]*\\b${RUNTIME}\\b|killall\\s+(?:-\\S+\\s+)*${RUNTIME})`)
      || new RegExp(`Get-Process\\s+(?:-Name\\s+)?\\S*${RUNTIME}\\S*\\s*\\|\\s*Stop-Process`, 'i').test(bare),
    reason: 'Never kill the processes of a runtime by name: other sessions lose their server and their jobs (collaboration rule 8). Stop only the process you started, by its process id.',
  },
];

async function main() {
  const input = await readInput();
  const tool = String(input.tool_name ?? '');
  const ti = input.tool_input ?? {};
  if (!hasConfig(productRoot(input))) return;

  let refusal = null;
  if ((tool === 'Agent' || tool === 'Task') && ti.run_in_background === false) {
    refusal = {
      name: 'agent-foreground',
      reason: 'Every agent starts in the background (collaboration rule 36): the owner must be able to talk to you while it runs. Call again without `run_in_background: false`.',
    };
  } else if (tool === 'Bash' || tool === 'PowerShell') {
    const bare = bareCommand(ti.command);
    const at = (re) => new RegExp(START + re, 'i').test(bare);
    const noText = withoutHeredocs(ti.command); // quotes kept: -Name "node"
    const code = (re) => new RegExp(START + re, 'i').test(noText);
    refusal = REFUSALS.find((r) => r.test(bare, at, code)) ?? null;
  }
  if (!refusal) return;
  log(`refused ${refusal.name} session=${String(input.session_id ?? '-').slice(0, 64)}`);
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: refusal.reason },
  }));
}

// A crash must never block a tool: log it and exit 0.
try { await main(); } catch (err) { log(`crash: ${err?.stack ?? err}`); }
process.exitCode = 0;
