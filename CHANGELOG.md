# Changelog

All notable changes to this marketplace and the `agentic-id` plugin (named `onesource` before 0.4.0). Versions follow
[Semantic Versioning](https://semver.org/).

## 0.11.3 - 2026-12-22

### Fixed
- **Plugin directory: setup steps in the plugin README.** The directory refused 0.11.2 for
  "`README.md` (install)" although the word "install" was nowhere in the plugin. "(install)" names a
  kind of text, not the word it found, and the likeliest cause is the README's numbered "Set up"
  steps, which 0.11.2 left as they were. The README now has no setup steps; it points to the
  `/agentic-id:agentic-id-login` and `/agentic-id:agentic-id-status` commands.
  `test/directory-check.mjs` blocks setup steps in the plugin README (6 hits on 0.11.2, 0 now).

## 0.11.2 - 2026-12-22

### Fixed
- **Plugin directory: word scan.** The directory's text check matches words, not commands. It
  flagged "install" in `README.md`, `skills/agentic-id/SKILL.md` and `skills/clean-a-list/SKILL.md`.
  The two skills no longer mention a separate tool the user installs; they say only that Claude never
  runs a program or script and uses the hosted tools. "Download link" and "shell commands" are
  reworded too. `test/directory-check.mjs` now blocks those words in plugin text (7 hits on 0.11.1,
  0 now).

## 0.11.1 - 2026-12-15

### Fixed
- **Plugin directory: text scan timed out.** The directory couldn't finish searching the plugin's
  text for commands and web addresses, so it didn't accept 0.11.0 automatically. About 80% of that
  text was eval cases and mocks. They now live in `evals/` at the repository root, outside the
  plugin folder; `test/evals.sh` copies the plugin and the evals together before it runs. The
  plugin's text went from about 450 KB to about 85 KB. `test/directory-check.mjs` blocks an
  `evals/` folder in the plugin and plugin text over 100 KB.
- The plugin README no longer shows install commands or the CLI's web address, and the clean-list
  command no longer mentions installing the CLI. The only web address left in the plugin's
  instructions is the hosted MCP server's.

## 0.11.0 - 2026-12-02

From a review of the plugin's user experience. No server change is needed.

### Fixed
- **Plugin directory: reviewed behaviour.** The directory held the plugin for a person because
  its skills had Claude run a little-known package (the `agentic-id` CLI) and mentioned signing in
  with an API key. The skills, commands and agent now use only the hosted tools; `clean-a-list`
  works a list about 50 rows at a time, and the plugin README only links the CLI as a separate
  tool. `references/cli.md` is gone. `test/directory-check.mjs` blocks CLI commands and API-key
  text in the plugin.
- **Plugin directory: files outside the allowed list.** The directory refused 0.10.0 for `mcp.json`:
  its server carried an OAuth extension, and another tool's MCP list may hold only plain remote
  servers. `mcp.json` now has just `type` and `url`; Codex signs in with `codex mcp login agentic-id`.
  `LICENSE` is now `LICENSE.md` as a precaution, since a file with no extension is not on the
  accepted list; the three manifests already say `"license": "MIT"`.
- **Plugin directory: images.** The automated review can't check images and refused
  `.claude-plugin/icon.png`. The icon moved to `assets/icon.png`, outside the plugin; the listing icon
  is uploaded in the portal, and the Cursor manifest no longer sets `logo`.
- **Plugin directory: install commands.** The repository README links the CLI's npm page
  instead of showing `npm install -g agentic-id`, as the directory asks.
- `test/directory-check.mjs` now blocks files with no extension, install commands, images or fonts
  in the plugin, and other tools' MCP lists that are not plain remote servers, so none comes back.
- **CLI sign-in messages that led nowhere.** They pointed to "plugin options" the plugin no longer
  has, to an `agentic_id_login` tool the hosted server does not offer, and to "ask Claude to sign
  you in", which Claude cannot do. They now say `agentic-id login` or the environment variable to
  set (`AGENTIC_ID_API_KEY`, `AGENTIC_ID_URL`).
- **`agentic-id find` with no role.** It refused a search the hosted tool allows. With no
  `--title`, `--seniority` or `--function` it now asks for everyone at the company, as the hosted
  tool does.

### Added
- `agentic-id find --title` (the hosted tool's name; `--role` still works) and `--function`.
- `agentic-id usage` runs `agentic-id workspace` instead of failing.
- `/agentic-id:agentic-id-status` makes one free `credits` call and says "connected, signed in"
  with the credits available. `/agentic-id:agentic-id-login` gives the steps for Claude Code,
  Cursor and other apps, and two things to try once signed in.
- Six evals for unhappy paths: not signed in, a data source down, a weekly credit limit, a run
  still going, a bounce to record as feedback, and an ambiguous plain-language ask.
- `test/copy-check.mjs` (run by `validate.sh`): wording that once differed between files is
  checked so it stays the same.

### Changed
- One wording per rule across the skills, agent, commands and READMEs: a call becomes a run after
  about 10 seconds (20 in the CLI); a pasted list over about 50 rows goes to the CLI (the agent
  said 100); `preview: true` is the free count for discover (`count_only` is the old name); a
  data source being down is free only for what it did not deliver.
- Budget asks: Claude asks once, with the arithmetic and a suggested number, and in apps with the
  Agentic ID card points to the card's own cap. The lead-qualification agent no longer cuts a
  plan quietly to 10 credits: it says what the whole plan costs and what to ask the user.
- Sign-in steps in the commands and the agent name the app (Claude Code, Cursor, other).
- The plugin README install line is the two-step `marketplace add` then `install
  agentic-id@agentic-id`, as in the main README.
- Examples use made-up domains (tallpinesoftware.com) instead of acme.io, globex.com and
  initech.com.

## 0.10.0 - 2026-11-29

Needs the hosted server with effort levels (API schema 1.3.0). Older servers refuse the unknown
`effort` argument, so release this after that server is live.

### Added
- **Effort levels.** Every paid tool takes `effort`: `low`, `medium` (the default), `high`,
  `xhigh` or `max`. It sets how many data partners are asked, how deep, whether results are
  merged across partners, and how many sources confirm a person's current employer. The skills
  say when to raise it (the user asks, or a call came back short), to preview the new quote
  first, and that it never charges past `max_credits`. The card's effort choice is the user's.
- **Session and weekly credit limits.** The skills explain `limited_by`, the free
  `usage_limit_reached` refusal with its reset time, runs paused on `usage_limit`, and the
  limits in the `credits` tool.
- **`--effort` on the CLI.** Every paid command, file runs and `--plan` take `--effort
  low|medium|high|xhigh|max`; left out, the server's default (`medium`) applies. A level it does
  not know exits 1 before anything is sent.
- **Why a call stopped short.** `stopped_early` codes: `budget_used`, `usage_limit_reached`,
  `source_budget`.

### Changed
- Every effort level now has other partners confirm an employer that only one source reported;
  a person placed elsewhere now is left out and not charged. The skills say so.
- `runs resume --source-cap` no longer refuses more than $50 on this machine: the server has no
  fixed run ceiling any more (a run's budget comes from its `max_credits`).
- The lead-qualification agent keeps the default effort unless the caller agreed to more, and
  stops on `usage_limit_reached`.

## 0.9.1 - 2026-11-27

### Added
- **The Agentic ID card.** In apps that support MCP Apps (Claude, ChatGPT, VS Code and others),
  the hosted server now shows each answer as an interactive card. The skills now say how to work
  with it: after a preview, the user approves the plan in the card with their own credit cap, and
  Claude does not run that `plan_id` itself unless asked in the chat. Apps without the card work
  as before. The card comes from the server, so no plugin code changed.

### Changed
- README: how to update the plugin (`claude plugin marketplace update agentic-id`, then
  `claude plugin update agentic-id@agentic-id`, or auto-update from `/plugin`).

## 0.9.0 - 2026-11-25

Brings the CLI and the skills up to the server's discover v2 API.

### Added
- **Previews and plans on every paid command.** `--preview` is free: what the call would do, the
  most it could cost, about how many results, whether it answers in one call or carries on as a
  run, and a plan ID good for 30 minutes. `--plan <id> --max-credits N` runs exactly that plan
  (a plan always needs `--max-credits`; exit 3 without one). `--count` on discover still works
  (it sends `count_only`, the old name). A preview is never capped and never charged.
- **Discover in plain words.** `agentic-id discover "mid-size diagnostic imaging centres in
  Texas" --preview` (or `--ask "..."`). The answer says how the request was read, and lists every
  reading when it could mean more than one search; a paid call on such a request is refused by
  the server, nothing charged, and the readings are printed. Filters given as well win.
- **New discover filters:** `--naics 621512` (2 to 6 digits; a short code covers its children)
  and `--sic 8071` (2 to 4 digits), checked on this machine before anything is sent.
  `--min-trust A|B|C|D` on discover and lookalike delivers only records at that grade or better;
  the rest are left out and not charged.
- **What each company is, and how far to trust it.** Accounts now show their industry, NAICS codes
  when known, "size from one source only" when only one source gives the size, and Agentic ID's
  trust grade and one-line summary, repeated as the server gives them. People and enriched rows
  show their trust grade too. How a plain word in a filter was read (`filters_read_as`) and why
  fewer came back than asked (`fewer_than_asked`) are printed.
- **Runs.** Asks bigger than one answer (more than 25 people, 500 accounts, 1,000 emails, up to
  50,000) or slower than 20 seconds carry on as a run. discover, find and lookalike print the
  first results, the run ID, where it stands in plain words and the commands to follow it (exit 0;
  3 when it is already paused for credits or its cap). New commands, all free except what a
  resumed run then delivers:
  - `agentic-id runs [--status running|paused|finished] [--limit N]`: this workspace's runs.
  - `agentic-id runs show <id>` (or `runs <id>`): status, progress, credits, parts.
  - `agentic-id runs results <id> [--out file.csv] [--wait]`: every result ready so far; `--wait`
    follows the run to its end with long polls. `--out` writes one CSV row per result, with trust
    as `trust_grade` and `trust_summary`.
  - `agentic-id runs cancel <id>`, `agentic-id runs resume <id> [--max-credits N] [--source-cap USD]`.
  - `agentic-id runs export <id> [--format csv|ndjson]`: a download link, good for an hour.
  Status in words: completed (everything asked for came), exhausted (fewer exist than asked, with
  the numbers and the reasons), running (with why it is waiting, if it is), paused (credits ran
  out, its own cap, or its paid-data budget, with what to run next), cancelled, failed.
- **API keys from the CLI.** `agentic-id keys` lists this workspace's keys by prefix, name and
  dates. `agentic-id keys create [--name laptop]` makes one and prints it once, with "copy it now:
  it will not be shown again"; it is printed to the terminal only, never to a log or a file.
  `agentic-id keys revoke <prefix>` stops one within 30 seconds. Making and revoking keys needs a
  sign-in: with an API key configured, the CLI says to run `agentic-id login` (and unset the key)
  before sending anything (exit 2); the server's own `auth.sign_in_required` exits 2 as well. A
  whole key given to `keys revoke` is refused on this machine and never repeated back.
- New fixes for `intent.ambiguous`, `intent.unclear`, `intent.unavailable`, `plan.not_found`,
  `plan.expired` (the fresh plan the server sends is printed), `run.not_found`,
  `run.not_finished`, `auth.sign_in_required`, `key.not_found`, `key.limit_reached` and
  `export.link_invalid`.
- The `lead-qualification` agent may use the hosted `run_status`, `run_results` and `run_cancel`
  tools, and reads a run to its end instead of treating its first page as the answer. It never
  resumes a paused run.

### Changed
- Paid calls ask the server to wait up to 20 seconds (`Prefer: wait=20`) before handing over a
  run. In file runs and other lists worked through in parts (validate, resolve, enrich), a part
  that carries on as a run is followed to its end and merged as before; a part whose run pauses
  (credits or a cap) stops the list there, marked partial.
- `find --limit` is no longer lowered to 25 on this machine: up to 50,000 is sent, and more than
  25 carries on as a run. `max_accounts` above 500 is no longer refused by the estimate.
- discover's filter names accepted on this machine now also include `revenue_min`, `revenue_max`,
  `founded_from`, `founded_to`, `funding_stage`, `revenue_range` and `job_function`, which the
  server already took.
- The skills, the tools, errors and CLI references and both READMEs describe previews, plans,
  plain-language discover, trust grades, runs and API keys. The rule that a discover count comes
  before any paid discover is unchanged.

## 0.8.0 - 2026-11-25

### Added
- **Buy credits from the CLI: `agentic-id topup <credits>`** (alias `buy-credits`). It calls
  `POST /v1/credits/topup` and prints the summary and a link to a secure payment page; the link is
  never opened for you. Nothing is charged until you pay there, and the credits land seconds after.
  One credit is $0.05; the server takes 100 to 200,000 at a time. A number that is not a whole
  number above 0 is refused before anything is sent (exit 1); the server's range check comes back
  as `request.invalid` (exit 4); `topup.unavailable` (a server that cannot sell credits) exits 4
  with a fix that points to the iCustomer account.
- **`agentic-id workspace` lists recent credit purchases** (credits, amount, status, ID) when the
  server sends `topups` in `GET /v1/credits`; older servers are unaffected.
- **Skills say how to buy credits**: when the user wants more credits or a call stopped on
  `credits.insufficient`, the hosted `topup` tool (or the CLI) returns a payment link; the model
  gives the user the link, never says the payment happened, and checks the balance with `credits`
  afterwards. `agentic-id-credits` has a new "Buying credits" section; `agentic-id`, its tools,
  CLI and errors references, and `/agentic-id:agentic-id-usage` point to it.

### Changed
- The wallet's own answers (`/v1/credits*`) are no longer read as a data source's bill: words such
  as "payment" in a top-up answer are passed on as sent.

## 0.7.1 - 2026-11-19

### Changed
- **The hosted Agentic ID service moved to `https://agenticid.icustomer.ai`** (was
  `https://onesource-v3.icustomer.ai`). `.mcp.json` now points at `https://agenticid.icustomer.ai/mcp`,
  and the CLI's default server, the REST examples and the docs use the new address. After updating
  the plugin, sign in again from `/mcp` → `plugin:agentic-id:agentic-id` → Authenticate.

## 0.7.0 - 2026-11-18

The plugin runs nothing on your computer, so it can be listed in Claude's plugin directory. It now
connects to the hosted Agentic ID MCP server. **Breaking for plugin users:** the local server, the
hooks and the bundled CLI are gone from the plugin.

### Why
Claude's plugin directory accepts nothing that runs on the user's computer from an organization
that is not Verified. The 0.6.0 submission was refused on five counts:
- `LOCAL_CODE_HOOK_COMMAND`: the hooks in `hooks/hooks.json`.
- `LOCAL_CODE_MCP_SERVER`: the local MCP server started from `.mcp.json`.
- `LOCAL_CODE_INLINE_SHELL`: the `!`-line in `/agentic-id:agentic-id-usage`.
- `LOCAL_CODE_TOOL_GRANT`: that command's `allowed-tools: Bash(...)`.
- `LOCAL_CODE_FILE_TYPE`: the `.mjs` files and the `agentic-id` script in the plugin folder.

### Changed
- **`.mcp.json` points at the hosted server**, `https://onesource-v3.icustomer.ai/mcp` (Streamable
  HTTP). Sign in from `/mcp` → `plugin:agentic-id:agentic-id` → Authenticate. The plugin options
  (`api_key`, `api_url`, `session_budget`, `confirm_above`) are gone.
- **Tool names are the hosted server's**: `validate`, `resolve`, `enrich`, `find`, `discover`,
  `lookalike`, `facts`, `ledger`, `feedback` (was `agentic_id_report`) and `credits` (was
  `agentic_id_workspace`: credits available, spend by tool, recent charges; free). `credits` needs
  the hosted server release that adds it (agentic-id-v3, branch `claude/mcp-credits-tool`). The skills, commands, agent
  and evals use them.
- **CSV files, estimates and batch de-duplication** have no hosted tool; the
  skills use the `agentic-id` CLI for them when it is installed (Claude Code asks before each
  command), or say how to get it.
- **Commands are plain instructions**: no inline shell and no pre-approved tools.
- **The CLI moved to `cli/`** at the repository root (was `plugins/agentic-id/server/` and
  `scripts/`). The npm package `agentic-id` ships it from there. `agentic-id usage` is gone with the
  local usage log; use `agentic-id workspace`.
- `test/directory-check.mjs` applies the rules for an organization that is not Verified by default
  (`--verified` for the old rules), so `test/validate.sh` catches these five findings before the
  portal does.

### Removed
- The local MCP server (`server/mcp.mjs`, `server/lib/tools.mjs`, `server/lib/list.mjs`) and its
  `agentic_id_list`, `agentic_id_resolve_many`, `agentic_id_workspace`, `agentic_id_estimate`,
  `agentic_id_login` and `agentic_id_status` tools.
- The hooks: budget guard, usage log, prompt hint and PATH setup; and `scripts/usage-summary.mjs`.
- `test/protocol.test.mjs` and `test/log-usage.test.mjs` (they tested the local server and hooks).

## 0.6.0 - 2026-11-16

Fixes from the Nov 15 retest, and the CLI on npm (`npm install -g agentic-id`).

### Fixed
- **Sign-in from Claude Code.** `agentic_id_login` started its helper from the old `bin/agentic-id`
  path, removed below, so the browser sign-in never opened. It now runs `scripts/agentic-id`,
  and a test checks the path exists.
- **Command names in the docs.** Every slash command is written with the plugin prefix, for example
  `/agentic-id:agentic-id-status`, which is the name Claude Code shows. A test keeps it that way.
- **`agentic_id_estimate` checks the arguments like the call would.** Arguments the call refuses
  (enrich by an id, an empty list, a personal email, find without an account) are refused by the
  estimate too, with the same fix, instead of "nothing to enrich". Enrich by id points to
  `agentic_id_facts`. The estimate still makes no paid calls.
- **The plugin can be saved to claude.ai.** Saving it failed with "Plugin contains a top-level
  bin/ directory": plugins hosted on claude.ai may not ship one. The `agentic-id` command moved
  from `bin/agentic-id` to `scripts/agentic-id`.

### Changed
- The command is put on PATH by a session-start hook (`hooks/add-to-path.mjs`) instead of by the
  `bin/` folder, so `agentic-id ...` still works by name in Claude Code. Where a host does not
  offer that, the skills give the full path.
- From a checkout the command is now `plugins/agentic-id/scripts/agentic-id`.
- The CLI can be installed on its own from npm: `npm install -g agentic-id`, no Claude Code needed.
  The root `package.json` publishes only the command and the modules it loads; a tag `v<version>`
  publishes it through `.github/workflows/publish-npm.yml`. A test keeps the package version equal
  to the plugin version and checks that every module the command loads is in the package.

## 0.5.2 - 2026-11-14

Fixes from the pre-launch test report.

### Fixed
- **Data-source names and bills never reach the user.** Every API answer and error now passes
  through `server/lib/shield.mjs`: vendor names are taken out of the text, `provider` / `plan`
  details are dropped, `total_at_provider` becomes `total_matching`, and a data source's own billing
  or quota message ("payment required", "balance $0", "4 sources failed") becomes one plain line:
  a data source was unavailable and nothing was charged for it (`source.unavailable`). The user's
  own wallet error (`credits.insufficient`) is kept as it is.
- **A wrong server URL no longer says "Not signed in".** With no credential, the client checks the
  address first and says `unreachable`, `not_agentic_id` or `bad_url`, with how to fix the URL.
  `agentic_id_status` and `agentic-id doctor` say the same.
- **Budget caps smaller than the list.** Validate and enrich send only what the cap can pay for,
  mark the rest `not_checked` / `not_run` (free), and say `partial: true`. They never report "done"
  for a run that stopped.
- **A batch failing part way** keeps what earlier batches paid for: the answer is partial with
  `stopped`, and a file run still writes every row. A partial file run exits non-zero.
- **Company lists.** `agentic_id_enrich` takes `companies`, and a contact with only a company on it
  is enriched as a company at 1 credit (it was priced and sent as a person at 2).
- **Personal data in the Company column** (an email, a phone number, Gmail) is held back on this
  machine and never sent.
- **Messy CSVs:** UTF-16 and Windows-1252 exports, Excel's `sep=` line, separators inside quotes,
  pipes, more German, French and Spanish headers, quoted names, and formulas after spaces or in
  full-width form.
- **Discover counts first** even when the user already gave a budget (skill rule, tool description
  and server instructions). The lookalike skill now triggers on "how would I find more accounts
  like ..." questions.

### Changed
- **The marketplace is named `agentic-id`** (it was `icustomer`, the same name as Growth Brain's
  marketplace, so one replaced the other). Install with
  `claude plugin marketplace add icustomerai/agentic-id-plugin` and
  `claude plugin install agentic-id@agentic-id`.
- docs/agents.md's Claude Code section described a remote MCP with `/mcp` sign-in; it now
  describes the local server, `/agentic-id:agentic-id-login` and the two plugin options.
- Eval mocks match what the plugin's server returns, and ship a `_tools.json` with the real tool
  schemas.

## 0.5.1 - 2026-11-14

### Changed
- **The default server is the hosted Agentic ID service** (`https://onesource-v3.icustomer.ai`), in the plugin
  option `api_url` and in the CLI when `AGENTIC_ID_URL` is not set. A new install now works after
  sign-in with nothing to configure. Before, the default was a local V3 stack
  (`http://127.0.0.1:3100`), so every new user had to type the address first.
- Developers on a local stack: set `api_url` in the plugin options, or `AGENTIC_ID_URL`, to
  `http://127.0.0.1:3100`. If you relied on the old default, set it now.
- **README rewritten for V3.** It described the hosted v2 endpoint: `did:agenticid:` IDs, five
  tools, `/mcp` sign-in, npm packages and an install command naming a repository that does not
  exist. It now shows `ic-` IDs, the real tools and prices, sign-in by asking Claude, the
  `icustomer` marketplace, the production address and the real error codes.
- **The README's terminal graphic** showed a `did:agenticid:` ID, a name and title coming back
  from resolve, and a cost of 0. It now shows what resolve returns: an `ic-` ID, the outcome, and
  1 credit (free when the workspace already holds the ID).

## 0.5.0 - 2026-11-13

The plugin runs on the Agentic ID V3 API. Breaking: the hosted v2 MCP endpoint is no longer used.

### Added
- **Sign in with an iCustomer account**, no API key needed: `/agentic-id:agentic-id-login` or `agentic-id login`
  (OAuth 2.1 with PKCE against the API; the session is kept in `~/.agentic-id/session.json` and
  renews itself for 30 days). `agentic-id logout` ends it. The API key option is now optional.
- `agentic_id_workspace` / `agentic-id workspace`: credits available and held, spend by tool, the
  latest grants and charges, IDs held, contributing or private.
- `agentic_id_report` / `agentic-id report`: bounced, replied, wrong person or confirmed for an ID
  the workspace holds; one, a list, or a CSV.
- Every paid call carries an idempotency key, so a dropped connection or a timeout inside the API
  is asked again without paying twice. Errors carry a `request_id`.

- `agentic_id_list`: a whole CSV in one tool call, run inside the plugin's own server (a key set in
  the plugin options never reaches shell commands). `agentic_id_login`: sign in or out from a tool
  call. `agentic_id_status` shows the credits available.
- **Approval before larger spends:** Claude Code asks the user to approve any call that could
  spend more than 10 credits (option "Ask before spending more than"). The session budget now
  prices calls that carry no cap.
- Fixes from system testing: a list resolve could exceed its cap and could crash after charging;
  the CSV writer dropped blank rows, repeated column names, extra cells, the BOM and CRLF, and
  turned phone numbers into text; the command could overwrite its input; an unrecognised email
  column was ignored silently; free-mail addresses on country domains (yahoo.de, hotmail.fr) were
  not held back; simultaneous commands could sign the user out while renewing; failed calls were
  missing from the usage log.

### Changed
- `.mcp.json` starts a bundled, dependency-free stdio MCP server (`server/mcp.mjs`) that calls the
  V3 public API (`/v1/*`) with an API key. OAuth sign-in through `/mcp` is gone until V3 offers it.
- Plugin options: `api_key` is now required; new `api_url` (default `http://127.0.0.1:3100`) and
  optional `session_budget`.
- IDs are `ic-...` and keys `ic-dev-...` / `ic-live-...`, as V3 issues them since its rename; `os_` IDs are
  refused locally. The CSV columns the CLI adds for enriched fields are `aid_<field>` and
  `aid_<field>_level`.
- Tool arguments and answers follow the V3 contract: `id` is an `ic-...` ID; resolve returns
  `outcome` (known, new, review, conflict, unresolvable); enrich returns `results[].fields[]` with a
  `level` per value; find and discover return `excluded` and `rejected`; discover takes
  `employees_min` / `employees_max` and `count_only`.
- Prices: find is 2 credits per person, an `invalid` validate answer is charged, resolve is 1 per
  ID (0 for an ID the workspace holds).
- Error codes are V3's (`auth.invalid_key`, `credits.insufficient`, `request.invalid`, ...).

### Added
- Tools: `agentic_id_resolve_many`, `agentic_id_lookalike`, `agentic_id_facts`, `agentic_id_ledger`,
  `agentic_id_estimate`, `agentic_id_status`.
- Local guards: personal emails and phone numbers never leave the machine; input is cleaned;
  repeats are paid once; calls over 10 credits need `max_credits`.
- CLI `agentic-id` in the plugin's `bin/`: every tool, CSV in and out for validate, resolve and
  enrich, `--dry-run`, `estimate`, `doctor`, exit codes.
- Skills `clean-a-list`, `lookalike-prospecting`, `trust-check`.
- Hook: optional per-session credit budget. Commands `/agentic-id:agentic-id-status`, `/agentic-id:agentic-id-clean-list`.
- Tests: unit tests for the bundled layer, a stdio protocol test, 8 new eval cases.

### Not yet updated
- The repository README and `docs/agents.md` still describe the v2 endpoint. See `docs/v3.md`.

## 0.4.0 - 2026-11-12

OneSource is now **Agentic ID**. Breaking: every name changed at once, with no aliases.

### Changed
- Marketplace `icustomer-onesource` is now `icustomer`; plugin `onesource` is now `agentic-id`.
  Install with `claude plugin install agentic-id@icustomer`.
- MCP server entry `onesource` is now `agentic-id` (`/mcp` → `plugin:agentic-id:agentic-id`).
- Tools `onesource_<verb>` are now `agentic_id_<verb>` (validate, resolve, enrich, find, discover).
  Needs an MCP server that serves the new names.
- Skills `onesource` and `onesource-credits` are now `agentic-id` and `agentic-id-credits`; command
  `/onesource-usage` is now `/agentic-id:agentic-id-usage`; the CLI binary is `agentic-id`.
- Local files move from `~/.onesource/` to `~/.agentic-id/` (usage log, API key). Env vars
  `ONESOURCE_*` are now `AGENTIC_ID_*`. Client header `x-onesource-client` is now `x-agentic-id-client`.
- API keys are now `ic-live-...` and IDs `ic-...` (iCustomer ID). Old `os_live_` keys and `os_` IDs
  are refused: ask for a new key.

**Migration:** uninstall `onesource@icustomer-onesource`, install `agentic-id@icustomer`, then sign in
again through `/mcp`. In API-key mode, get a new `ic-live-` key and set it with
`/plugin configure agentic-id@icustomer`.

The MCP endpoint (`https://mcp-onesource-development.icustomer.ai/mcp`) and the GitHub repository
keep their names for now.

## 0.3.1 - 2026-11-11

Fixes for the Claude plugin directory's validation report.

### Changed
- The MCP server URL is fixed in `.mcp.json` (`https://mcp-onesource-development.icustomer.ai/mcp`). The
  `server_url` option is gone: the directory has to be able to read the address. **Migration:**
  nothing to do if you kept the default; a custom `server_url` is no longer read.
- `/onesource-usage` pre-approves only its own script instead of any `node` command.
- The usage hook is declared as `command` plus `args`, and reads only `ONESOURCE_CONFIG_DIR` from the
  environment instead of taking the whole environment object.

### Added
- `privacyPolicyUrl` and the listing icon (`.claude-plugin/icon.png`).

## 0.3.0 - 2026-11-11

Ready for the Claude plugin directory: no blocking findings against the
[pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist).

### Changed
- API-key mode moved to a `userConfig` option. `api_key` is `sensitive`, so Claude Code keeps it in
  the system keychain and sends it as `x-api-key` through `${user_config.api_key}`. Left empty, the
  plugin signs in with OAuth as before.
- The server URL is the `server_url` option (default: the hosted development server) instead of the
  `ONESOURCE_MCP_URL` shell expansion, which the directory refuses.
- The client label is a fixed `x-onesource-client: claude-plugin/0.3.0` header.
- `displayName` "iCustomer OneSource" and `repository` in `plugin.json`.

### Removed
- `scripts/api-key-headers.mjs` (the `headersHelper`). It read a key from `~/.onesource/api-key` or
  the environment, which the directory holds for review. **Migration:** if you used the key file
  with the plugin, paste the key into `/plugin` → OneSource → **Configure options** → API key. The
  CLI still reads `~/.onesource/api-key`.

### Added
- `plugins/onesource/README.md` and `LICENSE`: the directory shows the plugin folder's README as the
  listing, and it now says everything the plugin sends, runs and stores.
- `test/directory-check.mjs`: the directory's automated checks (layout, manifest and name, README and
  license, file limits, MCP and hook commands, launchers, credentials, front matter), run by
  `validate.sh`.
- `test/e2e.sh` `E2E_MODE=plugin` runs the shipped `.mcp.json` with its options set through a 0600
  `--settings` file. `helper` still works as an alias.

## 0.2.0 - 2026-11-11

Tested end to end in Claude Code against the production OneSource backend.

### Changed
- Skills follow the backend's current routes (contact enrichment v3.1, company enrichment v3,
  advanced discovery v2):
  - enrich: companies (`account` / `accounts`), a `job_title` hint, and how to read the trust
    status (Enriched with email / Enriched / Not Enriched) and `outreach_ready`
  - enrich: the real `required_fields` names (`email`, not `work_email`, which the backend refuses)
  - find: roles are job titles; decision makers by default; a company domain is required
  - discover: keyword and tech-stack filters, accounts-only and persona modes, and the `dropped`
    reasons to widen a short result
