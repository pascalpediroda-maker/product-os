// Session rules: put the OS's cross-cutting rules in context at the start of every
// session, whatever the product's own CLAUDE.md says.
//
// WHY THIS EXISTS. The OS's rules live in this plugin's `rules/` folder, and nothing
// loads a folder: Claude Code loads CLAUDE.md, skill descriptions, agents and hooks.
// The only bridge was the CLAUDE.md template, and `pos-setup` never overwrites an existing
// CLAUDE.md. Every real product has one. Measured on a product with its own CLAUDE.md:
// a session told "a user reports a bug, I can't fix it now" wrote the bug into the
// notes file the product's CLAUDE.md prescribed. The pos-fix-backlog skill was listed and
// never fired, and the rule that should have fired it was not in context at all. A
// skill description alone did not carry it: that is what failed.
//
// So this hook injects a short digest once per session (new, cleared, compacted), built
// from the product config: where a deferred bug goes, who pushes, where memory is read,
// and where the full rules are; then the short forms of the rules (`rules/digest.md`) and
// the file each kind of work reads first. It is short on purpose: a rule repeated at every
// tool call becomes noise, and noise is skipped.
//
// Precedence. The digest settles only what the product config settles (a configured fix
// backlog, `git.push_deploys`, `memory.dir`). Where the product's CLAUDE.md says
// otherwise on one of those subjects, the config wins, because it is the more specific
// and more recent declaration of the same owner, and the session names the conflict
// once. An exception the owner chose is recorded in CLAUDE.md under a "Product OS"
// heading (the `pos-setup` skill writes it), and that record wins. The owner's word in the
// conversation wins over everything.
//
// Without a product config: if this repository enabled the core plugin in its own
// settings, one line says the OS is installed but not set up and names `pos-setup`.
// Otherwise nothing: a plugin installed for the user reaches every repository, and a
// repository that did not adopt the OS gets no text from it.

