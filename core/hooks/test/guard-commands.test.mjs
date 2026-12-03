import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { decisionOf, makeProduct, reasonOf, removeTempDirs, runHook } from './helpers.mjs';

after(removeTempDirs);

const SCRIPT = 'guard-commands.mjs';
const p = makeProduct({ config: { schema_version: 1, product: { name: 'Acme' } } });
const run = (tool_name, tool_input, product = p) => runHook(SCRIPT, {
  session_id: 's', cwd: product.root, hook_event_name: 'PreToolUse', tool_name, tool_input,
}, product.env);
const denied = (command, tool = 'Bash') => decisionOf(run(tool, { command })) === 'deny';

describe('guard-commands', () => {
  test('refuses staging or committing everything, in both shells, with -C and after a cd', () => {
    assert.ok(denied('git add -A'));
    assert.ok(denied('cd x && git add .'));
    assert.ok(denied('git -C /c/repo add --all'));
    assert.ok(denied('git commit -am "x"'));
    assert.ok(denied('git add -A', 'PowerShell'));
    assert.match(reasonOf(run('Bash', { command: 'git add -A' })), /rule 28/);
  });

  test('sees the forms a session really types', () => {
    for (const c of ['if ($?) { git add -A }', '(git add -A)', 'git add -u', 'git add *', 'git add ./', 'git commit -sam "x"', 'Stop-Process -Name "node"', "Stop-Process -Name 'node' -Force"]) assert.ok(denied(c, 'PowerShell'), c);
    for (const c of ['git add -A -- src/a.ts', 'Stop-Process -Name ubuntu', 'git commit --amend', 'git commit -m "add a"', 'git add src/*.ts', 'git add -p src/a.ts']) assert.ok(!denied(c, 'PowerShell'), c);
  });

  test('lets named files, a dotted path and an amend through', () => {
    assert.ok(!denied('git add src/a.ts .claude/plans/x.md'));
    assert.ok(!denied('git add ./src/a.ts'));
    assert.ok(!denied('git commit -m "never git add -A"'));
    assert.ok(!denied('git commit --amend --no-edit'));
  });

  test('refuses killing a runtime by name, not a process id', () => {
    assert.ok(denied('taskkill /F /IM node.exe'));
    assert.ok(denied('taskkill //F //IM node.exe'));
    assert.ok(denied('Stop-Process -Name node -Force', 'PowerShell'));
    assert.ok(denied('Get-Process node | Stop-Process', 'PowerShell'));
    assert.ok(denied('pkill -f node'));
    assert.ok(denied('killall node'));
    assert.ok(!denied('taskkill /F /PID 1234'));
    assert.ok(!denied('Stop-Process -Id 1234', 'PowerShell'));
    assert.ok(!denied('kill 1234'));
  });

  test('words in a message, a heredoc or a comment are not commands', () => {
    assert.ok(!denied('echo "git add -A"'));
    assert.ok(!denied("cat > n.md <<'EOF'\ngit add -A\nEOF\nls"));
    assert.ok(!denied('ls # git add -A'));
  });

  test('an agent in the foreground is refused, in the background it is not', () => {
    assert.equal(decisionOf(run('Agent', { prompt: 'x', run_in_background: false })), 'deny');
    assert.equal(run('Agent', { prompt: 'x' }).json, null);
    assert.equal(run('Agent', { prompt: 'x', run_in_background: true }).json, null);
  });

  test('does nothing without a product config, and never blocks on garbage', () => {
    const bare = makeProduct({ config: null });
    assert.equal(run('Bash', { command: 'git add -A' }, bare).json, null);
    const r = runHook(SCRIPT, 'not json', p.env);
    assert.equal(r.status, 0);
    assert.equal(r.stdout, '');
  });
});
