// The whole marketplace, read as files: what a resync used to break without anyone seeing it.

import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { HOOKS_DIR } from './helpers.mjs';

const ROOT = join(HOOKS_DIR, '..', '..');
const PLUGINS = ['core', 'build', 'discovery', 'support', 'gtm'];
const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const short = (p) => p.slice(ROOT.length + 1).replace(/\\/g, '/');

function walk(dir, out = []) {
  let entries = [];
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'marketing' || e.name === 'node_modules' || e.name === 'evals') continue; // the vendored library
      walk(p, out);
    } else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

const files = PLUGINS.flatMap((p) => walk(join(ROOT, p)));
const skills = files.filter((f) => /[\\/]SKILL\.md$/.test(f));
const agents = PLUGINS.flatMap((p) => { try { return readdirSync(join(ROOT, p, 'agents')).map((a) => join(ROOT, p, 'agents', a)); } catch { return []; } });
const nameOf = (f) => /^name:\s*(\S+)/m.exec(read(f))?.[1];

describe('the marketplace as a whole', () => {
  test('a skill stays under 500 lines', () => {
    for (const f of skills) assert.ok(read(f).split('\n').length < 500, short(f));
  });

  test('an agent never pins its model: the caller decides', () => {
    for (const f of agents) assert.doesNotMatch(read(f).split('\n---')[0], /^model:/m, short(f));
  });

  test('every link and every file of this plugin that a text names exists', () => {
    for (const f of files) {
      if (short(f).includes('/templates/')) continue; // examples to fill
      const plugin = join(ROOT, short(f).split('/')[0]);
      const text = read(f).replace(/```[\s\S]*?```/g, '');
      for (const [, target] of text.matchAll(/\]\(((?!https?:|#|mailto:)[^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (/[<>{}]/.test(target) || /^<file name/.test(target)) continue;
        assert.ok(existsSync(join(dirname(f), target)), `${short(f)} -> ${target}`);
      }
      for (const [, target] of text.matchAll(/\$\{CLAUDE_PLUGIN_ROOT\}\/([A-Za-z0-9_./-]+\.(?:md|mjs|cjs|js|json))/g)) {
        assert.ok(existsSync(join(plugin, target)), `${short(f)} -> ${target}`);
      }
      if (/[\\/]SKILL\.md$/.test(f)) {
        for (const [, target] of text.matchAll(/`(references\/[A-Za-z0-9_-]+\.md)`/g)) {
          // another skill's annex may be named after that skill: it exists in one of them
          const anywhere = skills.some((k) => existsSync(join(dirname(k), target)));
          if (anywhere && !existsSync(join(dirname(f), target))) continue;
          assert.ok(existsSync(join(dirname(f), target)), `${short(f)} -> ${target}`);
        }
      }
    }
  });

  test('every pos- skill a text names exists', () => {
    const known = new Set([...skills.map(nameOf), ...PLUGINS.map((p) => `pos-${p}`), 'pos-name', 'pos-function']);
    for (const f of [...files, join(ROOT, 'README.md')]) {
      for (const [, name] of read(f).matchAll(/[`/](pos-[a-z][a-z-]*[a-z])(?=[`\s:.,)])/g)) assert.ok(known.has(name), `${short(f)} names ${name}`);
    }
  });

  test('the names retired by a resync are gone', () => {
    for (const f of [...files, join(ROOT, 'README.md')]) {
      for (const gone of ['pos-meeting-transcript', 'prd-facilitator', 'focused-template', 'unit-analysis-lead', '`dev-lead`', '`devsecops`']) {
        assert.ok(!read(f).includes(gone), `${short(f)} still names ${gone}`);
      }
    }
  });

  test('nothing of the product the method comes from', () => {
    for (const f of files) assert.doesNotMatch(read(f).replace(/pascalpediroda-maker/g, ''), /grantforge|opaly|\bpascal\b/i, short(f));
  });

  test('every annex is named by a file of its skill', () => {
    for (const f of files) {
      const m = /^(.*[\\/]skills[\\/][^\\/]+)[\\/]references[\\/](.+)$/.exec(f);
      if (!m || !statSync(f).isFile()) continue;
      const siblings = walk(m[1]).filter((x) => x !== f).map(read).join('\n');
      const base = m[2].replace(/\\/g, '/').split('/').pop();
      assert.ok(siblings.includes(base) || siblings.includes(`references/${m[2].split(/[\\/]/)[0]}/`), `${short(f)} is named by nothing`);
    }
  });
});