- Prices measured live: find 1 per person (was "1-2, being finalised"), discover 1 per account
  plus 1 per contact, enrich 1 per contributing data source (about 2 per person).
- Version 0.2.0, so `claude plugin update` picks the changes up.

## Unreleased (before 0.2.0)

### Added
- Skill evals in `plugins/onesource/evals/`:
  - 4 triggering cases and 8 behaviour cases
  - synthetic mocks for all five tools
  - `test/evals.sh`, which always runs with `--no-publish` and a cost ceiling
  - `test/check-evals.mjs`, a static check now included in `validate.sh`
- `onesource` skill references:
  - `references/tools.md`: the exact arguments for each tool, the CLI equivalent and the fields to read back
  - `references/cli.md`: using OneSource through the CLI when the MCP tools are missing
  - `references/errors.md`: the full error catalogue
- `docs/agents.md`: per-agent setup (Claude Code API-key mode, Codex, Hermes, Pi, Muse Code).

- Animated README graphics (`docs/assets/resolve.svg`, `docs/assets/how-it-works.svg`). They use
  SMIL animation and no scripts. They are generated by `docs/assets/src/make-animations.mjs`, and
  every person and company in them is fictional, on domains checked to be unregistered.

- README sections for the CLI and for hybrid sign-in. The CLI part covers browser sign-in or an
  API key, CSV files with a whole-file budget, and `-o csv` / `jsonl`. Troubleshooting covers the
  stale "Needs authentication" state and version bumps.
