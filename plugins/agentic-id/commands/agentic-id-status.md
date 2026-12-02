---
description: Check the Agentic ID connection - whether the hosted server is connected and signed in, and the credits available
---

Check the connection for the user and answer in two lines at most.

1. If the Agentic ID tools are in your tool list, call the `credits` tool (free, `limit: 0`).
   - It answers: say "Agentic ID is connected and signed in", then the credits available (and any
     held by calls still running). Nothing else is needed.
   - It answers that the user is not signed in, or the sign-in expired: give the sign-in steps
     from `/agentic-id:agentic-id-login` for the app they are in.
2. If the tools are not in your tool list, the server is not connected or not signed in yet. Give
   the same sign-in steps (Claude Code: `/mcp`, select `plugin:agentic-id:agentic-id`,
   **Authenticate**; Cursor: Cursor Settings, MCP, sign in next to `agentic-id`).

Never make a paid call to test the connection.

If they use the optional `agentic-id` command-line tool, `agentic-id doctor` checks its own sign-in,
the server and what it can read. Run it only if they ask (check first with `agentic-id --version`).

Never ask the user to paste an API key, password or code into the chat.
