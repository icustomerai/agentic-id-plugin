#!/usr/bin/env node
// One plugin, every host: checks that the Claude Code, Codex and Cursor packagings of
// plugins/agentic-id agree with each other and with the CLI. No network.
//
//   node test/hosts-check.mjs
//
// Files it holds together (see CLAUDE.md, "One plugin, three hosts"):
//   Claude Code  plugins/agentic-id/.claude-plugin/plugin.json, .mcp.json; .claude-plugin/marketplace.json
//   Codex        plugins/agentic-id/plugin.json, mcp.json;              .agents/plugins/marketplace.json
//   Cursor       plugins/agentic-id/.cursor-plugin/plugin.json (-> mcp.json); .cursor-plugin/marketplace.json
//   CLI          package.json, cli/lib/client.mjs (CLIENT)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN_DIR = 'plugins/agentic-id';
const P = (p) => join(ROOT, p);
const problems = [];
const fail = (msg) => problems.push(msg);
const json = (p) => {
  if (!existsSync(P(p))) return fail(`missing ${p}`), {};
  try {
    return JSON.parse(readFileSync(P(p), 'utf8'));
  } catch (e) {
    return fail(`${p} is not valid JSON: ${e.message}`), {};
  }
};

const claude = json(`${PLUGIN_DIR}/.claude-plugin/plugin.json`);
const portable = json(`${PLUGIN_DIR}/plugin.json`);
const cursor = json(`${PLUGIN_DIR}/.cursor-plugin/plugin.json`);
const claudeMcp = json(`${PLUGIN_DIR}/.mcp.json`);
const portableMcp = json(`${PLUGIN_DIR}/mcp.json`);
const claudeMkt = json('.claude-plugin/marketplace.json');
const codexMkt = json('.agents/plugins/marketplace.json');
const cursorMkt = json('.cursor-plugin/marketplace.json');
const pkg = json('package.json');
const clientSrc = existsSync(P('cli/lib/client.mjs')) ? readFileSync(P('cli/lib/client.mjs'), 'utf8') : '';

// Name: one name everywhere.
const name = claude.name;
for (const [where, value] of [
  ['plugin.json (Codex)', portable.name],
  ['.cursor-plugin/plugin.json', cursor.name],
  ['.claude-plugin/marketplace.json entry', claudeMkt.plugins?.[0]?.name],
  ['.agents/plugins/marketplace.json entry', codexMkt.plugins?.[0]?.name],
  ['.cursor-plugin/marketplace.json entry', cursorMkt.plugins?.[0]?.name],
]) if (value !== name) fail(`name: ${where} is "${value}", .claude-plugin/plugin.json is "${name}"`);

// Version: one version everywhere (plugin, marketplaces, CLI).
const version = claude.version;
for (const [where, value] of [
  ['plugin.json (Codex)', portable.version],
  ['.cursor-plugin/plugin.json', cursor.version],
  ['.claude-plugin/marketplace.json metadata', claudeMkt.metadata?.version],
  ['.claude-plugin/marketplace.json entry', claudeMkt.plugins?.[0]?.version],
  ['.cursor-plugin/marketplace.json metadata', cursorMkt.metadata?.version],
  ['.cursor-plugin/marketplace.json entry', cursorMkt.plugins?.[0]?.version],
  ['package.json', pkg.version],
  ['cli/lib/client.mjs CLIENT', clientSrc.match(/CLIENT = 'agentic-id-plugin\/([^']+)'/)?.[1]],
]) if (value !== version) fail(`version: ${where} is "${value}", .claude-plugin/plugin.json is "${version}"`);

