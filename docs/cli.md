# Agentic ID command-line tool, REST API and API keys

This page is for scripts, CI jobs and agents without MCP. The Claude Code plugin does not use any of it.

## Command-line tool

The `agentic-id` command-line tool runs on its own; you do not need Claude Code. It needs Node.js 18 or later and pulls in no other packages. Check it works:

```bash
agentic-id --version
```

The CLI is separate from the Claude Code plugin: the plugin does not bundle it, and its skills never run it. You run it yourself for big files. From a checkout of this repository, run `cli/agentic-id`.

```bash
agentic-id login      # browser sign-in with your iCustomer account
agentic-id doctor     # checks Node, the sign-in or key, the server and what the caller can read
agentic-id workspace  # credits available, what was spent, the last charges, recent credit purchases (free)
agentic-id topup 1000 # a payment link for 1,000 credits ($50); printed, not opened. Nothing is charged until you pay
```

Single lookups:

```bash
agentic-id resolve --domain hubspot.com
agentic-id find tallpinesoftware.com --title "VP Marketing" --limit 2 --max-credits 4
agentic-id discover --country DE --industry software --min 100 --max 2000 --count    # a count is free
agentic-id discover "mid-size diagnostic imaging centres in Texas" --preview    # how it was read, what it could cost (free)
agentic-id discover --plan <plan id from the preview> --max-credits 200          # run exactly what was previewed
agentic-id discover --naics 621512 --country US --min-trust B --max-accounts 50 --max-credits 50
agentic-id estimate find tallpinesoftware.com --title "VP Marketing" --limit 5        # the most it could cost
```

Each company shows its industry, NAICS codes when known, whether its size rests on one source only, and Agentic ID's trust grade (A best, D worst) with a one-line reason. `--min-trust B` leaves out anything below B, free.

Big asks carry on as runs. More than 25 people, 500 companies or 1,000 emails (up to 50,000), or anything slower than about 20 seconds, prints its first results and a run ID, and keeps going on the server:

```bash
agentic-id runs                                   # your runs, newest first (free)
agentic-id runs show <run id>                     # where it stands, in plain words (free)
agentic-id runs results <run id> --out list.csv --wait   # follow it to the end and write every result (free)
agentic-id runs cancel <run id>                   # stop it; what came stays delivered
agentic-id runs resume <run id> --max-credits 3000       # carry on after it paused for credits or its cap
agentic-id runs export <run id>                   # a download link for every result, good for an hour
```

A run is `completed` (everything asked for came), `exhausted` (fewer exist than you asked for, and it says why), `running`, `paused` (credits or its cap ran out: top up or raise the cap, then resume), `cancelled` or `failed`.

API keys for scripts and CI, made by you while signed in (an API key cannot make or revoke keys):

```bash
agentic-id keys                     # this workspace's keys, by prefix (free)
agentic-id keys create --name ci    # a new key, shown once: copy it then, it is not shown again
agentic-id keys revoke ic-live-...  # stops working within 30 seconds
```

People whose employer Agentic ID cannot confirm yet come back flagged (a `!` line under the person) and are charged. Add `--confirmed-only` to `find` or `discover` to leave them out, free.

Lists (CSV in, CSV out):

```bash
agentic-id validate --file leads.csv --dry-run                  # what it would cost; sends nothing
agentic-id validate --file leads.csv --max-credits 200 --out leads.checked.csv
agentic-id resolve  --file leads.checked.csv --max-credits 500 --out leads.clean.csv
```

- **Budgets hold for the whole file.** With `--file`, `--max-credits` caps the entire run; rows not reached are marked and nothing more is charged.
- **Your file is kept.** The result is a new file with every original column and row, plus verdict, ID and duplicate columns. Repeated rows are paid once. Cells that would run as spreadsheet formulas are neutralised.
- **Personal emails never leave your machine.** They are held back and counted in the answer.
- **Machine output.** `--json` prints the full answer.
- **Exit codes.** 0 ok, 1 bad input (nothing sent), 2 key or sign-in problem, 3 credits or cap (also a run paused for them), 4 refused by the API, 5 unreachable.

`agentic-id --help` lists everything. 

## REST API

```bash
curl -s https://agenticid.icustomer.ai/v1/resolve \
  -H "Authorization: Bearer $AGENTIC_ID_API_KEY" -H "content-type: application/json" \
  -H "Idempotency-Key: <a new UUID per request>" \
  -d '{"identifiers":{"company_domain":"hubspot.com"},"max_credits":1}'
```

| Verb | Route |
|---|---|
| validate | `POST /v1/validate` |
| resolve | `POST /v1/resolve` |
| enrich | `POST /v1/enrich` |
| find | `POST /v1/find` |
| discover | `POST /v1/discover` |
| lookalike | `POST /v1/lookalike` |
| report an outcome | `POST /v1/feedback` |
| facts, history | `GET /v1/facts/{id}`, `GET /v1/ledger/{id}` |
| workspace, credits | `GET /v1/workspace`, `GET /v1/credits` |
| buy credits | `POST /v1/credits/topup` with `{"credits": 1000}`: returns a payment `url` |
| runs | `GET /v1/runs`, `GET /v1/runs/{id}`, `GET /v1/runs/{id}/results`, `GET /v1/runs/{id}/stream`, `POST /v1/runs/{id}/cancel`, `POST /v1/runs/{id}/resume`, `GET /v1/runs/{id}/export` |
| API keys (signed in) | `GET /v1/keys`, `POST /v1/keys` with `{"name": "ci"}`, `DELETE /v1/keys/{prefix}` |

A paid call answers `202` with a run (`run_id`, `status`, first `results`, `links`) when it is bigger than one answer or slower than `Prefer: wait=N` seconds (10 by default, at most 20).
The full description is served at `https://agenticid.icustomer.ai/v1/openapi.json`. Reusing an `Idempotency-Key` with a different body is refused (`idempotency.key_reused`); reusing it with the same body returns the first answer and charges once.

## Authentication

Every surface accepts a signed-in iCustomer account or an API key. Each signed-in account has a workspace and a credit wallet of its own; an API key belongs to one workspace and draws on that workspace's wallet.

| You are | Use | How |
|---|---|---|
| A person in Claude Code | Sign-in | Type `/mcp`, select `plugin:agentic-id:agentic-id` and choose **Authenticate** (`/agentic-id:agentic-id-login` shows the steps) |
| A person at a terminal | Sign-in | `agentic-id login`. Kept in `~/.agentic-id/session.json`, readable by you only; renews itself for 30 days |
| A script, CI job or headless agent | API key (`ic-live-...`) | Make one while signed in: `agentic-id keys create --name ci` (shown once). Then `AGENTIC_ID_API_KEY`, or the file named in `AGENTIC_ID_API_KEY_FILE`. A key, when set, is used instead of a sign-in |

Never put an API key in a URL, prompt, chat message or committed file. The skills tell agents never to ask for one in chat.
