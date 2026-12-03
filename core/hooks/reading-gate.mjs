// Reading gate: a gated skill may not run a shell or change a file before it has
// read the memory the product config requires for it.
//
// WHY THIS EXISTS. The rule "a skill unfolds before it acts" once lived in three
// places at the same time: in the skill itself, marked non-negotiable; in a memory
// note written after the first incident; and in an advisory hook that injected a
// reminder whenever the skill was invoked. The reminder fired, it was read, and the
// skill was still skipped: skill invoked, one handoff file read, straight to a shell
// command, zero memory files opened.
//
// Invoking a skill LOOKS like executing it. Its text lands in context, nothing has to
// be produced, and the turn moves on. Neither the model nor the person watching gets
// a signal between "skill loaded" and "skill applied". Advisory text cannot close that
// gap, because advisory text is the very thing being skipped.
//
// So this hook does not say anything new. It checks. Once a gated skill is invoked,
// shell and mutation tools are denied until the files the config requires for that
// skill have actually been read. Read, Grep and Glob stay open, so the only way
// through the gate is to do the reading.
//
// A second lock does the same for code. `reading_gate.areas` ties a code path to the memory
// that describes it: touching that path (reading it included) waits for that memory. A
// session in no skill at all used to change a subsystem it had never read about.
//
// What counts, and why:
// - The required set is `memory.always` plus the skill's `require`, as the config
//   names them. An earlier version counted "any two files under the memory
//   directory": the count could be met while the one file that mattered for the zone
//   stayed unread.
// - A bare name resolves under `memory.dir`; a `pivot:` name resolves under
//   `pivots.dir`, where the per-function pivot files and the product config live.
//   A read under either directory counts.
// - The OS skills also require OS rule files, whatever the config says: `rules/required.json`
//   of this plugin. The rules used to live in one long file nothing loaded.
// - Opening a file is not reading it: the lines each Read returned are recorded, and a
//   file counts once they cover it whole. Sessions satisfied the gate with a first page.
// - `min_reads` is a floor on distinct files read, required ones included, for a
//   skill whose zone is wider than the files it names.
// - A read counts in the product root AND in any other worktree of the same git
//   repository. The real work often happens in a worktree, whose memory can be newer
//   than the primary checkout's; an earlier version that only looked at one checkout
//   silently did nothing where the work was. A file is identified by its path
//   relative to the memory or pivots directory, so the same name matches in every
//   worktree. Git is asked only when a read path contains the memory or pivots
//   segment, and its answer is cached for the session.
// - Paths are normalised (slashes, drive letter and case on Windows, symlinks),
//   because the same file reaches this hook as C:\x, c:/x or /c/x depending on the
//   shell.
// - Reads are appended to a per-session log, never read-modify-written: parallel Read
//   calls fire their hooks concurrently, and a lost update would deny a file that was
//   in fact read.
// - A read counts for the whole session, before or after the skill is invoked. A router
//   hands over to its skill, and both require some of the same files; asking for a second
//   read of a file already in context fails, because the Read tool answers "unchanged".
// - A skill arms the gate when it is called by the Skill tool AND when it is typed
//   (`/pos-support ...` never goes through the Skill tool: typed skills armed nothing).
// - While the gate is closed, a handoff (`.claude/plans/`) is refused too: sessions read
//   the handoff instead of the skill. `reading_gate.skills.<skill>.hold_plans: false` lifts it.
// - A required file that does not exist is dropped from the gate and named. It can
//   never be read, and Write is denied, so keeping it would lock the session until the
//   gate goes stale with no way to fix it from inside.
//
// An agent shares its session's id. The skill gate belongs to whoever called the skill, so it
// never stops an agent at work, and an agent's readings open nothing for the session.
//
// One script, five registrations (hooks.json):
//   SessionStart     compact, clear    -> forget the readings, no longer in context
//   PreToolUse       Skill             -> arm the gate
//   UserPromptSubmit a typed /skill    -> arm the gate
//   PostToolUse      Read              -> record a read
//   PreToolUse       shell, edits, agents, database queries, Read|Grep|Glob of a handoff
//                                      -> deny while unsatisfied
//   PreToolUse       shell             -> deny a command whose rules are not read
//
// Without a readable product config (schema_version 1) the hook does nothing: the OS
// is not set up in this repository, and guessing a memory layout would gate on files
// nobody wrote.

import { spawnSync } from 'node:child_process';
import {
  appendFileSync, mkdirSync, readFileSync, readdirSync, realpathSync,
  renameSync, statSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, join, relative, resolve } from 'node:path';