- `onesource` skill: a file of more than about 100 rows goes through `onesource validate|enrich
  --file` when the CLI is available. `references/cli.md` covers `ONESOURCE_*` variables,
  `login` / `whoami` / `doctor`, `--file` budgets and the row statuses (`skipped`, `rejected`,
  `not_sent`).

### Changed
- Positioning:
  - OneSource is presented as ledger-based identity resolution (a verified ledger of 75M+ companies
    and people, grown by a data co-operative), not as email validation
  - resolve leads; validate is the pre-send check
  - covers the README, release notes, plugin and marketplace descriptions, and the `onesource`
    skill description
- README rewritten for developers:
  - quickstart with sample output
  - a "Choose your integration" table: plugin, MCP, skills, CLI (preview), SDK (preview), REST
  - examples across surfaces; auth, credits, errors and data-handling sections; how the skills are tested
- Skill `onesource` is shorter and points to its references. It now covers the CLI path and says
  what to do when results don't match the roles asked for.
- Skill `who-matters`:
  - budget example uses the higher find price (2 per person), matching `onesource-credits`
  - shrinks the plan to fit the budget
  - flags off-filter results
- Skill `onesource-credits`: explains reading the balance from `ledger.available_after` or
  `onesource credits`.

## 0.1.0 - 2026-11-04

