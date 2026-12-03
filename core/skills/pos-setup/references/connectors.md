# Connectors: what is there, add one, test it

Annex of `pos-setup`, read in full at Step 3. Steps keep their numbers.

## Step 3: what is already connected

1. **The CLI's view.**
   ```
   claude mcp list
   claude mcp get <name>
   ```
   `list` health-checks every server, so it takes a moment. Run `get` for each entry that matches a
   wanted connector. Match by address, not by name: names are free (`notion`, `Notion`,
   `claude.ai Notion`), and a connector can come from Claude Code, from a plugin, or from claude.ai.

   | Connector | Its entry points to |
   |---|---|
   | Notion | `mcp.notion.com` |
   | Supabase | `mcp.supabase.com`, `localhost:54321/mcp`, or a command running `@supabase/mcp-server-supabase` |
   | Amplitude | `mcp.amplitude.com` or `mcp.eu.amplitude.com` |
   | Gmail | a claude.ai entry for Gmail, or `gmailmcp.googleapis.com` |
   | Easypanel | `https://<the panel's domain>/api/mcp` |

   Statuses: `✔ Connected`, `! Needs authentication`, `✘ Failed to connect`, and `⏸ Pending approval`
   for a `.mcp.json` server not yet approved. `get` also gives the entry's scope.

   **Never quote this output.** `list` and `get` print a local server's full command line and a remote
   server's headers, and a credential passed there shows in clear. Build the table below from it. If a
   credential shows, say once that this connector's credential sits where `claude mcp list` prints it,
   without repeating the value, and offer the route from its reference file that keeps it out.
   If the `claude` command is not on this shell's path, ask the owner to open `/mcp` and say which of
   the four connectors it lists, and with which status.

   **Copying another product's working setup** (the owner says "it works in my other project"): read
   that project's `.mcp.json` or `claude mcp get <name>` with the values masked: keys, URLs and
   variable names only, never a header value or an argument after `--access-token`. A token that
   reaches the transcript is a token to rotate: say so once.

2. **Connected in the CLI is not callable here.** A connector counts as usable only when this session
   has its tools: look in the tool list, including tools loaded on demand through tool search. Reasons
   a connector is connected elsewhere and absent here:
   - claude.ai connectors are fetched only when the session's sign-in is a claude.ai subscription
     login; not when `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN` or `apiKeyHelper` is active, nor with
     a token from `claude setup-token`;
   - claude.ai connectors are turned off by the `disableClaudeAiConnectors` setting or
     `ENABLE_CLAUDEAI_MCP_SERVERS=false`, one of them can be turned off for this project in `/mcp`, and
     an organization can block one;
   - a `.mcp.json` server waits for approval;
   - the server was added, or signed in, after this session started: it appears only after a restart
     (Step 4, "Plan one restart").
3. **Duplicates.** Two entries for the same service under different names both load, with two sets of
   tools. Keep one; turn the other off for this project in `/mcp`. The same name in several scopes
   loads once, from the first of: local, project, user, plugin, claude.ai.
4. **Report.**

   | Connector | Wanted (Step 2) | Installed (scope) | Authenticated | Tools in this session |
   |---|---|---|---|---|
   | Notion | question 1: yes | yes (user) | yes | yes |
   | Supabase | question 3: yes | no | | |
   | Amplitude | question 2: no | not wanted | | |
   | Gmail | yes, optional line | claude.ai | yes | no: session signed in with an API key |

## Step 4: connect each missing one

**Plan one restart, and say so before the first step.** A server added or signed in during this
session does not become callable in it: observed, a server added mid-session stayed absent until
Claude Code restarted, and a project-scoped server also waits for the owner's approval. So:

1. do every add (and every environment variable the owner sets) first, for all missing connectors;
2. then one restart of Claude Code: in an IDE, the whole IDE window, so the extension reads the new
   environment;