const HOOK = 'reading-gate';
const WIN = process.platform === 'win32';
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const DEFAULT_STALE_HOURS = 6;
const DEFAULT_MEMORY_DIR = '.claude/memory';
const DEFAULT_PIVOTS_DIR = '.claude/product';
const PIVOT_PREFIX = /^pivot:/i;
const GUARDED_TOOLS = new Set(['Bash', 'PowerShell', 'Edit', 'Write', 'NotebookEdit', 'Agent', 'Task']);
const READING_TOOLS = new Set(['Read', 'Grep', 'Glob']);
const isSql = (tool) => /^mcp__.*(execute_sql|apply_migration)$/.test(tool);
const isShell = (tool) => tool === 'Bash' || tool === 'PowerShell';

// ---------------------------------------------------------------------------
// Shared prelude. Every core hook carries its own copy on purpose: the hooks are
// independent safety nets, and one broken shared module would disable all of them.

const dataDir = () => process.env.CLAUDE_PLUGIN_DATA || join(tmpdir(), 'product-os');

// Observable trace. A hook that silently fails to run is worse than no hook: it looks
// like protection. The log is the proof the hook is alive. It never records command
// text or file contents, and it rotates at 1 MB because it fires on every tool call.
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
  const parsed = JSON.parse(raw.replace(/^\uFEFF/, '') || '{}');
  return parsed && typeof parsed === 'object' ? parsed : {};
}

// A path as the OS resolves it. On Windows a Git Bash path (/c/Users/x) becomes C:/Users/x.
function toNative(p, base) {
  let s = String(p);
  if (WIN) {
    const msys = /^\/([a-zA-Z])(?:[\\/](.*))?$/.exec(s);
    if (msys) s = `${msys[1]}:/${msys[2] ?? ''}`;
  }
  return base === undefined ? resolve(s) : resolve(base, s);
}

function productRoot(input) {
  const cwd = typeof input.cwd === 'string' && input.cwd ? input.cwd : '';
  return toNative(process.env.CLAUDE_PROJECT_DIR || cwd || process.cwd());
}

function loadConfig(root) {
  const file = join(root, '.claude', 'product', 'product.config.json');
  let raw;
  try { raw = readFileSync(file, 'utf8'); } catch (err) {
    return { reason: `no product config at ${file} (${err.code ?? err.message})` };
  }
  let config;
  try { config = JSON.parse(raw.replace(/^\uFEFF/, '')); } catch (err) {
    return { reason: `product config at ${file} is not valid JSON (${err.message})` };
  }
  if (!config || typeof config !== 'object' || config.schema_version !== 1) {
    return { reason: `product config at ${file} has schema_version ${JSON.stringify(config?.schema_version)}; this hook knows 1` };
  }
  return { config };
}

const emit = (hookSpecificOutput) => process.stdout.write(JSON.stringify({ hookSpecificOutput }));

// ---------------------------------------------------------------------------
// Paths

// The form two paths are compared in: forward slashes and lower case on Windows.
const comparable = (p) => (WIN ? p.replace(/\\/g, '/').toLowerCase() : p);

// The path as given and, when it exists, its real path: a symlinked checkout, a
// macOS /var -> /private/var temp dir or a Windows short name must not hide a read.
function pathForms(abs) {
  const forms = [comparable(abs)];
  try {
    const real = comparable(realpathSync.native(abs));
    if (!forms.includes(real)) forms.push(real);
  } catch { /* not on disk */ }
  return forms;
}

const realKey = (abs) => { try { return comparable(realpathSync.native(abs)); } catch { return comparable(abs); } };

// A directory setting relative to the root, with forward slashes and no ./ or trailing /.
const dirSetting = (value, fallback) => (typeof value === 'string' && value.trim() ? value.trim() : fallback)
  .replace(/\\/g, '/').replace(/^(\.\/)+/, '').replace(/\/+$/, '');

// The memory and pivots directories of one checkout, in comparable forms.
function scopeDirs(root, dirs, withRealPath = true) {
  return Object.entries(dirs).map(([scope, rel]) => {
    const abs = resolve(root, rel);
    return { scope, forms: withRealPath ? pathForms(abs) : [comparable(abs)] };
  });
}

