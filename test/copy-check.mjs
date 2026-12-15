#!/usr/bin/env node
// Copy that drifted once and confused users. Each rule names the one wording to keep, so the same
// rule never says two different things in two files again (see the plugin UX review, 2026-12).
//   node test/copy-check.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  if (n === 'evals' || n === 'node_modules' || n.startsWith('.git')) return [];
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = [...walk(join(ROOT, 'plugins/agentic-id')), ...walk(join(ROOT, 'cli')), join(ROOT, 'README.md')]
  .filter((f) => /\.(md|mjs)$/.test(f));

const RULES = [
  { re: /agentic_id_login|agentic_id_workspace|agentic_id_resolve/, why: 'no such tool on the hosted server: sign in from the host (/mcp) or with `agentic-id login`' },
  { re: /plugin options?\b(?! \(api_url\) are)/i, why: 'the plugin has no options; name the environment variable (AGENTIC_ID_API_KEY, AGENTIC_ID_URL) instead', skip: /cli\/lib\/client\.mjs$/ },
  { re: /ask Claude to sign you in/i, why: 'Claude cannot start a sign-in' },
  { re: /more than about 100 rows/, why: 'the hosted-tools limit for a pasted list is about 50 rows everywhere' },
  { re: /slower than a few seconds/, why: 'a call becomes a run after about 10 seconds (20 in the CLI)' },
  { re: /`discover` with `count_only/, why: 'teach `preview: true` as the free count; `count_only` is only the old name' },
  { re: /\bacme\.io\b|\bglobex\.com\b|\binitech\.com\b/, why: 'examples use made-up domains such as tallpinesoftware.com', skip: /\.mjs$/ },
];

let failures = 0;
for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n');
  for (const rule of RULES) {
    if (rule.skip?.test(f)) continue;
    lines.forEach((line, i) => {
      if (rule.re.test(line)) {
        failures += 1;
        console.log(`FAIL  ${relative(ROOT, f)}:${i + 1}: ${rule.why}`);
      }
    });
  }
}
console.log(`${files.length} files, ${RULES.length} copy rules checked`);
if (failures) { console.log(`copy-check: ${failures} problem(s)`); process.exit(1); }
console.log('copy-check: ok');