3. approve the project-scoped servers when asked (or in `/mcp`), sign in where a connector uses OAuth;
4. continue the conversation (`claude --continue`, or the IDE's session history). Setup resumes at
   Step 3 and re-checks everything.

For each wanted connector that is not usable, follow its reference file, in this order.

1. **Account.** If the owner has none: where to create it, the plan that is enough to start, and
   what it costs as the vendor's pricing page states it, with the date it was read. Prices change: if
   the owner is about to pay, send them to the pricing page.
2. **Add it.** The route and command from the reference file, with its scope and the reason for that
   scope:
   - **project** when the entry is a fact of this repository and holds no secret: the Supabase project,
     whose `.mcp.json` entry holds the URL and, on the token route, only a variable name. `.mcp.json` is
     committed;
   - **user** for a personal account used across products (Notion, Amplitude);
   - **local** for a personal account used for this product only, and for an entry that would hold a
     credential.

   Who runs it:
   - **No secret in the command or the file** (the OAuth routes of Notion and Amplitude, the Supabase
     entry with its variable name): show it, get the owner's OK, run it or write it, and say what it
     wrote where (`~/.claude.json` for user and local scope, `.mcp.json` for project). Then read the
     entry back: it must hold no credential. Gmail's default route has no command: it is connected on
     claude.ai.
   - **A token to put in the environment** (the Supabase default route): the owner creates it and sets
     the variable in their own terminal or system settings, as the reference file says. Not with `!` in
     this session: shell mode adds the command and its output to the conversation.
3. **Sign in, where the route uses OAuth.** The owner does it, after the restart: `/mcp`, select the
   server, authenticate in the browser. From a **regular terminal**, `claude mcp login <name>` does the
   same, and `--no-browser` prints the address to open when the machine has no browser (an SSH
   session). Prefer the terminal to an IDE extension for a sign-in: Supabase's documentation says to
   authenticate "In a regular terminal (not the IDE extension)", and a sign-in started from an IDE
   extension was observed failing. A claude.ai connector signs in on claude.ai. Give the step, then wait
   for the owner to say it is done.
4. **Least privilege.** Apply what the reference file names: Supabase scoped to one project and
   read-only; Gmail with sending denied; Notion and Amplitude through the account and its role. In
   Claude Code's permissions (`/permissions`), never allow a whole server (`mcp__<server>` or
   `mcp__<server>__*`): tools that change data stay on ask, tools that send are denied. Deny rules win
   over allow rules.
5. **Where the credential lives.** Always outside the repository:
   - a server signed in through Claude Code: its OAuth token is held by Claude Code ("stored securely
     and refreshed automatically"); `claude mcp logout <name>` clears it;
   - a claude.ai connector: held by claude.ai;
   - a token: in the owner's user environment (or a CI job's variables), referenced as `${VAR}` in
     `.mcp.json`, which Claude Code expands in a remote server's `url` and `headers`. Never literal in
     `.mcp.json`, never in the chat, never given to a server as a program argument (`claude mcp list`
     prints those). The variable must exist before Claude Code starts; an unset one is sent as the text
     `${VAR}` and the server answers 401.

   **If the owner pastes a secret in the chat,** say once that it is now in this conversation's
   transcript and that rotating it is advised. Never repeat it, never write it anywhere, never use it.
6. **Check, after the restart.** `claude mcp get <name>` shows `✔ Connected`, and the connector's tools
   are in this session (Step 3, point 2). Then Step 5 for it.

## Step 5: one harmless read each

For each usable connector, announce the read in one sentence (what it reads, where, read-only), run
it, and show the result in one line.

| Connector | The read | What is shown |
|---|---|---|
| Notion | find one page by a title the owner gives, or fetch one base the owner names | its title |
| Supabase | list the project's tables | how many, and one name. Never a row |
| Amplitude | list the projects the account can access | names and IDs (needed in Step 6) |
| Gmail | list the mailbox labels | how many. Never a message, never a draft |
| Easypanel | the last action of the service the owner names (`listActions`, `limit: 1`) | its status and commit message. Never a procedure that returns environment variables |

A read that fails: give the error in one line and check the reference file's traps before trying
again. A read that fails is not "connected".