// `memory:<rel>` or `pivot:<rel>` for a file under one of the directories, else null.
// When the directories are nested, the innermost one names the file, so a file has
// one key whichever way the config spells it.
function classify(absForms, dirs) {
  let best = null;
  for (const { scope, forms } of dirs) {
    for (const d of forms) {
      const base = d.endsWith('/') ? d : `${d}/`;
      for (const f of absForms) {
        if (f.startsWith(base) && f.length > base.length) {
          const rel = f.slice(base.length);
          if (!best || rel.length < best.rel.length) best = { scope, rel };
        }
      }
    }
  }
  return best && `${best.scope}:${best.rel}`;
}

// A name from the config: bare under the memory directory, `pivot:` under the pivots one.
function requiredEntry(name, absDirs) {
  const raw = String(name).trim();
  const pivot = PIVOT_PREFIX.test(raw);
  const scope = pivot ? absDirs.pivot : absDirs.memory;
  const rel = raw.replace(PIVOT_PREFIX, '').replace(/\\/g, '/').replace(/^(\.\/)+/, '');
  if (!rel) return null;
  const abs = resolve(scope, rel);
  const within = relative(scope, abs);
  if (!within || isAbsolute(within) || /^\.\.(?:[\\/]|$)/.test(within)) {
    return { name: raw, abs, problem: `outside the ${pivot ? 'pivots' : 'memory'} directory` };
  }
  const clean = within.replace(/\\/g, '/');
  return { name: pivot ? `pivot:${clean}` : clean, abs };
}

// Distinct files under the given directories, so a nested pivots directory is not
// counted twice.
function countFiles(dirs, limit = 5000) {
  const seen = new Set();
  const stack = [...dirs];
  while (stack.length && seen.size < limit) {
    let entries;
    const current = stack.pop();
    try { entries = readdirSync(current, { withFileTypes: true }); } catch { continue; }
    for (const e of entries) {
      const p = join(current, e.name);
      if (e.isDirectory()) stack.push(p);
      else if (e.isFile()) seen.add(comparable(p));
    }
  }
  return seen.size;
}

const asList = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

// ---------------------------------------------------------------------------
// The rules of the OS, in this plugin

function rulesDir() {
  const root = process.env.CLAUDE_PLUGIN_ROOT;
  return root ? join(toNative(root), 'rules') : null;
}

// The rules folder of the build plugin, beside this one: the marketplace folder (../build) or
// the plugin cache (../../pos-build/<version>, the newest). Null when it is not installed.
function buildRulesDir() {
  const root = process.env.CLAUDE_PLUGIN_ROOT;
  if (!root) return null;
  const here = toNative(root);
  const candidates = [join(here, '..', 'build', 'rules')];
  const cache = join(here, '..', '..', 'pos-build');
  try {
    candidates.push(...readdirSync(cache)
      .map((v) => ({ dir: join(cache, v, 'rules'), at: statSync(join(cache, v)).mtimeMs }))
      .sort((a, b) => b.at - a.at).map((c) => c.dir));
  } catch { /* not a cache layout */ }
  for (const dir of candidates) {
    try { if (statSync(join(dir, 'saas-rules.md')).isFile()) return resolve(dir); } catch { /* not there */ }
  }
  return null;
}

// A rule name of required.json as a path: bare in this plugin, `build:` in the build plugin's.
const rulePath = (name, absDirs) => (name.startsWith('build:')
  ? absDirs.build && join(absDirs.build, name.slice(6))
  : absDirs.rules && join(absDirs.rules, name)) || '';

function osRequired() {
  const dir = rulesDir();
  if (!dir) return { skills: {}, commands: [] };
  try {
    const r = JSON.parse(readFileSync(join(dir, 'required.json'), 'utf8'));
    return { skills: r.skills ?? {}, commands: Array.isArray(r.commands) ? r.commands : [] };
  } catch { return { skills: {}, commands: [] }; }
}

// The directories whose reads count: the product's two, and the rules folder of this plugin.
function layout(config, root) {
  const dirs = {
    memory: dirSetting(config.memory?.dir, DEFAULT_MEMORY_DIR),
    pivot: dirSetting(config.pivots?.dir, DEFAULT_PIVOTS_DIR),
  };
  const absDirs = { memory: resolve(root, dirs.memory), pivot: resolve(root, dirs.pivot), rules: rulesDir(), build: buildRulesDir() };
  const rootDirs = scopeDirs(root, dirs);
  if (absDirs.rules) rootDirs.push({ scope: 'rules', forms: pathForms(absDirs.rules) });
  if (absDirs.build) rootDirs.push({ scope: 'build', forms: pathForms(absDirs.build) });
  return { root, dirs, absDirs, rootDirs, dirsLabel: `${absDirs.memory} or ${absDirs.pivot}` };
}

