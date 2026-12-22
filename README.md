# Agentic ID

**One open ID for every person, company and agent.**

Agentic ID is an open identity protocol and a shared ledger. Resolve any person or company to one stable ID, with the evidence behind the match. Anyone can look up an ID, and anyone can add verified links back.

Live today for US work identity and companies worldwide: 75M+ people and companies resolved and verified, used by 500+ teams. More regions and consumer identity come next, consent-gated.

Open spec, open code, community ledger. Started at [iCustomer](https://icustomer.ai).

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-orange) ![MCP](https://img.shields.io/badge/MCP-server-green)

[Quickstart](#quickstart) · [Why Agentic ID](#why-agentic-id) · [The ID](#the-id) · [Integrations](#choose-your-integration) · [The tools](#the-tools) · [Credits](#credits-and-guardrails) · [Other agents](docs/agents.md)

---

<p align="center">
  <img src="docs/assets/resolve.svg" width="820" alt="An agent asks who maya.chen@tallpinesoftware.com is. Agentic ID matches the hashed work email against the ledger and returns one stable ID, ic-7Qm2xN4vD6hWt0rK9bFc3Z, with the outcome known, confidence 0.97, no conflict, for 1 credit. The ID is recorded in the ledger.">
</p>

An agent asks who `maya.chen@tallpinesoftware.com` is. Agentic ID matches the hashed work email against the ledger and returns one stable ID (`ic-7Qm2xN4vD6hWt0rK9bFc3Z`), with what it matched on, how confident it is, and what it cost. Resolve returns the ID, not the person's details: `enrich` fills in the title and company. The example address and ID are made up.

## How this started

Agentic ID started inside iCustomer. We were building Growth Brain for growth teams, and every decision broke at the same step: one person showed up as five records across a CRM, a warehouse and three ad platforms. So we built an ID system for ourselves.

It has since resolved and verified 75M+ people and companies for 500+ teams. Identity shouldn't belong to one vendor, so we're opening the spec, the code and the ledger.

## The ledger

Agentic ID is an open ledger protocol. iCustomer runs the first node. The reference node is open source so anyone can run one.

| You can | How | Cost |
|---|---|---|
| **Look up** | Resolve any identifier against the shared ledger | 1 credit for an ID new to your workspace; free for one it already holds |
| **Contribute** | Add hashed keys and the evidence behind a link. Links enter the ledger only with evidence. Every contributor has a reputation score. | Free, and it makes resolution better for everyone |
| **Own** | Your records stay yours. The ledger stores hashed links, never raw data. | Free |

Ownership is layered. The person or company owns its ID and consent. Each brand owns its own relationship records. The ledger only connects them.

## Why Agentic ID

Most data tools look things up. An email goes in and a guess comes out. Agentic ID resolves: every person and company maps to one stable identity, and every link to that identity needs evidence.

**One ID per entity.** Start from an email, a LinkedIn URL, or a name plus company. You get the same ID whichever one you use.

**Evidence, not guesses.**
- Every match says what it matched on and how confident it is.
- Weak input comes back as `review` or `unresolvable`, with the reason and what to add.
- Identifiers that point at two records come back as a conflict. They're flagged, never merged.
- Every issued ID is recorded: which ID went to which workspace, for which request.

**A data co-operative.**
- Workspaces that contribute make resolution better for everyone in the network.
- A workspace can opt out and keep its keys private.
- A workspace's own facts and outcomes never leave it.
- Matching runs on hashed keys.

**Made for agents.** Hard credit caps on every call. Errors that tell the agent what to fix. Skills that teach the agent when to resolve, enrich, find or discover. Deliverability checks (`validate`) are one step in that flow.

<p align="center">
  <img src="docs/assets/how-it-works.svg" width="820" alt="Workspaces in the data co-operative send hashed identity keys into the shared ledger; one workspace keeps its keys private. Your agent calls resolve and gets back a stable ID with evidence, confidence and cost.">
</p>

## The ID

An Agentic ID is `ic-` followed by 22 letters and digits, for example `ic-7Qm2xN4vD6hWt0rK9bFc3Z`. It is the same ID in every workspace, and it stays the same whichever identifier you start from.

- **Entity types:** `person` and `company` today.
- **Identifiers accepted:** work email, LinkedIn URL, a name with a company, a company domain. Personal emails and phone numbers are held back before any call is made.
- **Every value has a level:** `verified` (proved by a direct check or something the person did), `corroborated` (independent sources agree), `claimed` (one source said so) or `contradicted` (newer evidence disagrees).
- **Every ID has a history:** `ledger` replays it with the hash chain re-checked; `facts` shows the evidence behind each value.

This repository holds the Claude Code plugin, its skills, evals and CLI (MIT). The written spec and the reference ledger node are not in this repository yet.

## Quickstart

Add **Agentic ID** from the Claude plugin directory. Then type `/mcp`, pick `plugin:agentic-id:agentic-id` and choose **Authenticate**. The iCustomer sign-in page opens in your browser; sign in and go back to Claude Code. There is nothing to configure: the plugin connects to the hosted Agentic ID server at `https://agenticid.icustomer.ai/mcp` and runs nothing on your computer.

Then ask:

> Resolve tallpinesoftware.com with Agentic ID.

```
tallpinesoftware.com   ic-7Qm2xN4vD6hWt0rK9bFc3Z   outcome: new   1 credit charged
```

The domain, ID and numbers above are an illustration. Every real answer carries its own `cost` block.

The plugin is Markdown and a pointer to the hosted server: it runs nothing on your computer.

The same folder also works as a Codex plugin and a Cursor plugin. Using Hermes, Pi or another agent? See [docs/agents.md](docs/agents.md).

## Choose your integration

Every surface calls the same API, with the same inputs, outputs, error codes and credits.

| Surface | Use it when | Get it |
|---|---|---|
| Claude Code plugin | You work in Claude Code | The Claude plugin directory |
| Hosted MCP server | Your agent speaks MCP over HTTP | `https://agenticid.icustomer.ai/mcp` |
| Agent Skills | Your agent reads SKILL.md | Link `plugins/agentic-id/skills/*` ([how](docs/agents.md)) |
| Command-line tool | CSV files, scripts, CI, agents without MCP | [docs/cli.md](docs/cli.md) |
| REST API | Any other language | `POST https://agenticid.icustomer.ai/v1/<verb>` ([routes](docs/cli.md#rest-api)) |

## The tools

Resolve is the core. Enrich, find, discover and lookalike build on resolved identities. Validate checks a mailbox before you send.

The hosted MCP server, which the Claude Code plugin connects to:

| Tool | What it answers | Credits |
|---|---|---|
| `validate` | Is this work mailbox real? | 1 per `valid`, `invalid` or `catch-all` answer; `unknown` and refused addresses are free |
| `resolve` | Who is this? A work email, LinkedIn URL, name with a company, or a domain, resolved to one stable ID | 1 per ID; 0 for one your workspace already holds |
| `enrich` | Title, company and work email for a person; industry, size, revenue and more for a company | 2 per person, 1 per company; nothing found, nothing charged |
| `find` | Who holds a role at a known company | 2 per person |
| `discover` | Which companies and people match your ideal customer profile, from filters or in plain words ("mid-size imaging centres in Texas") | 1 per company plus 2 per person; a count or a preview is free |
| `lookalike` | Which companies look like these seed companies | 1 per company |
| `facts` | How sure is Agentic ID about each value of this ID, and why | Free |
| `ledger` | What happened to this ID, with its hash chain re-checked | Free |
| `feedback` | Tell Agentic ID what happened to a value: bounced, replied, wrong person, left the company, confirmed | Free |
| `credits` | How many credits you have, what you spent and on what | Free |
| `topup` | A secure payment link to buy credits ($0.05 each, 100 to 200,000 at a time). Nothing is charged until you pay; the credits land seconds after | Free to ask |
| `run_status`, `run_results`, `run_export`, `run_cancel`, `run_resume` | Follow a big ask that carries on as a run: where it stands, the next results, a CSV link, stop it, carry on after a pause | Free (resuming spends again) |

Every paid tool takes `preview: true`: free, it says what the call would do and the most it could cost, with a plan you can run within 30 minutes. A call bigger than one answer (more than 25 people, 500 accounts or 1,000 emails, up to 50,000) or slower than about 10 seconds (20 in the command-line tool) carries on as a run: you get the first results and a run ID right away, and the rest keeps coming.

The command-line tool adds whole CSV files in and out, free worst-case estimates and API keys for scripts: see [docs/cli.md](docs/cli.md).

The `cost` block in every answer is authoritative. Exact arguments for every tool: [references/tools.md](plugins/agentic-id/skills/agentic-id/references/tools.md).

## Claude Code plugin

`plugins/agentic-id/` holds the connection to the hosted MCP server, the skills, the slash commands and a subagent. It is Markdown and JSON only and runs nothing on your computer, so it can be listed in Claude's plugin directory. Its own page, [plugins/agentic-id/README.md](plugins/agentic-id/README.md), says exactly what it sends, runs and stores.

| Component | What it does |
|---|---|
| Skill `agentic-id` | Picks the right tool, gives Claude the exact arguments, and applies the credit, level and B2B-only rules |
| Skill `agentic-id-credits` | Prices, free estimates and counts, caps, and how to read what was charged |
| Skill `who-matters` | A playbook: check, resolve, enrich, find and discover inside a budget agreed with you first |
| Skill `clean-a-list` | De-duplicate a lead or CRM file and check its emails, written back as extra columns |
| Skill `lookalike-prospecting` | From your best customers to a shared profile to a list of similar companies |
| Skill `trust-check` | Whether a record is safe to act on, and why two records are the same ID |
| Agent `lead-qualification` | Works a list of leads end to end inside a credit budget and returns a list grouped by account |
| Commands | `/agentic-id:agentic-id-login`, `/agentic-id:agentic-id-status`, `/agentic-id:agentic-id-clean-list <csv>`, `/agentic-id:agentic-id-usage` |

Every release bumps the plugin's version. To get one, in Claude Code: `/plugin`, then **Marketplaces**, `agentic-id`, **Update marketplace**. You can also turn on auto-update for the `agentic-id` marketplace there. The hosted server's changes, such as the Agentic ID card, reach you without an update. The plugin only carries the skills that tell Claude how to use them.

## Hosted MCP server

| Setting | Value |
|---|---|
| Transport | Streamable HTTP |
| URL | `https://agenticid.icustomer.ai/mcp` |
| Auth | Sign-in with your iCustomer account (OAuth 2.1 with PKCE; your agent opens a browser) |

```json
{ "mcpServers": { "agentic-id": { "type": "http", "url": "https://agenticid.icustomer.ai/mcp" } } }
```

## Credits and guardrails

You pay only for results delivered. Rejected input, misses and errors on our side are free.

- `max_credits` is a hard budget a call never exceeds. A call that could cost more than 10 credits is not sent without one (`cap_required`).
- The skills set `max_credits` on every paid call, never above a number you gave, and ask for one before anything over 10 credits.
- Every answer shows `cost.quoted_credits` (the most it could cost) and `cost.charged_credits` (what it did cost). A `discover` count or a `preview` is free.
- The skills make the agent report credits after each call, total them for multi-step work, and ask before raising a budget.

## Errors

JSON with a machine-readable code and a `fix` the agent can act on.

| Code | HTTP | Meaning |
|---|---|---|
| `request.invalid` | 400 | A missing, unknown or contradictory argument; `issues` names each one |
| `auth.missing_key`, `auth.invalid_key`, `auth.token_expired` | 401 | Not signed in, a wrong or revoked key, or a sign-in that ran out |
| `cap_required` | (not sent) | The call could cost more than 10 credits and has no `max_credits` |
| `credits.insufficient` | 402 | The wallet cannot cover the call; `available_credits` says what is left. Stop, do not retry; buy credits with `topup` |
| `topup.unavailable` | 503 | Buying credits is not available on this server; add credits through your iCustomer account |
| `purpose.not_allowed`, `pii.scope_required` | 403 | The data may not be used for this purpose, or the key cannot read contact values |
| `auth.sign_in_required` | 403 | Making or revoking API keys needs a signed-in user, not an API key |
| `intent.ambiguous` | 409 | A plain-language ask can mean more than one search; `readings` lists each. Nothing was charged: preview and pick one |
| `plan.expired` | 409 | A preview's plan is good for 30 minutes; a fresh one comes with the error |
| `run.not_found`, `key.not_found` | 404 | No run, or no active key, with that ID or prefix in this workspace |
| `identity.merge_blocked` | 409 | Two records disagree on a strong identifier. Nothing is merged |
| `idempotency.key_reused` | 422 | The key was already used with a different request |
| `rate_limited` | 429 | Retry after `retry_after_seconds` |
| `service.unavailable` | 503 | Nothing was charged. Try once more later |

Full list: [references/errors.md](plugins/agentic-id/skills/agentic-id/references/errors.md).

## Where your data goes

- **Work identifiers only.** Work emails, LinkedIn profile URLs, names with a company, company domains. Personal email addresses, phone numbers and malformed input are held back on your machine before any call is made, and the answer says how many were held back.
- **Requests go only to the server you configured.** Results come back into your agent's conversation. Handle them under your organisation's data policy. Contact values come back masked unless your key is allowed to read them.
- **The plugin keeps nothing on your computer.** Your credit history is the server's record: the `credits` tool or your iCustomer account.

## Editions

| Edition | What you get | Price |
|---|---|---|
| **Agentic ID** (open source) | Spec, SDK, CLI, plugin, reference node. Run it yourself. | Free |
| **Agentic ID Cloud** (hosted by iCustomer) | The shared ledger, resolution across 100+ independent sources, credits | Pay per use. Free credits to start. |
| **iCustomer Enterprise** | Agentic ID inside your own warehouse, ongoing monitoring, SLA and DPA, plus Growth Brain | Annual packs. [Talk to us](https://icustomer.ai). |

## Security, changes, license

- Security issues: please don't open a public issue; contact the iCustomer team through [icustomer.ai](https://icustomer.ai).
- Changes: [CHANGELOG.md](CHANGELOG.md). Tests, evals and releases: [docs/development.md](docs/development.md).
- License: MIT, copyright iCustomer. See [LICENSE](LICENSE).
