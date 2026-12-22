# Agentic ID for Claude Code

Agentic ID is iCustomer's B2B identity service. This plugin connects Claude Code to iCustomer's
hosted Agentic ID MCP server, so Claude can resolve a person or company to one stable Agentic ID,
check a work mailbox, enrich a contact or company, find people in a role, build account lists from
your ideal customer profile, de-duplicate leads, and say how far each value can be trusted.

The plugin is only instructions for Claude (six skills, one agent, four commands) and the address
of the hosted server. It runs nothing on your computer.

## What it connects to

One remote MCP server, run by iCustomer: `https://agenticid.icustomer.ai/mcp`. You sign in with
your iCustomer account (OAuth, in your browser).

## Where values come from, and how to opt out

Agentic ID is an identity registry, not a data vendor. It keeps a signed ledger of stable IDs and
the evidence behind each match. It does not sell lists.

- **Sources.** Values come from 100+ licensed data partners, through our Data Aggregator, and from
  the oGraph Data Cooperative, under a data processing agreement. Each value records its source.
  Agentic ID runs mailbox checks directly.
- **Legal basis.** Person records are US work identities only; personal email addresses are
  refused. Every call runs under a declared business purpose, and iCustomer processes
  work-contact values for that purpose under legitimate interests. Each value keeps the usage
  terms of its source. Phone numbers and profile links are masked unless your workspace may read
  them.
- **Opt out.** Anyone can email privacy@icustomer.ai to ask what Agentic ID holds about them, have
  it erased, or opt out, under laws such as CCPA/CPRA and GDPR. The data is erased and hidden from
  every workspace, the erasure is recorded in the ledger, the request is passed to the data
  partners that supplied it, and the requester gets a receipt.

## What you get

- **Tools:** `validate`, `resolve`, `enrich`, `find`, `discover`, `lookalike` (paid, in credits),
  and `facts`, `ledger`, `credits`, `feedback`, `topup` and the run tools (free).
- **Trust levels:** every value is marked verified, corroborated, claimed or contradicted, and
  Claude shows the level with it.
- **Budgets:** every paid call carries a `max_credits` cap the server never exceeds. Claude asks
  you before any call that could cost more than 10 credits and tells you what was charged.
- **Commands:** `/agentic-id:agentic-id-login`, `/agentic-id:agentic-id-status`,
  `/agentic-id:agentic-id-clean-list`, `/agentic-id:agentic-id-usage`.

## Your account

Agentic ID needs an iCustomer account, and a new workspace starts with free credits. In Claude Code
and Cursor, `/agentic-id:agentic-id-login` explains how to sign in and
`/agentic-id:agentic-id-status` shows the connection and your credits; in any app, you can ask
Claude the same things.

A first question to ask: "Is jordan.lee@tallpinesoftware.com a real address?" (1 credit)

Never paste a password, code or API key into the chat. Claude will never ask for one.

## What the plugin sends and stores

Claude Code sends the arguments of each Agentic ID call (work emails, LinkedIn profile URLs,
person and company names, domains, search filters and `max_credits`) to the hosted server above,
and nothing else. Claude is told never to send personal emails or personal phone numbers. Results
come back into your conversation; handle them under your organisation's data policy. The plugin
stores nothing on your computer.

## Support and license

Questions: ask your iCustomer team or open an issue in the plugin's GitHub repository.
MIT license, copyright iCustomer. See [LICENSE.md](LICENSE.md).