// ---------------------------------------------------------------------------
// Per-session state

const stateDir = () => join(dataDir(), 'reading-gate');
const gateFile = (sid) => join(stateDir(), `${sid}.gate.json`);
const readsFile = (sid, agent = '') => join(stateDir(), agent ? `${sid}.${agent}.reads` : `${sid}.reads`);
const reposFile = (sid) => join(stateDir(), `${sid}.repos`);

function staleHours(config) {
  const h = config.reading_gate?.stale_hours;
  return typeof h === 'number' && h > 0 ? h : DEFAULT_STALE_HOURS;
}

function loadGate(sid, config, where) {
  let gate;
  try { gate = JSON.parse(readFileSync(gateFile(sid), 'utf8')); } catch { return null; }
  if (!gate || typeof gate.armedAt !== 'number' || !Array.isArray(gate.required)) return null;
  if (Date.now() - gate.armedAt > staleHours(config) * HOUR_MS) {
    log(`${where} gate for /${gate.skill} is stale, ignored`);
    return null;
  }
  return gate;
}

// How many lines of a file the recorded ranges cover.
function covered(ranges) {
  let lines = 0;
  let end = 0;
  for (const [from, to] of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (to <= end) continue;
    lines += to - Math.max(from - 1, end);
    end = to;
  }
  return lines;
}

// The files read to the end in this session. One line per read: key, first line, number
// of lines, total lines. A read whose size is unknown counts as whole.
// An agent has what the session read and what it read itself; what it reads opens nothing for
// the session, which never saw it.
const rawReads = (sid, agent) => [...new Set(['', agent ?? ''])]
  .map((a) => { try { return readFileSync(readsFile(sid, a), 'utf8'); } catch { return ''; } }).join('');

const knownKeys = (sid, agent) => new Set(rawReads(sid, agent).split('\n').map((l) => l.split('\t')[0]).filter(Boolean));

function addRead(sid, agent, line) {
  mkdirSync(stateDir(), { recursive: true });
  appendFileSync(readsFile(sid, agent), `${line.join('\t')}\n`);
}

function readsOf(sid, agent) {
  const files = new Map();
  for (const line of rawReads(sid, agent).split('\n')) {
    const [key, start, count, total] = line.split('\t');
    if (!key || total === undefined) continue;
    const entry = files.get(key) ?? { total: 0, ranges: [], whole: false };
    const n = Number(count);
    if (total === '-') entry.whole = true;
    else {
      entry.total = Number(total) || entry.total;
      if (n > 0) entry.ranges.push([Number(start), Number(start) + n - 1]);
    }
    files.set(key, entry);
  }
  return new Set([...files].filter(([, f]) => f.whole || (f.total > 0 && covered(f.ranges) >= f.total - 1)).map(([key]) => key));
}

// Housekeeping: drop state older than a day so the directory cannot grow forever.
function purgeOldState(sid) {
  try {
    const dir = stateDir();
    for (const f of readdirSync(dir)) {
      if (f.startsWith(`${sid}.`)) continue; // a session left open overnight keeps its readings
      const p = join(dir, f);
      try { if (Date.now() - statSync(p).mtimeMs > DAY_MS) unlinkSync(p); } catch { /* raced */ }
    }
  } catch { /* nothing armed yet */ }
}

// ---------------------------------------------------------------------------
// Git worktrees

// Which repository a directory belongs to, and where it sits in it: the git dir that
// every worktree of the repository shares, and the directory's path below its
// worktree top ('' at the top). null when the directory is not in a git repository.
function repoInfo(dir) {
  try {
    const r = spawnSync('git', ['-C', dir, 'rev-parse', '--path-format=absolute', '--show-toplevel', '--git-common-dir'], {
      encoding: 'utf8', timeout: 3000, windowsHide: true,
    });
    if (r.status !== 0) return null;
    const [top, common] = r.stdout.split(/\r?\n/).map((l) => l.trim());
    if (!top || !common) return null;
    const topKey = realKey(toNative(top));
    const dirKey = realKey(toNative(dir));
    if (dirKey !== topKey && !dirKey.startsWith(`${topKey}/`)) return null;
    return { common: realKey(toNative(common)), prefix: dirKey === topKey ? '' : dirKey.slice(topKey.length + 1) };
  } catch { return null; }
}