import {
  appendFileSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const HOOK = 'session-rules';
const WIN = process.platform === 'win32';
const DEFAULT_MEMORY_DIR = '.claude/memory';
const DEFAULT_MEMORY_INDEX = 'MEMORY.md';
const DEFAULT_PIVOTS_DIR = '.claude/product';
const CORE_PLUGIN = 'pos-core';

// ---------------------------------------------------------------------------
// Shared prelude. Every core hook carries its own copy on purpose: the hooks are
// independent safety nets, and one broken shared module would disable all of them.

const dataDir = () => process.env.CLAUDE_PLUGIN_DATA || join(tmpdir(), 'product-os');

function log(message) {
  try {
    const dir = dataDir();
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${HOOK}.log`);
    try { if (statSync(file).size > 1_000_000) renameSync(file, `${file}.1`); } catch { /* no log yet */ }
    appendFileSync(file, `${new Date().toISOString()} ${message}\n`);
  } catch { /* logging is best effort and must never block a session */ }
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

function readJson(file) {
  try { return JSON.parse(readFileSync(file, 'utf8').replace(/^﻿/, '')); } catch { return null; }
}

function loadConfig(root) {
  const file = join(root, '.claude', 'product', 'product.config.json');
  const config = readJson(file);
  if (!config || typeof config !== 'object') return { reason: `no readable product config at ${file}` };
  if (config.schema_version !== 1) {
    return { reason: `product config at ${file} has schema_version ${JSON.stringify(config.schema_version)}; this hook knows 1` };
  }
  return { config };
}

// ---------------------------------------------------------------------------

const text = (v, fallback) => (typeof v === 'string' && v.trim() ? v.trim() : fallback);

// The repository adopted the core when its own settings enable it.
function enabledInRepo(root) {
  for (const name of ['settings.json', 'settings.local.json']) {
    const settings = readJson(join(root, '.claude', name));
    const plugins = settings?.enabledPlugins;
    if (plugins && typeof plugins === 'object'
      && Object.entries(plugins).some(([id, on]) => on === true && id.split('@')[0] === CORE_PLUGIN)) {
      return true;
    }
  }
  return false;
}

function rulesDir() {
  const root = process.env.CLAUDE_PLUGIN_ROOT;
  return root ? join(toNative(root), 'rules') : null;
}

// The rules folder of the build plugin, which other plugins' skills cite. A plugin does not
// know another one's folder, so it is looked for beside this one: the marketplace folder
// (../build), or the plugin cache (../../pos-build/<version>, the newest).
function buildRulesDir() {
  const root = process.env.CLAUDE_PLUGIN_ROOT;
  if (!root) return null;
  const here = toNative(root);
  const candidates = [join(here, '..', 'build', 'rules')];
  const cache = join(here, '..', '..', 'pos-build');
  try {
    const versions = readdirSync(cache)
      .map((v) => ({ v, at: statSync(join(cache, v)).mtimeMs }))
      .sort((a, b) => b.at - a.at);
    for (const { v } of versions) candidates.push(join(cache, v, 'rules'));
  } catch { /* not a cache layout */ }
  for (const dir of candidates) {
    try { if (statSync(join(dir, 'saas-rules.md')).isFile()) return resolve(dir); } catch { /* not there */ }
  }
  return null;
}

function digest(config) {
  const name = text(config.product?.name, 'this product');
  const support = config.modules?.support === true;
  const backlog = text(config.databases?.fix_backlog, '');
  const main = text(config.git?.main_branch, 'main');
  const pushDeploys = config.git?.push_deploys !== false;
  const memoryDir = text(config.memory?.dir, DEFAULT_MEMORY_DIR);
  const memoryIndex = text(config.memory?.index, DEFAULT_MEMORY_INDEX);
  const pivotsDir = text(config.pivots?.dir, DEFAULT_PIVOTS_DIR);
  const rules = rulesDir();

  let bug;
  if (support && backlog) {
    bug = 'A bug you will not fix in this session is filed in the fix backlog with the `pos-fix-backlog` skill '
      + '(`databases.fix_backlog`), now, with what is needed to pick it up cold. Never left in the '
      + 'conversation, a todo or a notes file.';
  } else if (support) {
    bug = 'A bug you will not fix in this session goes to the fix backlog. Its base is not configured yet '
      + '(`databases.fix_backlog` is empty): say so and offer the `pos-fix-backlog` skill to create it. Never '
      + 'leave the bug only in the conversation.';
  } else {
    bug = 'A bug you will not fix in this session is written down where the next session will find it '
      + '(a handoff, or the backlog this repository\'s CLAUDE.md names), never left only in the '
      + 'conversation. No fix backlog module is installed here (`modules.support` is not true).';
  }

  const easypanel = text(config.deploy?.provider, '').toLowerCase() === 'easypanel';
  const follow = easypanel
    ? ' Before it, check with Easypanel that no build is running; after it, follow the build to green and '
      + 'check the deployed commit, never saying shipped before (`pos-tool-conventions`, Easypanel reference).'
    : '';
  const push = pushDeploys
    ? `A push to \`${main}\` ships to production: push only on the owner's explicit go, for that push.${follow} Commit freely, by named files. A push that deploys nothing (rules, memory, docs) needs no go: rule 27.`
    : 'Push only when the owner asks, except rules and memory, pushed as soon as they hold (rule 27). Commit freely, by named files.';

  const lines = [
    `PRODUCT OS RULES for ${name}. They apply to all work in this repository, together with its CLAUDE.md.`,
    '',
    `1. Bugs. ${bug}`,
    `2. Push. ${push}`,
    `3. Memory first. Before proposing or asserting how something works, read \`${memoryDir}/${memoryIndex}\` and the files `
      + '`routing.zones` lists for the zone you touch (product config, `' + `${pivotsDir}/product.config.json` + '`). '
      + 'The code confirms what memory says.',
    '4. Start with a router. Work begins with the router of what it comes to do: `pos-build` (build, ship), '
      + '`pos-opportunity` (an idea, feedback, a spec), `pos-support` (a bug, a customer), `pos-gtm` (sell, position). '
      + 'It loads only that use\'s pivot, memory and connectors. Unsure where things stand: `pos-orient`; '
      + 'where the product is in its path: `pos-guide`.',
    rules
      ? `5. The full rules are in \`${rules}\`, one file per use. The index by number is \`${join(rules, 'collaboration.md')}\`, the working principles \`${join(rules, 'principles.md')}\`.`
      : '5. The full rules are in the `rules/` folder of the pos-core plugin.',
    '',
    'If this repository\'s CLAUDE.md says otherwise on bugs, pushes or memory, follow the rule above for that '
      + 'subject and tell the owner the conflict once, in one sentence, suggesting the `pos-setup` skill to reconcile '
      + 'it. Two exceptions: a choice the owner recorded under a "Product OS" heading in CLAUDE.md wins, and '
      + 'the owner\'s word in this conversation wins over everything.',
  ];
  const build = config.modules?.build === true ? buildRulesDir() : null;
  if (build) lines.push('', `The engineering rules of \`pos-build\` (codes S, AI and T) are in \`${build}\`.`);
  return [lines.join('\n'), shortForms(rules)].filter(Boolean).join('\n\n');
}

// The rules in short, the same for every product. Claude Code cuts an injected context
// above 10,000 characters down to a preview: a test keeps the whole digest under it.
function shortForms(rules) {
  if (!rules) return '';
  try { return readFileSync(join(rules, 'digest.md'), 'utf8').replace(/\r\n/g, '\n').trim(); } catch { return ''; }
}

const SETUP_NUDGE = 'PRODUCT OS: pos-core is enabled in this repository but it is not set up yet '
  + '(no `.claude/product/product.config.json`). Before work the OS covers (bugs, pushes, memory, '
  + 'connectors), run the `pos-setup` skill, or tell the owner it has not been run.';

async function main() {
  let input = {};
  try { input = await readInput(); } catch (err) { log(`unreadable input (${err.message}); no-op`); return; }

  const source = typeof input.source === 'string' ? input.source : '';
  if (source === 'resume' || source === 'fork') {
    log(`source=${source}: the conversation already carries the rules; no-op`);
    return;
  }

  const root = productRoot(input);
  const { config, reason } = loadConfig(root);
  let context = '';
  if (config) {
    context = digest(config);
  } else if (enabledInRepo(root)) {
    context = SETUP_NUDGE;
    log(`${reason}; core enabled in the repository: setup nudge`);
  } else {
    log(`${reason}; core not enabled in the repository: no-op`);
    return;
  }

  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: context },
  }));
  log(`source=${source || '?'}: injected ${context.length} characters`);
}

try {
  await main();
} catch (err) {
  log(`unexpected error (${err.message}); no-op`);
}
process.exit(0);
