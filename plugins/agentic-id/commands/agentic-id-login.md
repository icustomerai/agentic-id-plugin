---
description: Sign in to Agentic ID with your iCustomer account, in the browser (no API key needed)
---

Explain to the user how to sign in, in a few short lines. You cannot start the sign-in yourself.
Give the steps for the app they are in:

- **Claude Code:** type `/mcp`, select `plugin:agentic-id:agentic-id` and choose **Authenticate**.
- **Cursor:** open Cursor Settings, go to the MCP section (Tools & MCP), and choose the sign-in
  button next to `agentic-id`.
- **Another app:** sign in to the `agentic-id` MCP server the way that app signs in to MCP servers.

The browser opens the iCustomer sign-in page. When it says they are signed in, they come back here.

If the Agentic ID tools are already in your tool list, the user may be signed in already: call the
`credits` tool (free) to check. When it answers, say they are connected, lead with the credits
available, and suggest two things to try, for example:

- "Is jordan.lee@tallpinesoftware.com a real address?" (`validate`, 1 credit)
- "Who leads marketing at tallpinesoftware.com? Two people, at most 4 credits." (`find`)

If they also use the optional `agentic-id` command-line tool, it has its own sign-in: they run
`agentic-id login` in a terminal (and `agentic-id logout` to end it).

Never ask the user for a password, a code or an API key in the chat: sign-in happens only in the
browser.