// repoInfo, asked of git once per directory per session. The cache is appended, like
// the reads, so parallel Read hooks cannot corrupt it.
function repoInfoCached(dir, sid, where) {
  const key = comparable(dir);
  let raw = '';
  try { raw = readFileSync(reposFile(sid), 'utf8'); } catch { /* empty cache */ }
  for (const line of raw.split('\n')) {
    const [k, common, prefix] = line.split('\t');
    if (k === key && common !== undefined) return common === '-' ? null : { common, prefix: prefix ?? '' };
  }
  log(`${where} git lookup for ${key}`);
  const info = repoInfo(dir);
  try {
    mkdirSync(stateDir(), { recursive: true });
    appendFileSync(reposFile(sid), `${key}\t${info ? info.common : '-'}\t${info ? info.prefix : ''}\n`);
  } catch { /* the lookup just runs again next time */ }
  return info;
}

// The key of a read made in another worktree of the product's repository, else null.
function worktreeKey(absForms, place, sid, where) {
  const segments = Object.values(place.dirs)
    .filter((rel) => rel && rel !== '.' && !isAbsolute(rel) && !/^\.\.(?:\/|$)/.test(rel))
    .map((rel) => `/${comparable(rel)}/`);
  // The checkout a read belongs to is whatever precedes the memory or pivots segment.
  const candidates = new Set();
  for (const f of absForms) {
    for (const seg of segments) {
      for (let i = f.indexOf(seg); i > 0; i = f.indexOf(seg, i + 1)) candidates.add(f.slice(0, i));
    }
  }
  if (!candidates.size) return null;
  const home = repoInfoCached(place.root, sid, where);
  if (!home) return null;
  for (const candidate of candidates) {
    const info = repoInfoCached(candidate, sid, where);
    if (!info || info.common !== home.common || info.prefix !== home.prefix) continue;
    const key = classify(absForms, scopeDirs(candidate, place.dirs, false));
    if (key) return key;
  }
  return null;
}

const bullet = (r) => `  - ${r.name}  (${r.abs})`;

// ---------------------------------------------------------------------------
// 1. Arm on a gated skill