// Marketplaces point at the plugin folder.
const norm = (p) => String(p ?? '').replace(/^\.\//, '').replace(/\/$/, '');
if (norm(claudeMkt.plugins?.[0]?.source) !== PLUGIN_DIR) fail('.claude-plugin/marketplace.json source is not ./plugins/agentic-id');
const codexSrc = codexMkt.plugins?.[0]?.source;
if (codexSrc?.source !== 'local' || codexSrc?.path !== `./${PLUGIN_DIR}`) fail('.agents/plugins/marketplace.json source must be { "source": "local", "path": "./plugins/agentic-id" }');
if (!codexMkt.plugins?.[0]?.policy?.installation || !codexMkt.plugins?.[0]?.category) fail('.agents/plugins/marketplace.json entry needs policy.installation and category');
if (norm(cursorMkt.plugins?.[0]?.source) !== PLUGIN_DIR) fail('.cursor-plugin/marketplace.json source is not plugins/agentic-id');
if (!cursorMkt.owner?.name) fail('.cursor-plugin/marketplace.json needs owner.name');

// MCP: the same servers and URLs in both files; remote only; portable file declares its transport.
const claudeServers = claudeMcp.mcpServers ?? {};
const portableServers = portableMcp.mcpServers ?? {};
const keys = (o) => Object.keys(o).sort().join(',');
if (keys(claudeServers) !== keys(portableServers)) fail(`MCP servers differ: .mcp.json has [${keys(claudeServers)}], mcp.json has [${keys(portableServers)}]`);
for (const [server, cfg] of Object.entries(portableServers)) {
  if (cfg.type !== 'streamable-http') fail(`mcp.json ${server}: type must be "streamable-http" (the portable format names the transport)`);
  if (cfg.command) fail(`mcp.json ${server}: no local command; the server is hosted`);
  if (cfg.url !== claudeServers[server]?.url) fail(`mcp.json ${server}: url ${cfg.url} differs from .mcp.json ${claudeServers[server]?.url}`);
  if (!/^https:\/\//.test(cfg.url ?? '')) fail(`mcp.json ${server}: url must be https`);
}
if (portableMcp.$schema !== 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json') fail('mcp.json needs the agent-plugins mcp $schema');
if (portable.$schema !== 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json') fail('plugin.json (Codex) needs the agent-plugins plugin $schema');

// Cursor manifest paths exist and stay inside the plugin.
for (const field of ['skills', 'agents', 'commands', 'mcpServers', 'logo']) {
  const value = cursor[field];
  if (typeof value !== 'string') continue;
  if (value.includes('..') || value.startsWith('/')) fail(`.cursor-plugin/plugin.json ${field}: path must be relative and inside the plugin`);
  else if (!existsSync(join(P(PLUGIN_DIR), value))) fail(`.cursor-plugin/plugin.json ${field}: ${value} does not exist`);
}

// Skills: Codex and Cursor key skills by their front-matter name, which must be the folder name.
for (const dir of readdirSync(P(`${PLUGIN_DIR}/skills`))) {
  const file = P(`${PLUGIN_DIR}/skills/${dir}/SKILL.md`);
  if (!existsSync(file)) continue;
  const fm = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const skillName = fm.match(/^name:\s*["']?([^"'\n]+)/m)?.[1]?.trim();
  if (skillName !== dir) fail(`skills/${dir}/SKILL.md: name "${skillName}" must equal the folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dir)) fail(`skills/${dir}: skill names are lowercase kebab-case`);
}

// Agents: host-neutral front matter. `tools` lists are compared literally and MCP tool names
// differ per host, so agents leave `tools` out (use `disallowedTools` to take tools away).
for (const file of readdirSync(P(`${PLUGIN_DIR}/agents`)).filter((f) => f.endsWith('.md'))) {
  const fm = readFileSync(P(`${PLUGIN_DIR}/agents/${file}`), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  if (/^tools\s*:/m.test(fm) && /mcp__/.test(fm)) fail(`agents/${file}: tools lists MCP tools by a host-specific name; leave tools out`);
}

console.log('Hosts check: Claude Code, Codex, Cursor');
if (problems.length) {
  for (const p of problems) console.log(`  FAIL  ${p}`);
  process.exit(1);
}
console.log(`  ok    ${name}@${version}: manifests, marketplaces, MCP files, skills and agents agree`);
