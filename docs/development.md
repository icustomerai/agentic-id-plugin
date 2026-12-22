# Developing the Agentic ID plugin

## Skills and evals

The skills are plain Agent Skills and work in any agent that reads SKILL.md. Skill changes are tested with `claude plugin eval` against synthetic mocks (`evals/`, kept outside the plugin folder), so evals need no API key, no credits and no real data.

```bash
./test/evals.sh                    # full suite
EVAL_QUICK=1 ./test/evals.sh       # 1 run per case, no baseline
./test/evals.sh --tag triggering   # one group
```

## Development

```bash
bash test/validate.sh                                      # everything below that needs no network
node --test test/v3-unit.test.mjs test/signin.test.mjs     # CLI unit tests, no network
node test/directory-check.mjs                              # plugin directory checks (rules for a non-Verified organization)
./test/evals.sh                                            # skill evals against mocks (model cost only)

# The plugin against the hosted server, after /mcp sign-in (one free call):
./test/e2e.sh
# A real CLI sign-in, with you at the browser:
AGENTIC_ID_URL=<url> test/real-signin.sh
```

```
plugins/agentic-id/                 the Claude Code plugin: Markdown and JSON only
  .claude-plugin/plugin.json        plugin manifest
  .mcp.json                         the hosted MCP server (https://agenticid.icustomer.ai/mcp)
  skills/                           portable Agent Skills
  agents/lead-qualification.md      subagent
  commands/                         slash commands
evals/                              skill evals and tool mocks (outside the plugin, so the directory doesn't scan them)
cli/                                the agentic-id CLI and its API client (plain Node.js, no packages), published to npm
docs/agents.md                      setup for Codex, Hermes, Pi and other agents
docs/v3.md                          running against a local V3 stack
docs/assets/                        README graphics and their generator
test/                               unit tests, directory checks, evals, sign-in checks
```

This repository is its own marketplace, named `agentic-id` (`.claude-plugin/marketplace.json`).

The root `package.json` publishes the CLI to npm as `agentic-id`. It ships only `cli/`, and its version always matches `plugin.json` (a unit test checks both). To release:

1. Bump the version in `package.json`, `plugins/agentic-id/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` and `CLIENT` in `cli/lib/client.mjs`, and merge.
2. Check the package: `npm pack --dry-run`.
3. Publish: in GitHub, open Actions, then **Publish CLI to npm**, then **Run workflow** on `main` with **Publish to npm** ticked. Or push a tag `v<version>` on the merge commit. Either way `.github/workflows/publish-npm.yml` runs the tests, installs the packed CLI and publishes. It needs the `NPM_TOKEN` repository secret. Left unticked, a run only checks and packs.
