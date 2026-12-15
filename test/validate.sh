#!/usr/bin/env bash
# Static checks for the Agentic ID plugin marketplace. No network, no credits, no secrets.
#   1. `claude plugin validate` on the marketplace and the plugin (skipped if unavailable)
#   2. every *.json file parses
#   3. skills, agents and commands carry frontmatter with a description
#   4. .mcp.json points only at the hosted https server, and the repo has no secret-looking values
#   5. the Claude plugin directory's pre-submission checks (test/directory-check.mjs), with the rules
#      for an organization that is not Verified: nothing in the plugin runs on the user's computer
#   6. test/hosts-check.mjs: the Claude Code, Codex and Cursor packagings agree (name, version, MCP)
#   7. test/copy-check.mjs: rules that once said different things in different files say one thing
#   8. unit tests for the agentic-id CLI (cli/), which is published to npm and not bundled in the plugin
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PLUGIN="$ROOT/plugins/agentic-id"
failures=0
pass() { printf '  ok    %s\n' "$1"; }
fail() { printf '  FAIL  %s\n' "$1"; failures=$((failures + 1)); }
skip() { printf '  skip  %s\n' "$1"; }

command -v node >/dev/null 2>&1 || { echo "node is required"; exit 1; }

echo "== claude plugin validate"
if command -v claude >/dev/null 2>&1 && claude plugin validate --help >/dev/null 2>&1; then
  for target in "$ROOT" "$PLUGIN"; do
    if out="$(claude plugin validate "$target" 2>&1)"; then
      pass "claude plugin validate ${target#"$ROOT"/}"
    else
      fail "claude plugin validate ${target#"$ROOT"/}"
    fi
    printf '%s\n' "$out" | sed 's/^/        /'
  done
else
  skip "claude CLI with 'plugin validate' not found"
fi

echo "== JSON files parse"
while IFS= read -r -d '' f; do
  if node -e 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))' "$f" 2>/dev/null; then
    pass "${f#"$ROOT"/}"
  else
    fail "${f#"$ROOT"/} is not valid JSON"
  fi
done < <(find "$ROOT" -name '*.json' -not -path '*/.git/*' -not -path '*/node_modules/*' -print0)

echo "== frontmatter"
for f in "$PLUGIN"/skills/*/SKILL.md "$PLUGIN"/agents/*.md "$PLUGIN"/commands/*.md; do
  if node -e '
    const t = require("fs").readFileSync(process.argv[1], "utf8");
    const m = t.match(/^---\n([\s\S]*?)\n---\n/);
    if (!m || !/^description:\s*\S/m.test(m[1])) process.exit(1);
    if (/SKILL\.md$|agents\//.test(process.argv[1]) && !/^name:\s*\S/m.test(m[1])) process.exit(1);
  ' "$f"; then pass "${f#"$ROOT"/}"; else fail "${f#"$ROOT"/} frontmatter needs name/description"; fi
done

echo "== no static secrets"
# Every header value is either a ${user_config.*} reference or a fixed, non-secret label; the
# API key reaches the server only through the sensitive api_key option.
if node -e '
  const fs = require("fs");
  const c = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  const servers = Object.values(c.mcpServers ?? {});
  if (!servers.length) process.exit(1);
  for (const s of servers) {
    if (s.command || s.type !== "http" || !/^https:\/\//.test(s.url ?? "") || s.headersHelper || s.headers) process.exit(1);
  }
' "$PLUGIN/.mcp.json"; then
  pass ".mcp.json: only the hosted https server, no local command, no headers"
else
  fail ".mcp.json must name only a remote https server (type http), with no command, headers or headersHelper"
fi
# A value that is only an UPPER_SNAKE env var name (Codex env_http_headers) is a reference, not a key.
if grep -RInE --exclude-dir=.git '(x-api-key"?\s*[:=]\s*"[A-Za-z0-9_-]{16,})|(sk-[A-Za-z0-9]{20,})|(ic-(live|test|dev)-[A-Za-z0-9_-]{8,})|(os_(live|test)_[A-Za-z0-9]{8,})' "$ROOT" \
  | grep -vE 'x-api-key"?\s*[:=]\s*"[A-Z][A-Z0-9_]*"' | grep -q .; then
  fail "secret-looking value found in the repo"
else
  pass "no secret-looking values in the repo"
fi

echo "== Claude plugin directory pre-submission checks"
if node "$ROOT/test/directory-check.mjs" "$PLUGIN" 2>&1 | sed 's/^/        /'; [ "${PIPESTATUS[0]}" -eq 0 ]; then
  pass "no blocking findings (holds are listed above for the reviewer)"
else
  fail "directory pre-submission checks"
fi

echo "== one plugin, every host (Claude Code, Codex, Cursor)"
if node "$ROOT/test/hosts-check.mjs" 2>&1 | sed 's/^/        /'; [ "${PIPESTATUS[0]}" -eq 0 ]; then
  pass "manifests, marketplaces and MCP files agree"
else
  fail "hosts check"
fi

echo "== copy rules (one wording per rule across skills, commands, CLI and README)"
if node "$ROOT/test/copy-check.mjs" 2>&1 | sed 's/^/        /'; [ "${PIPESTATUS[0]}" -eq 0 ]; then
  pass "no drifted copy"
else
  fail "copy check"
fi

echo "== eval suite (static: cases, graders, mocks; no model calls)"
if node "$ROOT/test/check-evals.mjs" 2>&1 | sed 's/^/        /'; [ "${PIPESTATUS[0]}" -eq 0 ]; then
  pass "evals (outside the plugin)"
else
  fail "eval suite"
fi

echo "== unit tests (node --test)"
if node --test "$ROOT/test/v3-unit.test.mjs" "$ROOT/test/signin.test.mjs" 2>&1 | grep -E '^(not ok|# (tests|pass|fail))' | sed 's/^/        /'; [ "${PIPESTATUS[0]}" -eq 0 ]; then
  pass "CLI: client, guards, operations, CSV, sign-in"
else
  fail "unit tests"
fi

echo
if [ "$failures" -eq 0 ]; then echo "validate.sh: all checks passed"; else echo "validate.sh: $failures check(s) failed"; fi
exit "$([ "$failures" -eq 0 ] && echo 0 || echo 1)"