function arm({ input, config, root, sid, where }) {
  const ti = input.tool_input ?? {};
  const event = String(input.hook_event_name ?? '');
  const typed = /^\s*\/([a-z0-9][a-z0-9:_-]*)/i.exec(String(input.prompt ?? ''));
  const invoked = (event === 'UserPromptSubmit' ? typed?.[1] ?? '' : String(ti.skill ?? ti.name ?? ti.skill_name ?? '')).trim().toLowerCase();
  const os = osRequired();

  const table = new Map();
  const skills = config.reading_gate?.skills;
  if (skills && typeof skills === 'object') {
    for (const [k, v] of Object.entries(skills)) {
      table.set(k.trim().toLowerCase(), v && typeof v === 'object' ? v : {});
    }
  }
  for (const k of Object.keys(os.skills)) if (!table.has(k)) table.set(k, {});
  // Exact name first, then the name behind a plugin prefix (`plugin:skill`).
  let skill = invoked;
  if (!table.has(skill) && skill.includes(':')) skill = skill.slice(skill.lastIndexOf(':') + 1);
  if (!invoked || !table.has(skill)) {
    log(`${where} skill="${invoked}" not gated`);
    return;
  }
  const rule = table.get(skill);

  const { absDirs, rootDirs, dirsLabel } = layout(config, root);

  const required = [];
  const dropped = [];
  const seen = new Set();
  for (const name of [...asList(config.memory?.always), ...asList(rule.require)]) {
    const entry = requiredEntry(name, absDirs);
    if (!entry) continue;
    const key = entry.problem ? null : classify(pathForms(entry.abs), rootDirs);
    const seenKey = key ?? comparable(entry.abs);
    if (seen.has(seenKey)) continue;
    seen.add(seenKey);
    if (entry.problem) { dropped.push(entry); continue; }
    let isFile = false;
    try { isFile = statSync(entry.abs).isFile(); } catch { /* missing */ }
    if (!isFile || !key) { dropped.push({ ...entry, problem: 'missing on disk' }); continue; }
    required.push({ name: entry.name, abs: entry.abs, key });
  }

  for (const name of asList(os.skills[skill.slice(skill.lastIndexOf(':') + 1)])) {
    const abs = rulePath(name, absDirs);
    let isFile = false;
    try { isFile = statSync(abs).isFile(); } catch { /* missing */ }
    const key = isFile ? classify(pathForms(abs), rootDirs) : null;
    if (key && !seen.has(key)) { seen.add(key); required.push({ name: `rules: ${name}`, abs, key }); }
  }

  const explicit = rule.min_reads;
  const ownFiles = required.filter((r) => r.key.startsWith('memory:') || r.key.startsWith('pivot:')).length;
  let minReads = Number.isInteger(explicit) && explicit > 0 ? explicit : Math.max(ownFiles, required.length ? 0 : 1);
  const available = countFiles([absDirs.memory, absDirs.pivot]);
  let capNote = '';
  if (minReads > available) {
    capNote = `min_reads ${minReads} is more than the ${available} files present under ${dirsLabel}; capped at ${available}.`;
    minReads = available;
  }

  const droppedLines = dropped.length
    ? ['Declared in .claude/product/product.config.json but not enforced, fix the config or create the file:',
      ...dropped.map((d) => `  - ${d.name}  (${d.problem})`)]
    : [];

  if (!required.length && !available) {
    log(`${where} /${skill} NOT armed: no file under ${dirsLabel}`);
    emit({
      hookEventName: event,
      additionalContext: [
        `READING GATE for /${invoked}: not armed, because there is no file to read under ${dirsLabel}.`,
        'Fill the memory directory the product config declares before relying on this skill.',
        ...droppedLines,
      ].join('\n'),
    });
    return;
  }

  // A second skill adds to the first one: what the first required and nobody read still waits.
  const before = loadGate(sid, config, where);
  const known = before ? readsOf(sid) : new Set();
  for (const r of before?.required ?? []) {
    if (!known.has(r.key) && !required.some((x) => x.key === r.key)) required.push(r);
  }
  const gate = {
    skill: invoked,
    armedAt: Date.now(),
    dirsLabel,
    required,
    minReads,
    holdPlans: rule.hold_plans !== false,
  };
  mkdirSync(stateDir(), { recursive: true });
  writeFileSync(gateFile(sid), JSON.stringify(gate));
  log(`${where} ARMED /${invoked} required=${required.length} min_reads=${minReads} dropped=${dropped.length}`);

  const index = typeof config.memory?.index === 'string' && config.memory.index
    ? join(absDirs.memory, config.memory.index) : null;
  const denied = `Shell, edits, agents and database queries${gate.holdPlans ? ', and any handoff of .claude/plans/,' : ''} are denied`;
  emit({
    hookEventName: event,
    additionalContext: [
      `READING GATE ARMED for /${invoked}.`,
      required.length
        ? `${denied} until you have read these files to the end (a file already read in this session counts):`
        : `${denied} until you have read memory files.`,
      ...required.map(bullet),
      `In total, read at least ${minReads} distinct files under ${dirsLabel}${required.length ? ', these included' : ''}.`,
      ...(minReads > required.length && index ? [`The index ${index} says which files this scope needs.`] : []),
      'If you work in another git worktree of this repository, read them from that worktree instead: the two can diverge, and a read there counts.',
      'Read, Grep and Glob stay available. Read what the skill requires for this scope, not a token sample.',
      'Your first output must be the reading contract: scope detected -> memory files the scope requires -> each one ticked.',
      ...droppedLines,
      ...(capNote ? [capNote] : []),
    ].join('\n'),
  });
}

// ---------------------------------------------------------------------------
// 2. Record a read under the memory or pivots directory, in any worktree

function record({ input, config, root, sid, agent, where }) {
  const place = layout(config, root);
  const fp = input.tool_input?.file_path;
  if (typeof fp !== 'string' || !fp) return;
  const base = typeof input.cwd === 'string' && input.cwd ? toNative(input.cwd) : root;
  const absForms = pathForms(toNative(fp, base));
  const key = classify(absForms, place.rootDirs) ?? worktreeKey(absForms, place, sid, where);
  if (!key) { log(`${where} read outside ${place.dirsLabel} and its worktrees, not counted`); return; }
  const response = input.tool_response ?? {};
  // "Unchanged" means the file is already in context. A read this log never saw (made before
  // the product had a config, or in an older log) counts as whole, or the gate could never open.
  if (response.type === 'file_unchanged') {
    if (knownKeys(sid, agent).has(key)) { log(`${where} ${key} unchanged since its last read, nothing to add`); return; }
    addRead(sid, agent, [key, 1, 0, '-']);
    log(`${where} recorded ${key} (already in context)`);
    return;
  }
  const file = response.file;
  const total = Number(file?.totalLines);
  const line = Number.isFinite(total) && total > 0
    ? [key, Number(file.startLine) || 1, Number(file.numLines) || 0, total]
    : [key, 1, 0, '-'];
  addRead(sid, agent, line);
  log(`${where} recorded ${key}`);
}