First release as a standalone marketplace (`icustomer-onesource`), lifted from the `plugin/`
draft in the OneSource server repo and reworked.

### Added
- `onesource` MCP server (Streamable HTTP) defaulting to the development deployment,
  overridable with `ONESOURCE_MCP_URL`. Sign-in is OAuth; no static secret headers.
- Optional API-key mode through a `headersHelper` (`scripts/api-key-headers.mjs`) that sends
  `x-api-key` only when a key is configured in `~/.onesource/api-key` (or `ONESOURCE_API_KEY`
  outside plugin scope), for CI and headless use.
- Skill `onesource-credits`: development prices, how to estimate and cap spend, quoted vs charged.
- PostToolUse hook `hooks/log-usage.mjs`: one PII-free JSON line per OneSource call in
  `~/.onesource/usage.jsonl` (tool, outcome, error code, request id, credits).
- Command `/onesource-usage`: credits per tool and the last 20 calls from that log.
- `test/validate.sh` (manifest validation, JSON and frontmatter checks, unit tests) and
  `test/e2e.sh` (headless Claude Code against a live server).

### Changed
- Skill `onesource`: tool-choice table, verdict meanings, explicit credit rules (state credits,
  respect `max_credits`, always pass `limit` to find/discover), error-code table, B2B-only rule.
- Skill `who-matters`: agree scope and budget before the first paid call; credits table at the end.
- Agent `lead-qualification`: restricted tool list, default 50-credit ceiling without an explicit
  budget, stop-before-overspend loop, CSV output for long lists.
