# Sources of pos-setup

Claude Code documentation. Each connector's own sources are at the end of its reference file.

- MCP: https://code.claude.com/docs/en/mcp, read on 2026-09-26 and 2026-10-06 (`claude mcp add` syntax,
  `--transport` and `--header`, the three scopes and where each is stored, `.mcp.json` approval, scope
  precedence, `/mcp`, `claude mcp list`, `get`, `login`, `logout`, the status labels, OAuth tokens
  "stored securely and refreshed automatically", claude.ai connectors and the conditions under which
  they load, `disableClaudeAiConnectors`, `ENABLE_CLAUDEAI_MCP_SERVERS`, `${VAR}` expansion in
  `command`, `args`, `env`, `url` and `headers`, unset variables left unexpanded, the credential
  variables read as empty).
- Hooks: https://code.claude.com/docs/en/hooks, read on 2026-10-04 (`SessionStart` and its `source`
  values, `additionalContext` added before the first prompt, the 10,000-character cap, plugin hooks).
- Authentication: https://code.claude.com/docs/en/authentication (claude.ai login needed for
  connectors; `claude setup-token` cannot fetch them).
- Permissions: https://code.claude.com/docs/en/permissions (`/permissions`, `mcp__<server>` rules,
  deny then ask then allow, `mcp__claude_ai_<server>__<tool>` names).
- Interactive mode: https://code.claude.com/docs/en/interactive-mode (the `!` shell mode "Adds the
  command and its output to the conversation context").
- CLI reference: https://code.claude.com/docs/en/cli-reference (`claude --continue`).
- Plugins: https://code.claude.com/docs/en/discover-plugins (`claude plugin list` with version, scope
  and status).
- Skills: https://code.claude.com/docs/en/skills (`${CLAUDE_PLUGIN_ROOT}` in a plugin skill).
- The installed CLI, `claude mcp --help`, `claude mcp add --help` and `claude mcp login --help`: the
  `⏸ Pending approval` status, `--header`, `login` accepting a claude.ai connector, `--no-browser`.
- Observed while setting up a product on 2026-10-06: a server added mid-session absent until restart,
  a sign-in from an IDE extension failing, a token reaching the transcript through `claude mcp get` on
  another project.