// ---------------------------------------------------------------------------
// 3. Deny while the gate is unsatisfied

const inPlans = (ti) => [ti.file_path, ti.path].some((p) => typeof p === 'string'
  && /\/\.claude\/plans(\/|$)/i.test(`/${p.replace(/\\/g, '/')}`));

// What a shell command writes into a file (heredoc, here-string) is not a command.
const bareCommand = (command) => String(command ?? '')
  .replace(/<<-?\s*(['"]?)(\w+)\1[^\n]*\n[\s\S]*?\n\s*\2(?=\n|$)/g, ' ')
  .replace(/@(['"])\r?\n[\s\S]*?\n\1@/g, ' ');

// A command that needs OS rules first, whatever the skill.
function enforceCommand({ input, config, root, sid, agent, where }) {
  const { rootDirs, absDirs } = layout(config, root);
  if (!absDirs.rules) return;
  // Words in a quoted message are not commands.
  const bare = bareCommand(input.tool_input?.command).replace(/'[^']*'/g, "''").replace(/"(?:[^"\\]|\\.)*"/g, '""');
  const reads = readsOf(sid, agent);
  for (const c of osRequired().commands) {
    let hit = false;
    try { hit = new RegExp(c.match, 'i').test(bare); } catch { /* a broken pattern never blocks */ }
    if (!hit) continue;
    const missing = asList(c.rules).map((name) => rulePath(name, absDirs)).filter((abs) => {
      try { if (!statSync(abs).isFile()) return false; } catch { return false; }
      return !reads.has(classify(pathForms(abs), rootDirs));
    });
    if (!missing.length) continue;
    log(`${where} DENIED command rules=${missing.length}`);
    emit({
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: [
        `RULES GATE: ${c.name} needs its work rules first. Read to the end, then retry:`,
        ...missing.map((abs) => `  - ${abs}`),
      ].join('\n'),
    });
    return;
  }
}

// Code paths whose memory must be read before they are touched, whatever the skill.
// Returns true when the action was refused.
function enforceAreas({ input, config, root, sid, agent, where }) {
  const areas = Array.isArray(config.reading_gate?.areas) ? config.reading_gate.areas : [];
  if (!areas.length) return false;
  const tool = String(input.tool_name ?? '');
  const ti = input.tool_input ?? {};
  const flat = (p) => String(p ?? '').replace(/\\/g, '/').toLowerCase();
  const target = isShell(tool)
    ? flat(bareCommand(ti.command))
    : [ti.file_path, ti.notebook_path, ti.path, ti.glob].filter((p) => typeof p === 'string').map((p) => `${flat(p)}/`).join(' ');
  if (!target) return false;
  // Memory, plans and rules talk ABOUT code; a fragment counts from the start of a path part.
  const hit = (fragment) => {
    const f = flat(fragment).replace(/^\//, '');
    if (!f) return false;
    const escaped = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[\\s:"'=/(])${escaped}`).test(target);
  };
  // Plans, rules and notes talk ABOUT code; a worktree under .claude/worktrees/ IS code.
  if (!isShell(tool) && /\/\.claude\//.test(target.replace(/\/\.claude\/worktrees\/[^/]+\//g, '/'))) return false;
  const { absDirs, rootDirs } = layout(config, root);
  // The memory, pivots and rules are what the areas ask for: never refused by them (F4).
  const own = [ti.file_path, ti.path].filter((p) => typeof p === 'string' && p)
    .some((p) => classify(pathForms(toNative(p, typeof input.cwd === 'string' && input.cwd ? toNative(input.cwd) : root)), rootDirs));
  if (own) return false;
  const reads = readsOf(sid, agent);
  const touched = [];
  const missing = new Map();
  for (const a of areas) {
    if (!a || typeof a !== 'object' || !asList(a.match).some(hit)) continue;
    for (const name of asList(a.require)) {
      const entry = requiredEntry(name, absDirs);
      if (!entry || entry.problem) continue;
      let isFile = false;
      try { isFile = statSync(entry.abs).isFile(); } catch { /* missing: it can never be read */ }
      const key = isFile ? classify(pathForms(entry.abs), rootDirs) : null;
      if (!key || reads.has(key)) continue;
      missing.set(key, entry);
      const label = String(a.name ?? asList(a.match)[0]);
      if (!touched.includes(label)) touched.push(label);
    }
  }
  if (!missing.size) return false;
  log(`${where} DENIED area=${touched.join('|')} unread=${missing.size}`);
  emit({
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: [
      `AREA GATE: this touches ${touched.join(', ')}, and the memory that describes it has not been read in this session. Read to the end, then retry:`,
      ...[...missing.values()].map(bullet),
      'The table is reading_gate.areas in the product config: correct it when a path is missing or wrong.',
    ].join('\n'),
  });
  return true;
}

function enforce(ctx) {
  const { input, config, sid, agent, where } = ctx;
  const tool = String(input.tool_name ?? '');
  const reading = READING_TOOLS.has(tool);
  // A skill belongs to whoever called it: the session's gate never stops an agent at work.
  const others = () => { if (!enforceAreas(ctx) && isShell(tool)) enforceCommand(ctx); };
  const gate = agent ? null : loadGate(sid, config, where);
  if (!gate) {
    if (!reading) log(`${where} no armed gate`);
    others();
    return;
  }
  if (reading && !(gate.holdPlans && inPlans(input.tool_input ?? {}))) { others(); return; }
  const reads = readsOf(sid);
  const missing = gate.required.filter((r) => !reads.has(r.key));
  // The floor is of memory and pivot files: rule files do not fill it.
  const counted = [...reads].filter((k) => k.startsWith('memory:') || k.startsWith('pivot:')).length;
  const remaining = Math.max(gate.minReads - counted, missing.length);
  if (remaining <= 0) {
    log(`${where} allowed: gate for /${gate.skill} satisfied`);
    others();
    return;
  }

  log(`${where} DENIED: /${gate.skill} unread_required=${missing.length} reads=${counted}/${gate.minReads}`);
  emit({
    hookEventName: 'PreToolUse',
    permissionDecision: 'deny',
    permissionDecisionReason: [
      `READING GATE: /${gate.skill} was invoked and has not read the memory it requires yet.`,
      ...(missing.length
        ? ['Required files not read yet (from this checkout or any worktree of the same repository):', ...missing.map(bullet)]
        : [`Every required file is read; read ${remaining} more under ${gate.dirsLabel} that this scope needs.`]),
      `Memory and pivot files read: ${counted} of at least ${gate.minReads}. Reads remaining: ${remaining}.`,
      'If Read answers that a file is unchanged and this message comes back, read it with an offset and a limit.',
      ...(reading ? ['A handoff is read after the skill\'s own readings, never before.'] : []),
      'Execute the skill before acting on it: do the reading, to the end of each file, then retry.',
      'Read, Grep and Glob stay open outside .claude/plans/. The gate clears itself as soon as the reading is done.',
    ].join('\n'),
  });
}

// After a compaction or a clear, what was read is no longer in context: the log forgets it too.
function forget(sid) {
  try {
    for (const f of readdirSync(stateDir())) {
      if (f.startsWith(`${sid}.`) && f.endsWith('.reads')) unlinkSync(join(stateDir(), f));
    }
  } catch { /* nothing read yet */ }
}

// ---------------------------------------------------------------------------

async function main() {
  const input = await readInput();
  const event = String(input.hook_event_name ?? '');
  const tool = String(input.tool_name ?? '');
  const sid = String(input.session_id ?? '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 128) || 'nosession';
  const where = `session=${sid} event=${event} tool=${tool}`;

  const root = productRoot(input);
  const { config, reason } = loadConfig(root);
  if (!config) { log(`${where} no-op: ${reason}`); return; }
  purgeOldState(sid);

  const agent = String(input.agent_id ?? '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 128);
  const ctx = { input, config, root, sid, agent, where };
  if (event === 'SessionStart') { if (['compact', 'clear'].includes(String(input.source ?? ''))) { forget(sid); log(`${where} ${input.source}: readings forgotten`); } }
  else if (event === 'PreToolUse' && tool === 'Skill') { if (!agent) arm(ctx); }
  else if (event === 'PostToolUse' && tool === 'Read') record(ctx);
  else if (event === 'UserPromptSubmit') arm(ctx);
  else if (event === 'PreToolUse' && (GUARDED_TOOLS.has(tool) || READING_TOOLS.has(tool) || isSql(tool))) enforce(ctx);
  else log(`${where} ignored: not a gate event`);
}

// A crash must never block a tool: log it and exit 0.
try { await main(); } catch (err) { log(`crash: ${err?.stack ?? err}`); }
process.exitCode = 0;
