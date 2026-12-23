# Agentic ID plugin (Claude Code, Codex, Cursor) and CLI

This repo publishes one plugin folder, `plugins/agentic-id`, to three hosts, plus the `agentic-id`
CLI to npm. The plugin is instructions (skills, one agent, commands) and the address of the hosted
MCP server `https://agenticid.icustomer.ai/mcp`. It runs nothing on the user's computer.

Every change must leave the plugin acceptable to the Claude plugin directory, Codex and Cursor
**without a fix-up round**. The rules below are enforced by `bash test/validate.sh`, which CI
(`.github/workflows/validate.yml`) runs on every push and pull request. Run it before you say a
change is done; a failure there is a failure, not a warning to explain away.

## Commands

- `bash test/validate.sh`: everything below, plus the eval suite and CLI unit tests. Must pass.
- `node test/directory-check.mjs`: the Claude plugin directory's pre-submission rules, for an
  organization that is **not Verified** (iCustomer today). `--strict` also fails on reviewer holds.
- `node test/hosts-check.mjs`: the Claude Code, Codex and Cursor packagings agree.
- `claude plugin validate plugins/agentic-id` and `claude plugin validate .`: schema. Ignore its advice
  to add a `/plugin install` line to the plugin README: the directory refuses that text (rule 12).

## One plugin, three hosts

| Host | Plugin manifest | MCP file | Marketplace |
| --- | --- | --- | --- |
| Claude Code | `plugins/agentic-id/.claude-plugin/plugin.json` | `.mcp.json` | `.claude-plugin/marketplace.json` |
| Codex | `plugins/agentic-id/plugin.json` (agent-plugins schema, `extensions.com.openai`) | `mcp.json` | `.agents/plugins/marketplace.json` |
| Cursor | `plugins/agentic-id/.cursor-plugin/plugin.json` | `mcp.json` (via `mcpServers`) | `.cursor-plugin/marketplace.json` |

- Skills work on all three hosts. Commands and the agent work in Claude Code and Cursor only; Codex has
  neither. Anything a Codex user needs goes in a skill, never only in a command or the agent.
- Change one, change all: name, version, description, server URL. `.mcp.json` and `mcp.json` list the
  same servers and URLs; `mcp.json` keeps `"type": "streamable-http"` and its `$schema`,
  and each server has only `type` and `url`: no `extensions` or oauth block, no `${...}`. The directory
  refused `mcp.json` with an OAuth extension (2026-12-07); Codex signs in with `codex mcp login agentic-id`.
- **Version bump** touches every file `test/hosts-check.mjs` lists: the three plugin manifests, the
  three marketplaces, `package.json` and `CLIENT` in `cli/lib/client.mjs`. Add a `CHANGELOG.md` entry.

## Never break (each was refused or flagged by a directory)

1. **Nothing runs on the user's computer.** No hooks, no MCP server started as a command, no
   `headersHelper`, no scripts or executables in the plugin folder, no inline shell (`` !`cmd` `` or a
   ` ```! ` block) in skills or commands, `allowed-tools` only `Read`, `Grep`, `Glob`, `LS`. Files in
   the plugin folder are Markdown, text, JSON or YAML only, each with an extension (so the licence is
   `LICENSE.md`). No images or fonts: the automated review can't check them and accepts them only as
   they are in the live version (AUTO_REFUSED for `.claude-plugin/icon.png`, 2026-12-08). The listing
   icon is uploaded in the portal; the file is kept at `assets/icon.png`, outside the plugin, and the
   Cursor manifest sets no `logo`. The CLI lives in `cli/`, outside the plugin, and is never bundled.
2. **Name tools by their short name** (`validate`, `resolve`, ...). Never write
   `mcp__plugin_agentic-id_agentic-id__<tool>` or any `mcp__...` in skills, agents or commands: only
   Claude Code builds that name (MCP_TOOL_NAME_CLAUDE_CODE_ONLY). An agent leaves `tools` out and
   takes tools away with `disallowedTools`. `evals/` graders (at the repository root) may use the Claude Code name; they
   only run under `claude plugin eval`.
3. **No download-and-execute text** anywhere the directory reads: every text file in the plugin and
   the repository `README.md` (RUNTIME_FETCH_EXEC). No `npx`, `bunx`, `uvx`, `pnpm dlx`, `yarn dlx`,
   `pipx run`, `curl ... | sh`, `bash <(curl ...)`, `iwr ... | iex`, or `$(...)` on a `curl` line. No
   install commands either (`npm install -g`, `pip install`, `brew install`, ...): the directory flagged
   `npm install -g agentic-id` in the repository README and asks to point to the tool's own install
   instructions instead. The plugin and the repository README neither link nor describe installing the
   CLI (2026-12-22); its docs, the REST API and API keys live in `docs/cli.md`, tests and releases in
   `docs/development.md`.
4. **The name stays `agentic-id`.** The directory flags it as close to other listings
   (NAME_CONFUSABLE); we keep it and appeal (decided 2026-11-30). Do not change `name`, `displayName`
   or `author.name` without the founders: a rename changes every command prefix, and once live it
   needs an email to directory@anthropic.com first.
5. **No secrets, no real people.** No API keys, tokens or headers with credentials anywhere; sign-in is
   OAuth. Examples use made-up people and domains (tallpinesoftware.com), never a real lead or customer.
6. **Front matter parses everywhere.** Skill `name` equals its folder name, lowercase kebab-case.
   Every skill, agent and command has a `description`; quote it if it contains `: ` or ` #`.
7. **Sources, legal basis and opt-out stay in the plugin README.** The tools return named people's
   work contacts, so the directory requires all three ("Business contacts without sources, basis and
   opt-out"). Keep the section "Where values come from, and how to opt out": licensed data partners
   and the oGraph Data Cooperative, legitimate interests, and opt-out at privacy@icustomer.ai. A privacy-policy link alone
   is not enough. Wording changes to that section need the founders' sign-off. Agentic ID is an
   identity registry, not a data vendor; say so, and never describe it as selling data.
8. Paths in manifests start with `./` (or are plain relative), stay inside the plugin, never `..`.
9. **Claude never runs the CLI or uses an API key from the plugin.** The directory holds a plugin for
   a person when it has Claude run a little-known package or sign in with a key (review flag,
   2026-12-10). Skills, commands and the agent use the hosted tools only; lists go through the
   `clean-a-list` skill about 50 rows at a time. Nothing in the plugin tells Claude to run, install or
   check for the CLI; the repository README (outside the plugin) is where it is described.
10. **Keep the plugin's text small.** The directory searches every text file in the plugin for
   commands and web addresses; when there is too much text the search times out and the version is
   not accepted (2026-12-15). Evals and mocks live in `evals/` at the repository root, never in the
   plugin folder (`test/evals.sh` copies them in to run). Plugin text stays under 100 KB. The plugin
   README shows no install commands and no web addresses besides the MCP server's.
11. **No flagged words in plugin text** (2026-12-22). The directory's text check matches words: no
   "install", package-manager names (npm, pip, brew), "download", "shell"/"terminal", settings or
   agent file names (`.mcp.json`, `CLAUDE.md`), hook names, Claude Code flags, character codes or
   `${...}` options in any Markdown or text file in the plugin. Say "Claude never runs a program or
   script" instead of describing a separate tool. Manifest fields a host needs (`$schema`,
   `"mcpServers": "./mcp.json"`, `disallowedTools: Bash`, `$ARGUMENTS` in commands) stay; explain
   them in an appeal if they are flagged.
12. **No setup steps in the plugin README** (2026-12-22). The portal refused 0.11.2 for "`README.md`
   (install)" with no "install" in the plugin: the word in brackets names a kind of text, not the
   word found. The scan fetched only the plugin folder, so a `README.md` it names is
   `plugins/agentic-id/README.md`. No setup heading, numbered steps, "add the plugin", `/mcp` or
   `/plugin` steps there; sign-in steps live in the login command and the skills. The portal does
   not show the line, so this is the likeliest cause, not a confirmed one.

Listing-only keys are fine: `privacyPolicyUrl` in the Claude manifest is read by the directory and
ignored by Claude Code (UNKNOWN_KEY, no action).

## When a directory reports something new

Add the rule to `test/directory-check.mjs` (Claude) or `test/hosts-check.mjs` (Codex, Cursor) with
the portal's code in the message, check that it fails on the old commit, then fix the plugin and add a
line to "Never break". The portal stays the source of truth; the local checks exist so the same
finding never comes back.

## Copy

The plugin, READMEs and docs are public. The first-party graph is **oGraph**; the upstream router is
the **Data Aggregator** and providers are "data partners". OneSource, Jev and Decision OS are internal
names and never appear here. Provider names in tool answers (`said_by`, `source`) are a feature; keep
them.
