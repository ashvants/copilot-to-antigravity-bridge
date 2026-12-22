#!/usr/bin/env node
/**
 * Copilot Workspace Bridge — zero-dependency Node.js ESM converter.
 *
 * Converts VS Code / GitHub Copilot workspace customizations (.github/)
 * into native Antigravity customizations (.agents/) without modifying .github/.
 *
 * Requires Node.js 18+ and zero external dependencies.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RULE_BYTE_LIMIT = 24_000;

export const COPILOT_TOOL_MAP = Object.freeze({
  read: ['read_file'],
  search: ['read_file'],
  find: ['read_file'],
  grep: ['read_file'],
  glob: ['read_file'],
  list: ['read_file'],
  edit: ['edit_file', 'write_file'],
  write: ['edit_file', 'write_file'],
  create: ['edit_file', 'write_file'],
  execute: ['run_command', 'manage_task'],
  run: ['run_command', 'manage_task'],
  terminal: ['run_command', 'manage_task'],
  bash: ['run_command', 'manage_task'],
  shell: ['run_command', 'manage_task'],
  agent: ['invoke_subagent', 'send_message'],
  subagent: ['invoke_subagent', 'send_message'],
  web: ['search_web'],
  fetch: ['search_web'],
  search_web: ['search_web'],
  todo: ['update_steps'],
});

export const NATIVE_ANTIGRAVITY_TOOLS = new Set([
  'read_file',
  'edit_file',
  'write_file',
  'run_command',
  'manage_task',
  'invoke_subagent',
  'send_message',
  'search_web',
  'update_steps',
  'update_focus',
  'define_subagent',
  'manage_subagents',
  'schedule',
  'ask_question',
]);

const COPILOT_AGENT_ONLY_KEYS = new Set([
  'user-invocable',
  'disable-model-invocation',
  'handoffs',
  'target',
  'argument-hint',
  'infer',
  'metadata',
]);

const COPILOT_SKILL_FLAGGED_KEYS = new Set([
  'disable-model-invocation',
  'user-invocable',
  'argument-hint',
]);

const COPILOT_HOOK_EVENT_MAP = Object.freeze({
  sessionstart: 'SessionStart',
  userpromptsubmitted: 'PreInvocation',
  userpromptsubmit: 'PreInvocation',
  preinvocation: 'PreInvocation',
  postinvocation: 'PostInvocation',
  pretooluse: 'PreToolUse',
  posttooluse: 'PostToolUse',
  agentstop: 'Stop',
  stop: 'Stop',
});

const GROUPED_HOOK_EVENTS = new Set(['PreToolUse', 'PostToolUse']);

const PROSE_TOOL_PATTERNS = [
  { name: 'read', regex: /`read`/g },
  { name: 'edit', regex: /`edit`/g },
  { name: 'execute', regex: /`execute`/g },
  { name: 'search', regex: /`search`/g },
  { name: 'web', regex: /`web`/g },
  { name: 'todo', regex: /`todo`/g },
  { name: 'agent', regex: /`agent`/g },
  { name: 'write_agent', regex: /`write_agent`/g },
  { name: 'run_in_terminal', regex: /`run_in_terminal`/g },
  { name: 'replace_string_in_file', regex: /`replace_string_in_file`/g },
  { name: 'grep_search', regex: /`grep_search`/g },
  { name: 'file_search', regex: /`file_search`/g },
  { name: 'semantic_search', regex: /`semantic_search`/g },
];

const ANTIGRAVITY_MODEL_TIERS = new Set(['inherit', 'flash_lite', 'flash', 'pro']);

/**
 * Normalize path separators to forward slashes for deterministic cross-platform output.
 */
export function toPosix(p) {
  return p.split(path.sep).join('/');
}

/**
 * Convert an arbitrary filename stem or label into a clean kebab-case slug.
 */
export function toSlug(input) {
  const cleaned = String(input || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'item';
}

/**
 * Split a YAML inline flow array body (without outer [ ]) respecting quotes and escapes.
 */
function parseFlowArrayItems(inner) {
  const items = [];
  let current = '';
  let quote = null;
  let escape = false;

  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (escape) {
      current += ch;
      escape = false;
      continue;
    }
    if (quote === '"' && ch === '\\') {
      current += ch;
      escape = true;
      continue;
    }
    if (quote) {
      current += ch;
      if (ch === quote) {
        if (quote === "'" && inner[i + 1] === "'") {
          current += "'";
          i++;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === ',') {
      const trimmed = current.trim();
      if (trimmed.length > 0) {
        items.push(parseScalar(trimmed));
      }
      current = '';
      continue;
    }
    current += ch;
  }

  const tail = current.trim();
  if (tail.length > 0) {
    items.push(parseScalar(tail));
  }
  return items;
}

/**
 * Strip an unquoted trailing YAML comment (# ...) from a scalar string.
 */
function stripInlineComment(raw) {
  let quote = null;
  let escape = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (quote === '"' && ch === '\\') {
      escape = true;
      continue;
    }
    if (quote) {
      if (ch === quote) {
        if (quote === "'" && raw[i + 1] === "'") {
          i++;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '#' && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trimEnd();
    }
  }
  return raw.trimEnd();
}

/**
 * Parse a single YAML scalar token into a JS primitive or array.
 */
export function parseScalar(rawValue) {
  const cleaned = stripInlineComment(String(rawValue ?? '').trim());
  if (cleaned === '') return '';

  if (cleaned.startsWith('[') && cleaned.endsWith(']')) {
    return parseFlowArrayItems(cleaned.slice(1, -1));
  }
  if (cleaned.startsWith('"') && cleaned.endsWith('"') && cleaned.length >= 2) {
    try {
      return JSON.parse(cleaned);
    } catch {
      return cleaned.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
    }
  }
  if (cleaned.startsWith("'") && cleaned.endsWith("'") && cleaned.length >= 2) {
    return cleaned.slice(1, -1).replace(/''/g, "'");
  }
  if (cleaned === 'true') return true;
  if (cleaned === 'false') return false;
  if (cleaned === 'null' || cleaned === '~') return null;
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(cleaned)) {
    return Number(cleaned);
  }
  return cleaned;
}

/**
 * Parse YAML frontmatter from a Markdown document.
 * Supports quoted/unquoted scalars, flow arrays, block lists, and folded/literal block scalars.
 */
export function parseFrontmatter(content) {
  const normalized = String(content || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n') && normalized !== '---') {
    return { hasFrontmatter: false, data: {}, body: normalized };
  }

  const lines = normalized.split('\n');
  let closeIndex = -1;
  for (let i = 1; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed === '---' || trimmed === '...') {
      closeIndex = i;
      break;
    }
  }

  if (closeIndex === -1) {
    return { hasFrontmatter: false, data: {}, body: normalized };
  }

  const fmLines = lines.slice(1, closeIndex);
  const body = lines.slice(closeIndex + 1).join('\n');
  const data = {};

  let i = 0;
  while (i < fmLines.length) {
    const line = fmLines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i++;
      continue;
    }

    const match = line.match(/^([A-Za-z0-9_.-]+)\s*:\s*(.*)$/);
    if (!match) {
      i++;
      continue;
    }

    const key = match[1];
    const rest = match[2];
    const trimmedRest = stripInlineComment(rest).trim();

    // Block scalar (> / >- / >+ / | / |- / |+)
    if (/^[>|][+-]?$/.test(trimmedRest)) {
      const style = trimmedRest[0];
      const blockLines = [];
      let baseIndent = null;
      i++;
      while (i < fmLines.length) {
        const nextLine = fmLines[i];
        if (nextLine.trim() === '') {
          blockLines.push('');
          i++;
          continue;
        }
        const indentMatch = nextLine.match(/^(\s+)/);
        if (!indentMatch) {
          break;
        }
        if (baseIndent === null) {
          baseIndent = indentMatch[1].length;
        }
        if (indentMatch[1].length < baseIndent) {
          break;
        }
        blockLines.push(nextLine.slice(baseIndent));
        i++;
      }

      while (blockLines.length > 0 && blockLines[blockLines.length - 1] === '') {
        blockLines.pop();
      }

      if (style === '>') {
        const folded = [];
        for (const bl of blockLines) {
          if (bl === '') {
            folded.push('\n');
          } else if (folded.length === 0 || folded[folded.length - 1] === '\n') {
            folded.push(bl);
          } else {
            folded[folded.length - 1] += ' ' + bl;
          }
        }
        data[key] = folded.join('').trim();
      } else {
        data[key] = blockLines.join('\n').trimEnd();
      }
      continue;
    }

    // Empty value: may precede a block sequence or nested mapping
    if (trimmedRest === '') {
      const seqItems = [];
      let isSeq = false;
      let j = i + 1;
      while (j < fmLines.length) {
        const nextLine = fmLines[j];
        if (!nextLine.trim() || nextLine.trim().startsWith('#')) {
          j++;
          continue;
        }
        const seqMatch = nextLine.match(/^\s+-\s+(.*)$/);
        if (seqMatch) {
          isSeq = true;
          seqItems.push(parseScalar(seqMatch[1]));
          j++;
          continue;
        }
        // Indented nested object (e.g., Copilot handoffs): skip nested lines cleanly
        if (/^\s+/.test(nextLine)) {
          j++;
          continue;
        }
        break;
      }

      if (isSeq) {
        data[key] = seqItems;
        i = j;
      } else {
        data[key] = '';
        i = j;
      }
      continue;
    }

    // Multiline flow array `[` ... `]`
    if (trimmedRest.startsWith('[') && !trimmedRest.endsWith(']')) {
      let combined = trimmedRest;
      i++;
      while (i < fmLines.length) {
        combined += ' ' + stripInlineComment(fmLines[i]).trim();
        if (combined.trim().endsWith(']')) {
          i++;
          break;
        }
        i++;
      }
      data[key] = parseScalar(combined);
      continue;
    }

    data[key] = parseScalar(rest);
    i++;
  }

  return { hasFrontmatter: true, data, body };
}

/**
 * Quote a YAML scalar string safely when needed (or when forceQuote is true).
 */
export function formatYamlString(value, { forceQuote = false } = {}) {
  const str = String(value ?? '');
  if (
    forceQuote ||
    str === '' ||
    /^\s|\s$/.test(str) ||
    /^[*!&@`[\]{}>|#%?:\-'"]/.test(str) ||
    /:\s|#|\n|\r|\t/.test(str) ||
    /^(?:true|false|null|~|-?\d+(?:\.\d+)?)$/i.test(str)
  ) {
    return JSON.stringify(str);
  }
  return str;
}

/**
 * Serialize a frontmatter object (ordered entries) + Markdown body into deterministic LF Markdown.
 */
export function serializeFrontmatter(entries, body) {
  const lines = ['---'];
  for (const [key, value] of entries) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value)) {
      if (value.length === 0) continue;
      lines.push(`${key}:`);
      for (const item of value) {
        lines.push(`  - ${formatYamlString(item)}`);
      }
    } else if (typeof value === 'boolean' || typeof value === 'number') {
      lines.push(`${key}: ${String(value)}`);
    } else {
      const forceQuote = key === 'globs' || key === 'description';
      lines.push(`${key}: ${formatYamlString(value, { forceQuote })}`);
    }
  }
  lines.push('---');

  const cleanBody = String(body || '').replace(/^\n+/, '').replace(/\r\n/g, '\n');
  if (cleanBody.length === 0) {
    return `${lines.join('\n')}\n`;
  }
  const trailingBody = cleanBody.endsWith('\n') ? cleanBody : `${cleanBody}\n`;
  return `${lines.join('\n')}\n\n${trailingBody}`;
}

/**
 * Extract a concise fallback description from a Markdown body when frontmatter omits it.
 */
function deriveDescription(body, fallback) {
  const lines = String(body || '')
    .replace(/\r\n/g, '\n')
    .split('\n');
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('```') || line.startsWith('<!--')) {
      continue;
    }
    const stripped = line
      .replace(/^[-*+]\s+/, '')
      .replace(/^>\s*/, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[`*_]/g, '')
      .trim();
    if (stripped.length > 0) {
      const sentenceMatch = stripped.match(/^(.+?[.!?])(?:\s|$)/);
      const result = sentenceMatch ? sentenceMatch[1] : stripped;
      return result.length > 240 ? `${result.slice(0, 237)}...` : result;
    }
  }
  return fallback;
}

// Expand simple single-level brace globs like `**/*.{ts,tsx}` -> `['**/*.ts', '**/*.tsx']`.
export function expandSimpleBraces(pattern) {
  const match = pattern.match(/^([^{}]*)\{([^{}]+)\}(.*)$/);
  if (!match) return [pattern];
  const [, prefix, inner, suffix] = match;
  const parts = inner
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) return [pattern];
  const expanded = [];
  for (const part of parts) {
    for (const sub of expandSimpleBraces(`${prefix}${part}${suffix}`)) {
      expanded.push(sub);
    }
  }
  return expanded;
}

/**
 * Normalize Copilot `applyTo` (string or array) into deduplicated expanded glob patterns.
 */
export function normalizeApplyTo(applyTo) {
  if (applyTo === undefined || applyTo === null || applyTo === '') {
    return [];
  }
  const rawList = Array.isArray(applyTo)
    ? applyTo
    : String(applyTo)
        .split(',')
        .map((s) => s.trim());

  const expanded = [];
  const seen = new Set();
  for (const entry of rawList) {
    const trimmed = String(entry ?? '').trim();
    if (!trimmed) continue;
    for (const pattern of expandSimpleBraces(trimmed)) {
      if (!seen.has(pattern)) {
        seen.add(pattern);
        expanded.push(pattern);
      }
    }
  }
  return expanded;
}

/**
 * Scan prose body for advisory references to Copilot tool names. Does not modify text.
 */
function findProseToolReferences(body) {
  const found = [];
  const text = String(body || '');
  for (const { name, regex } of PROSE_TOOL_PATTERNS) {
    regex.lastIndex = 0;
    if (regex.test(text)) {
      found.push(name);
    }
  }
  return found;
}

/**
 * Find template placeholders like `{{input}}` or `${input:foo}` in a body.
 */
function findTemplatePlaceholders(body) {
  const found = new Set();
  const text = String(body || '');
  for (const m of text.matchAll(/\{\{\s*([^}\s]+)\s*\}\}/g)) {
    found.add(`{{${m[1]}}}`);
  }
  for (const m of text.matchAll(/\$\{input:[^}]+\}/g)) {
    found.add(m[0]);
  }
  return [...found].sort();
}

/**
 * Normalize a Copilot hook command string so local script references use `./...`.
 */
function normalizeHookCommand(rawCommand) {
  const trimmed = String(rawCommand || '').trim();
  if (!trimmed) return '';

  // Already starts with ./ or ../ or an absolute path or env var
  if (/^(?:\.\/|\.\.\/|\/|[A-Za-z]:[\\/])/.test(trimmed)) {
    return trimmed;
  }

  // Matches interpreter + relative script path (e.g. "node scripts/check.mjs" -> "node ./scripts/check.mjs")
  const interpMatch = trimmed.match(/^(node|python3?|pwsh|powershell|bash|sh)\s+([^\s]+)(.*)$/i);
  if (interpMatch) {
    const [, bin, target, rest] = interpMatch;
    if (
      !target.startsWith('-') &&
      !target.startsWith('./') &&
      !target.startsWith('../') &&
      !target.startsWith('/') &&
      !/^[A-Za-z]:[\\/]/.test(target) &&
      (target.includes('/') || target.includes('\\') || /\.[a-z0-9]+$/i.test(target))
    ) {
      const posixTarget = target.replace(/\\/g, '/');
      return `${bin} ./${posixTarget}${rest}`;
    }
    return trimmed;
  }

  // Standalone relative script path like "scripts/check.sh --flag"
  const firstSpace = trimmed.indexOf(' ');
  const firstToken = firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace);
  const tail = firstSpace === -1 ? '' : trimmed.slice(firstSpace);
  if (firstToken.includes('/') || firstToken.includes('\\')) {
    return `./${firstToken.replace(/\\/g, '/')}${tail}`;
  }

  return trimmed;
}

/**
 * Map a Copilot tool matcher string in PreToolUse/PostToolUse to native Antigravity tool regex.
 */
function mapHookMatcher(rawMatcher) {
  if (!rawMatcher || String(rawMatcher).trim() === '' || String(rawMatcher).trim() === '*') {
    return '*';
  }
  const tokens = String(rawMatcher)
    .split('|')
    .map((t) => t.trim())
    .filter(Boolean);
  const mapped = new Set();
  for (const token of tokens) {
    const lower = token.toLowerCase();
    if (COPILOT_TOOL_MAP[lower]) {
      for (const nativeTool of COPILOT_TOOL_MAP[lower]) {
        mapped.add(nativeTool);
      }
    } else {
      mapped.add(token);
    }
  }
  return [...mapped].join('|');
}

/**
 * Recursively list all files inside a directory, returning sorted POSIX relative paths.
 */
function listFilesRecursive(rootDir, baseDir = rootDir) {
  if (!fs.existsSync(rootDir)) return [];
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    const full = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(full, baseDir));
    } else if (entry.isFile()) {
      results.push(toPosix(path.relative(baseDir, full)));
    }
  }
  return results.sort((a, b) => a.localeCompare(b, 'en'));
}

/**
 * Allocate a unique slug given a set of already-used slugs.
 */
function allocateUniqueSlug(baseSlug, usedSlugs, { prefixOnCollision = null } = {}) {
  if (!usedSlugs.has(baseSlug)) {
    usedSlugs.add(baseSlug);
    return { slug: baseSlug, collided: false };
  }
  const candidateBase = prefixOnCollision ? `${prefixOnCollision}-${baseSlug}` : baseSlug;
  if (!usedSlugs.has(candidateBase)) {
    usedSlugs.add(candidateBase);
    return { slug: candidateBase, collided: true };
  }
  let counter = 2;
  while (usedSlugs.has(`${candidateBase}-${counter}`)) {
    counter++;
  }
  const finalSlug = `${candidateBase}-${counter}`;
  usedSlugs.add(finalSlug);
  return { slug: finalSlug, collided: true };
}

/**
 * Rewrite relative links inside a prompt body converted to `.agents/skills/<slug>/SKILL.md`.
 */
function rewritePromptLinks(body, { mode, agentSlugByFilename, ruleSlugByFilename, promptSlugByFilename }) {
  return String(body || '').replace(/\]\(([^)\s]+)\)/g, (fullMatch, rawTarget) => {
    if (/^(?:https?:|mailto:|#|\/)/i.test(rawTarget)) {
      return fullMatch;
    }

    const hashIdx = rawTarget.indexOf('#');
    const cleanTarget = hashIdx === -1 ? rawTarget : rawTarget.slice(0, hashIdx);
    const fragment = hashIdx === -1 ? '' : rawTarget.slice(hashIdx);
    const posixTarget = cleanTarget.replace(/\\/g, '/');

    // ../skills/...
    if (posixTarget.startsWith('../skills/')) {
      const rest = posixTarget.slice('../skills/'.length);
      const rewritten =
        mode === 'manifest' ? `../../../.github/skills/${rest}` : `../${rest}`;
      return `](${rewritten}${fragment})`;
    }

    // ../instructions/<file>.instructions.md
    if (posixTarget.startsWith('../instructions/')) {
      const fname = posixTarget.slice('../instructions/'.length);
      const slug =
        ruleSlugByFilename.get(fname) ||
        toSlug(fname.replace(/\.instructions\.md$/i, '').replace(/\.md$/i, ''));
      return `](../../rules/${slug}.md${fragment})`;
    }

    // ../copilot-instructions.md
    if (posixTarget === '../copilot-instructions.md') {
      return `](../../rules/copilot-instructions.md${fragment})`;
    }

    // ../agents/<file>.agent.md
    if (posixTarget.startsWith('../agents/')) {
      const fname = posixTarget.slice('../agents/'.length);
      const slug =
        agentSlugByFilename.get(fname) ||
        toSlug(fname.replace(/\.agent\.md$/i, '').replace(/\.md$/i, ''));
      return `](../../agents/${slug}.md${fragment})`;
    }

    // ../prompts/<file>.prompt.md
    if (posixTarget.startsWith('../prompts/')) {
      const fname = posixTarget.slice('../prompts/'.length);
      const slug =
        promptSlugByFilename.get(fname) ||
        toSlug(fname.replace(/\.prompt\.md$/i, '').replace(/\.md$/i, ''));
      return `](../${slug}/SKILL.md${fragment})`;
    }

    return fullMatch;
  });
}

/**
 * Inspect an existing `.agents/<manifest>.json` file for entries pointing to a disallowed `.github/...` path.
 */
function planManifestCleanup({
  sourceDir,
  manifestRelPath,
  disallowedGithubPath,
  plannedFiles,
  plannedRemovals,
  report,
  warningReason,
}) {
  const fullPath = path.join(sourceDir, manifestRelPath);
  if (!fs.existsSync(fullPath)) return;

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (err) {
    report.warnings.push({
      file: manifestRelPath,
      message: `Existing ${manifestRelPath} is not valid JSON (${err.message}); skipped automatic cleanup.`,
    });
    return;
  }

  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.entries)) {
    return;
  }

  const normalizeEntryPath = (p) =>
    String(p || '')
      .replace(/\\/g, '/')
      .replace(/^\.\//, '')
      .replace(/\/+$/, '');

  const targetNorm = normalizeEntryPath(disallowedGithubPath);
  const matching = parsed.entries.filter(
    (entry) => entry && typeof entry === 'object' && normalizeEntryPath(entry.path) === targetNorm
  );
  if (matching.length === 0) return;

  report.warnings.push({
    file: manifestRelPath,
    message: warningReason,
  });

  const remainingEntries = parsed.entries.filter(
    (entry) => !(entry && typeof entry === 'object' && normalizeEntryPath(entry.path) === targetNorm)
  );

  const hasOtherTopLevel =
    (Array.isArray(parsed.inherits) && parsed.inherits.length > 0) ||
    (Array.isArray(parsed.exclude) && parsed.exclude.length > 0);

  if (remainingEntries.length === 0 && !hasOtherTopLevel) {
    plannedRemovals.add(manifestRelPath);
  } else {
    const updated = { ...parsed, entries: remainingEntries };
    plannedFiles.set(manifestRelPath, Buffer.from(`${JSON.stringify(updated, null, 2)}\n`, 'utf8'));
  }
}

/**
 * Generate the ready-to-use GitHub Actions workflow YAML snippet for `--emit-ci`.
 */
export function buildCiWorkflowSnippet() {
  return `name: Check Antigravity Sync

on:
  pull_request:
    paths:
      - ".github/**"
      - ".agents/**"
  workflow_dispatch:

jobs:
  check-sync:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Checkout Copilot Workspace Bridge
        uses: actions/checkout@v4
        with:
          repository: ashvants/copilot-to-antigravity-bridge
          ref: main
          path: .tmp-copilot-bridge

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Verify .agents/ is in sync with .github/
        run: node .tmp-copilot-bridge/scripts/sync-copilot.mjs --source . --check
`;
}

/**
 * Core conversion engine. Computes all planned .agents/ writes/removals and builds a structured report.
 */
export function syncCopilotWorkspace(options = {}) {
  const sourceDir = path.resolve(options.source || '.');
  const mode = options.mode || 'copy';
  const dryRun = Boolean(options.dryRun);
  const check = Boolean(options.check);
  const emitCi = Boolean(options.emitCi);
  const reportPath = options.report || null;

  if (mode !== 'copy' && mode !== 'manifest') {
    throw new Error(`Invalid --mode "${mode}". Expected "copy" or "manifest".`);
  }

  const githubDir = path.join(sourceDir, '.github');
  const plannedFiles = new Map(); // POSIX relative path -> Buffer
  const plannedRemovals = new Set(); // POSIX relative path

  const report = {
    sourceDir,
    mode,
    dryRun,
    check,
    counts: {
      agents: 0,
      skills: 0,
      rules: 0,
      prompts: 0,
      hooks: 0,
      workflowsUntouched: 0,
    },
    generatedFiles: [],
    removedFiles: [],
    unmappedTools: [],
    agentDelegations: [],
    ignoredFlags: [],
    templatePlaceholders: [],
    promptCollisions: [],
    rulesOver24KB: [],
    unmappedHookEvents: [],
    proseToolReferences: [],
    warnings: [],
    drift: [],
    actions: {
      created: [],
      updated: [],
      unchanged: [],
      removed: [],
    },
    ciWorkflowSnippet: emitCi ? buildCiWorkflowSnippet() : null,
  };

  if (!fs.existsSync(githubDir)) {
    report.warnings.push({
      file: '.github',
      message: `No .github directory found under ${sourceDir}; nothing to convert.`,
    });
    return { report, inSync: true };
  }

  // ---------------------------------------------------------------------------
  // Surface A: Custom Agents (.github/agents/*.agent.md -> .agents/agents/<slug>.md)
  // ---------------------------------------------------------------------------
  const agentsSrcDir = path.join(githubDir, 'agents');
  const usedAgentSlugs = new Set();
  const agentSlugByFilename = new Map();

  if (fs.existsSync(agentsSrcDir)) {
    const agentFiles = fs
      .readdirSync(agentsSrcDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.agent\.md$/i.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const fileName of agentFiles) {
      const srcRel = `.github/agents/${fileName}`;
      const raw = fs.readFileSync(path.join(agentsSrcDir, fileName), 'utf8');
      const { data, body } = parseFrontmatter(raw);

      const baseSlug = toSlug(fileName.replace(/\.agent\.md$/i, ''));
      const { slug } = allocateUniqueSlug(baseSlug, usedAgentSlugs);
      agentSlugByFilename.set(fileName, slug);

      const agentName =
        typeof data.name === 'string' && data.name.trim() ? data.name.trim() : slug;
      const description =
        typeof data.description === 'string' && data.description.trim()
          ? data.description.trim()
          : deriveDescription(body, `Custom agent converted from ${srcRel}`);

      // Track ignored Copilot-only frontmatter keys
      for (const key of Object.keys(data)) {
        if (COPILOT_AGENT_ONLY_KEYS.has(key)) {
          report.ignoredFlags.push({
            surface: 'agent',
            file: srcRel,
            key,
            value: data[key],
          });
        }
      }

      // Map Copilot tools to native Antigravity tools
      const rawTools = Array.isArray(data.tools)
        ? data.tools
        : typeof data.tools === 'string' && data.tools.trim()
          ? data.tools.split(',').map((t) => t.trim())
          : [];

      const mappedTools = new Set();
      let hadAgentGrant = false;

      for (const rawTool of rawTools) {
        const toolStr = String(rawTool ?? '').trim();
        if (!toolStr) continue;
        const lower = toolStr.toLowerCase();

        if (lower === 'agent' || lower === 'subagent') {
          hadAgentGrant = true;
        }

        if (Object.prototype.hasOwnProperty.call(COPILOT_TOOL_MAP, lower)) {
          for (const nativeTool of COPILOT_TOOL_MAP[lower]) {
            mappedTools.add(nativeTool);
          }
        } else if (NATIVE_ANTIGRAVITY_TOOLS.has(toolStr)) {
          mappedTools.add(toolStr);
        } else {
          report.unmappedTools.push({
            agent: agentName,
            file: srcRel,
            tool: toolStr,
          });
        }
      }

      // Handle Copilot `agents: [...]` delegation name list (never copy names into Antigravity `agents:` paths)
      const delegationTargets = Array.isArray(data.agents)
        ? data.agents.map((a) => String(a ?? '').trim()).filter(Boolean)
        : typeof data.agents === 'string' && data.agents.trim()
          ? [data.agents.trim()]
          : [];

      if (delegationTargets.length > 0) {
        if (hadAgentGrant) {
          mappedTools.add('invoke_subagent');
          mappedTools.add('send_message');
        }
        report.agentDelegations.push({
          agent: agentName,
          file: srcRel,
          targets: delegationTargets,
        });
      }

      const mainAgent =
        data['user-invocable'] === false || String(data['user-invocable']).toLowerCase() === 'false'
          ? false
          : true;

      const sortedTools = [...mappedTools].sort((a, b) => a.localeCompare(b, 'en'));
      const fmEntries = [
        ['name', agentName],
        ['description', description],
        ['mainAgent', mainAgent],
        ['subagent', true],
      ];

      if (
        typeof data.model === 'string' &&
        ANTIGRAVITY_MODEL_TIERS.has(data.model.trim())
      ) {
        fmEntries.push(['model', data.model.trim()]);
      } else if (data.model !== undefined && data.model !== '') {
        report.ignoredFlags.push({
          surface: 'agent',
          file: srcRel,
          key: 'model',
          value: data.model,
        });
      }

      if (sortedTools.length > 0) {
        fmEntries.push(['tools', sortedTools]);
      } else if (rawTools.length > 0) {
        report.warnings.push({
          file: srcRel,
          message: `All declared Copilot tools were unmapped for agent "${agentName}"; omitted tools allowlist so Antigravity falls back safely.`,
        });
      }

      const outRel = `.agents/agents/${slug}.md`;
      const outContent = serializeFrontmatter(fmEntries, body);
      plannedFiles.set(outRel, Buffer.from(outContent, 'utf8'));
      report.counts.agents++;

      const proseTools = findProseToolReferences(body);
      if (proseTools.length > 0) {
        report.proseToolReferences.push({
          surface: 'agent',
          file: srcRel,
          tools: proseTools,
        });
      }
    }
  }

  // Warn and clean up `.agents/agents.json` if it points directly to `.github/agents`
  planManifestCleanup({
    sourceDir,
    manifestRelPath: '.agents/agents.json',
    disallowedGithubPath: '.github/agents',
    plannedFiles,
    plannedRemovals,
    report,
    warningReason:
      'Existing .agents/agents.json pointed directly to .github/agents (which loads incompatible Copilot frontmatter); removed the .github/agents entry so Antigravity loads converted agents from .agents/agents/.',
  });

  // ---------------------------------------------------------------------------
  // Surface B: Skills & Agentic Loops (.github/skills/<name>/SKILL.md + bundled files)
  // ---------------------------------------------------------------------------
  const skillsSrcDir = path.join(githubDir, 'skills');
  const usedSkillSlugs = new Set();

  if (fs.existsSync(skillsSrcDir)) {
    const skillFolders = fs
      .readdirSync(skillsSrcDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(skillsSrcDir, d.name, 'SKILL.md')))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const folderName of skillFolders) {
      usedSkillSlugs.add(folderName);
      const skillDir = path.join(skillsSrcDir, folderName);
      const skillMdPath = path.join(skillDir, 'SKILL.md');
      const srcRel = `.github/skills/${folderName}/SKILL.md`;
      const raw = fs.readFileSync(skillMdPath, 'utf8');
      const { data, body } = parseFrontmatter(raw);

      if (data.name && String(data.name).trim() !== folderName) {
        report.warnings.push({
          file: srcRel,
          message: `Normalized skill frontmatter name "${data.name}" to match folder name "${folderName}".`,
        });
      }

      const description =
        typeof data.description === 'string' && data.description.trim()
          ? data.description.trim()
          : deriveDescription(body, `Skill ${folderName} converted from ${srcRel}`);

      if (!data.description || !String(data.description).trim()) {
        report.warnings.push({
          file: srcRel,
          message: `Skill "${folderName}" had an empty description; derived description from body.`,
        });
      }

      for (const key of COPILOT_SKILL_FLAGGED_KEYS) {
        if (Object.prototype.hasOwnProperty.call(data, key) && data[key] !== '' && data[key] !== undefined) {
          report.ignoredFlags.push({
            surface: 'skill',
            file: srcRel,
            key,
            value: data[key],
          });
        }
      }

      const placeholders = findTemplatePlaceholders(body);
      if (placeholders.length > 0) {
        report.templatePlaceholders.push({
          surface: 'skill',
          file: srcRel,
          placeholders,
        });
      }

      const proseTools = findProseToolReferences(body);
      if (proseTools.length > 0) {
        report.proseToolReferences.push({
          surface: 'skill',
          file: srcRel,
          tools: proseTools,
        });
      }

      if (mode === 'copy') {
        const fmEntries = [
          ['name', folderName],
          ['description', description],
        ];
        if (typeof data['disable-model-invocation'] === 'boolean') {
          fmEntries.push(['disable-model-invocation', data['disable-model-invocation']]);
        }
        if (typeof data.license === 'string' && data.license.trim()) {
          fmEntries.push(['license', data.license.trim()]);
        }
        if (typeof data.compatibility === 'string' && data.compatibility.trim()) {
          fmEntries.push(['compatibility', data.compatibility.trim()]);
        }

        const outSkillMd = `.agents/skills/${folderName}/SKILL.md`;
        plannedFiles.set(outSkillMd, Buffer.from(serializeFrontmatter(fmEntries, body), 'utf8'));

        // Preserve all companion files (references/, scripts/, assets/, etc.)
        const allFiles = listFilesRecursive(skillDir);
        for (const relFile of allFiles) {
          if (relFile === 'SKILL.md') continue;
          const destRel = `.agents/skills/${folderName}/${relFile}`;
          plannedFiles.set(destRel, fs.readFileSync(path.join(skillDir, relFile)));
        }
      }

      report.counts.skills++;
    }

    if (mode === 'manifest' && skillFolders.length > 0) {
      const manifestRel = '.agents/skills.json';
      const existingPath = path.join(sourceDir, manifestRel);
      let manifestObj = { entries: [] };
      if (fs.existsSync(existingPath)) {
        try {
          const parsed = JSON.parse(fs.readFileSync(existingPath, 'utf8'));
          if (parsed && typeof parsed === 'object') {
            manifestObj = {
              ...parsed,
              entries: Array.isArray(parsed.entries) ? [...parsed.entries] : [],
            };
          }
        } catch {
          manifestObj = { entries: [] };
        }
      }
      const alreadyHas = manifestObj.entries.some(
        (e) =>
          e &&
          typeof e === 'object' &&
          String(e.path || '')
            .replace(/\\/g, '/')
            .replace(/^\.\//, '')
            .replace(/\/+$/, '') === '.github/skills'
      );
      if (!alreadyHas) {
        manifestObj.entries.push({ path: '.github/skills' });
      }
      plannedFiles.set(manifestRel, Buffer.from(`${JSON.stringify(manifestObj, null, 2)}\n`, 'utf8'));
    }
  }

  if (mode === 'copy') {
    planManifestCleanup({
      sourceDir,
      manifestRelPath: '.agents/skills.json',
      disallowedGithubPath: '.github/skills',
      plannedFiles,
      plannedRemovals,
      report,
      warningReason:
        'Existing .agents/skills.json pointed to .github/skills while running in copy mode; removed duplicate .github/skills entry so normalized copies in .agents/skills/ are authoritative.',
    });
  }

  // ---------------------------------------------------------------------------
  // Surface C: Instructions (.github/copilot-instructions.md + .github/instructions/*.instructions.md -> .agents/rules/*.md)
  // ---------------------------------------------------------------------------
  const usedRuleSlugs = new Set();
  const ruleSlugByFilename = new Map();

  const repoInstructionsPath = path.join(githubDir, 'copilot-instructions.md');
  if (fs.existsSync(repoInstructionsPath)) {
    const raw = fs.readFileSync(repoInstructionsPath, 'utf8');
    const { body } = parseFrontmatter(raw);
    const outRel = '.agents/rules/copilot-instructions.md';
    usedRuleSlugs.add('copilot-instructions');
    const outContent = serializeFrontmatter([['trigger', 'always_on']], body);
    const byteLength = Buffer.byteLength(outContent, 'utf8');
    plannedFiles.set(outRel, Buffer.from(outContent, 'utf8'));
    report.counts.rules++;

    if (byteLength > RULE_BYTE_LIMIT) {
      report.rulesOver24KB.push({
        source: '.github/copilot-instructions.md',
        output: outRel,
        bytes: byteLength,
      });
    }

    const proseTools = findProseToolReferences(body);
    if (proseTools.length > 0) {
      report.proseToolReferences.push({
        surface: 'rule',
        file: '.github/copilot-instructions.md',
        tools: proseTools,
      });
    }
  }

  const instructionsSrcDir = path.join(githubDir, 'instructions');
  if (fs.existsSync(instructionsSrcDir)) {
    const instrFiles = fs
      .readdirSync(instructionsSrcDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.instructions\.md$/i.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    for (const fileName of instrFiles) {
      const srcRel = `.github/instructions/${fileName}`;
      const raw = fs.readFileSync(path.join(instructionsSrcDir, fileName), 'utf8');
      const { data, body } = parseFrontmatter(raw);

      const baseSlug = toSlug(fileName.replace(/\.instructions\.md$/i, ''));
      const { slug } = allocateUniqueSlug(baseSlug, usedRuleSlugs);
      ruleSlugByFilename.set(fileName, slug);

      const patterns = normalizeApplyTo(data.applyTo);
      const description =
        typeof data.description === 'string' && data.description.trim()
          ? data.description.trim()
          : '';

      const isWildcardAll =
        patterns.length > 0 && patterns.every((p) => p === '**' || p === '**/*' || p === '*');

      const fmEntries = [];
      if (isWildcardAll) {
        fmEntries.push(['trigger', 'always_on']);
        if (description) fmEntries.push(['description', description]);
      } else if (patterns.length > 0) {
        fmEntries.push(['trigger', 'glob']);
        fmEntries.push(['globs', patterns.join(', ')]);
        if (description) fmEntries.push(['description', description]);
      } else if (description) {
        fmEntries.push(['trigger', 'model_decision']);
        fmEntries.push(['description', description]);
      } else {
        fmEntries.push(['trigger', 'manual']);
      }

      for (const key of Object.keys(data)) {
        if (key !== 'applyTo' && key !== 'description') {
          report.ignoredFlags.push({
            surface: 'instruction',
            file: srcRel,
            key,
            value: data[key],
          });
        }
      }

      const outRel = `.agents/rules/${slug}.md`;
      const outContent = serializeFrontmatter(fmEntries, body);
      const byteLength = Buffer.byteLength(outContent, 'utf8');
      plannedFiles.set(outRel, Buffer.from(outContent, 'utf8'));
      report.counts.rules++;

      if (byteLength > RULE_BYTE_LIMIT) {
        report.rulesOver24KB.push({
          source: srcRel,
          output: outRel,
          bytes: byteLength,
        });
      }

      const proseTools = findProseToolReferences(body);
      if (proseTools.length > 0) {
        report.proseToolReferences.push({
          surface: 'rule',
          file: srcRel,
          tools: proseTools,
        });
      }
    }
  }

  planManifestCleanup({
    sourceDir,
    manifestRelPath: '.agents/rules.json',
    disallowedGithubPath: '.github/instructions',
    plannedFiles,
    plannedRemovals,
    report,
    warningReason:
      'Existing .agents/rules.json pointed to .github/instructions (which lack Antigravity trigger frontmatter); removed the .github/instructions entry so Antigravity loads converted rules from .agents/rules/.',
  });

  // ---------------------------------------------------------------------------
  // Surface D: Prompts (.github/prompts/*.prompt.md -> .agents/skills/<slug>/SKILL.md)
  // ---------------------------------------------------------------------------
  const promptsSrcDir = path.join(githubDir, 'prompts');
  const promptSlugByFilename = new Map();

  if (fs.existsSync(promptsSrcDir)) {
    const promptFiles = fs
      .readdirSync(promptsSrcDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.prompt\.md$/i.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    // Pre-allocate slugs so cross-prompt links resolve accurately
    const promptPlans = [];
    for (const fileName of promptFiles) {
      const baseSlug = toSlug(fileName.replace(/\.prompt\.md$/i, ''));
      const { slug, collided } = allocateUniqueSlug(baseSlug, usedSkillSlugs, {
        prefixOnCollision: 'prompt',
      });
      promptSlugByFilename.set(fileName, slug);
      if (collided) {
        report.promptCollisions.push({
          file: `.github/prompts/${fileName}`,
          originalSlug: baseSlug,
          assignedSlug: slug,
        });
      }
      promptPlans.push({ fileName, slug });
    }

    for (const { fileName, slug } of promptPlans) {
      const srcRel = `.github/prompts/${fileName}`;
      const raw = fs.readFileSync(path.join(promptsSrcDir, fileName), 'utf8');
      const { data, body } = parseFrontmatter(raw);

      const description =
        typeof data.description === 'string' && data.description.trim()
          ? data.description.trim()
          : deriveDescription(body, `Reusable prompt workflow converted from ${srcRel}`);

      const targetAgent =
        typeof data.agent === 'string' && data.agent.trim()
          ? data.agent.trim()
          : typeof data.mode === 'string' &&
              data.mode.trim() &&
              !['agent', 'ask', 'edit'].includes(data.mode.trim().toLowerCase())
            ? data.mode.trim()
            : '';

      for (const key of Object.keys(data)) {
        if (key !== 'name' && key !== 'description' && key !== 'agent') {
          report.ignoredFlags.push({
            surface: 'prompt',
            file: srcRel,
            key,
            value: data[key],
          });
        }
      }

      let convertedBody = rewritePromptLinks(body, {
        mode,
        agentSlugByFilename,
        ruleSlugByFilename,
        promptSlugByFilename,
      }).trimStart();

      if (targetAgent) {
        convertedBody = `> **Delegation:** Invoke or delegate this workflow to the \`${targetAgent}\` agent.\n\n${convertedBody}`;
      }

      const placeholders = findTemplatePlaceholders(convertedBody);
      if (placeholders.length > 0) {
        report.templatePlaceholders.push({
          surface: 'prompt',
          file: srcRel,
          placeholders,
        });
      }

      const proseTools = findProseToolReferences(convertedBody);
      if (proseTools.length > 0) {
        report.proseToolReferences.push({
          surface: 'prompt',
          file: srcRel,
          tools: proseTools,
        });
      }

      const outRel = `.agents/skills/${slug}/SKILL.md`;
      const fmEntries = [
        ['name', slug],
        ['description', description],
      ];
      plannedFiles.set(outRel, Buffer.from(serializeFrontmatter(fmEntries, convertedBody), 'utf8'));
      report.counts.prompts++;
    }
  }

  // ---------------------------------------------------------------------------
  // Surface E: Copilot Hooks (.github/hooks/*.json -> .agents/hooks.json)
  // ---------------------------------------------------------------------------
  const hooksSrcDir = path.join(githubDir, 'hooks');
  if (fs.existsSync(hooksSrcDir)) {
    const hookFiles = fs
      .readdirSync(hooksSrcDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.json$/i.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    const antigravityHooks = {};
    const usedHookNames = new Set();

    for (const fileName of hookFiles) {
      const srcRel = `.github/hooks/${fileName}`;
      let parsed;
      try {
        parsed = JSON.parse(fs.readFileSync(path.join(hooksSrcDir, fileName), 'utf8'));
      } catch (err) {
        report.warnings.push({
          file: srcRel,
          message: `Failed to parse Copilot hook JSON (${err.message}); skipped.`,
        });
        continue;
      }

      const eventsObj =
        parsed && typeof parsed === 'object' && parsed.hooks && typeof parsed.hooks === 'object'
          ? parsed.hooks
          : parsed;

      if (!eventsObj || typeof eventsObj !== 'object') continue;

      const baseHookName = toSlug(fileName.replace(/\.json$/i, ''));
      const { slug: hookName } = allocateUniqueSlug(baseHookName, usedHookNames);
      const hookConfig = { enabled: true };
      let mappedCount = 0;

      for (const [rawEventName, rawHandlers] of Object.entries(eventsObj)) {
        if (rawEventName === 'version' || rawEventName === '$schema') continue;
        const normalizedEventKey = rawEventName.toLowerCase();
        const targetEvent = COPILOT_HOOK_EVENT_MAP[normalizedEventKey];

        if (!targetEvent) {
          report.unmappedHookEvents.push({
            file: srcRel,
            event: rawEventName,
          });
          continue;
        }

        const handlerList = Array.isArray(rawHandlers) ? rawHandlers : [rawHandlers];
        for (const item of handlerList) {
          if (!item || typeof item !== 'object') continue;

          // Support both flat handler objects and matcher-wrapped `{ matcher, hooks: [...] }`
          const subHandlers = Array.isArray(item.hooks) ? item.hooks : [item];
          const outerMatcher = item.matcher;

          for (const h of subHandlers) {
            if (!h || typeof h !== 'object') continue;
            const rawCmd = h.command || h.bash || h.powershell || '';
            const command = normalizeHookCommand(rawCmd);
            if (!command) continue;

            if (h.bash && h.powershell && !h.command) {
              report.warnings.push({
                file: srcRel,
                message: `Hook event "${rawEventName}" defined both bash and powershell commands; mapped bash command ("${command}") and noted powershell variant.`,
              });
            }

            const handlerObj = {
              type: 'command',
              command,
            };
            const timeout = Number(h.timeout ?? h.timeoutSec);
            if (Number.isFinite(timeout) && timeout > 0) {
              handlerObj.timeout = Math.round(timeout);
            }

            if (GROUPED_HOOK_EVENTS.has(targetEvent)) {
              const matcher = mapHookMatcher(h.matcher ?? outerMatcher);
              if (!hookConfig[targetEvent]) hookConfig[targetEvent] = [];
              let group = hookConfig[targetEvent].find((g) => g.matcher === matcher);
              if (!group) {
                group = { matcher, hooks: [] };
                hookConfig[targetEvent].push(group);
              }
              group.hooks.push(handlerObj);
            } else {
              if (!hookConfig[targetEvent]) hookConfig[targetEvent] = [];
              hookConfig[targetEvent].push(handlerObj);
            }
            mappedCount++;
          }
        }
      }

      if (mappedCount > 0) {
        antigravityHooks[hookName] = hookConfig;
        report.counts.hooks += mappedCount;
      }
    }

    if (Object.keys(antigravityHooks).length > 0) {
      plannedFiles.set(
        '.agents/hooks.json',
        Buffer.from(`${JSON.stringify(antigravityHooks, null, 2)}\n`, 'utf8')
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Surface F: GitHub Actions Workflows (.github/workflows/*.yml|*.yaml) — untouched
  // ---------------------------------------------------------------------------
  const workflowsSrcDir = path.join(githubDir, 'workflows');
  if (fs.existsSync(workflowsSrcDir)) {
    const workflowFiles = fs
      .readdirSync(workflowsSrcDir, { withFileTypes: true })
      .filter((d) => d.isFile() && /\.ya?ml$/i.test(d.name));
    report.counts.workflowsUntouched = workflowFiles.length;
  }

  // ---------------------------------------------------------------------------
  // Deterministic ordering, drift check, and non-destructive write phase
  // ---------------------------------------------------------------------------
  const sortedPlannedPaths = [...plannedFiles.keys()].sort((a, b) => a.localeCompare(b, 'en'));
  const sortedRemovals = [...plannedRemovals].sort((a, b) => a.localeCompare(b, 'en'));
  report.generatedFiles = sortedPlannedPaths;
  report.removedFiles = sortedRemovals;

  // Enforce non-destructive invariant: NEVER touch .github/
  for (const relPath of [...sortedPlannedPaths, ...sortedRemovals]) {
    if (relPath === '.github' || relPath.startsWith('.github/')) {
      throw new Error(`Safety violation: attempted to modify protected path "${relPath}".`);
    }
  }

  for (const relPath of sortedPlannedPaths) {
    const absPath = path.join(sourceDir, relPath);
    const desired = plannedFiles.get(relPath);
    if (!fs.existsSync(absPath)) {
      report.actions.created.push(relPath);
      report.drift.push({ path: relPath, reason: 'missing' });
    } else {
      const existing = fs.readFileSync(absPath);
      if (Buffer.compare(existing, desired) === 0) {
        report.actions.unchanged.push(relPath);
      } else {
        report.actions.updated.push(relPath);
        report.drift.push({ path: relPath, reason: 'modified' });
      }
    }
  }

  for (const relPath of sortedRemovals) {
    const absPath = path.join(sourceDir, relPath);
    if (fs.existsSync(absPath)) {
      report.actions.removed.push(relPath);
      report.drift.push({ path: relPath, reason: 'stale-manifest' });
    }
  }

  const inSync = report.drift.length === 0;

  if (!dryRun && !check) {
    for (const relPath of sortedPlannedPaths) {
      if (
        report.actions.created.includes(relPath) ||
        report.actions.updated.includes(relPath)
      ) {
        const absPath = path.join(sourceDir, relPath);
        fs.mkdirSync(path.dirname(absPath), { recursive: true });
        fs.writeFileSync(absPath, plannedFiles.get(relPath));
      }
    }

    for (const relPath of sortedRemovals) {
      const absPath = path.join(sourceDir, relPath);
      if (fs.existsSync(absPath)) {
        fs.unlinkSync(absPath);
      }
    }

    if (reportPath) {
      const absReport = path.resolve(sourceDir, reportPath);
      const relToSource = toPosix(path.relative(sourceDir, absReport));
      if (relToSource === '.github' || relToSource.startsWith('.github/')) {
        throw new Error(`Safety violation: --report may not write inside .github/ ("${reportPath}").`);
      }
      fs.mkdirSync(path.dirname(absReport), { recursive: true });
      const formatted = absReport.toLowerCase().endsWith('.json')
        ? `${JSON.stringify(report, null, 2)}\n`
        : formatMarkdownReport(report);
      fs.writeFileSync(absReport, formatted, 'utf8');
    }
  }

  return { report, inSync };
}

/**
 * Format a concise, human-readable Markdown conversion report.
 */
export function formatMarkdownReport(report) {
  const lines = [];
  const modeLabel = report.check
    ? 'CHECK'
    : report.dryRun
      ? 'DRY-RUN'
      : 'SYNC';

  lines.push(`# Copilot Workspace Bridge Report (${modeLabel})`);
  lines.push('');
  lines.push(`- **Source:** \`${report.sourceDir}\``);
  lines.push(`- **Skills Mode:** \`${report.mode}\``);
  if (report.check) {
    lines.push(`- **Sync Status:** ${report.drift.length === 0 ? 'IN SYNC' : `OUT OF SYNC (${report.drift.length} drift item(s))`}`);
  }
  lines.push('');

  lines.push('## Summary Counts');
  lines.push('');
  lines.push('| Surface | Count | Target |');
  lines.push('| --- | ---: | --- |');
  lines.push(`| Custom Agents | ${report.counts.agents} | \`.agents/agents/*.md\` |`);
  lines.push(
    `| Skills & Loops | ${report.counts.skills} | ${report.mode === 'manifest' ? '`.agents/skills.json` -> `.github/skills`' : '`.agents/skills/<name>/`'} |`
  );
  lines.push(`| Instructions -> Rules | ${report.counts.rules} | \`.agents/rules/*.md\` |`);
  lines.push(`| Prompts -> Skills | ${report.counts.prompts} | \`.agents/skills/<slug>/SKILL.md\` |`);
  lines.push(`| Hook Handlers | ${report.counts.hooks} | \`.agents/hooks.json\` |`);
  lines.push(`| GitHub Workflows (Untouched) | ${report.counts.workflowsUntouched} | \`.github/workflows/\` (left intact) |`);
  lines.push('');

  lines.push('## File Actions');
  lines.push('');
  lines.push(
    `- Created: **${report.actions.created.length}** | Updated: **${report.actions.updated.length}** | Unchanged: **${report.actions.unchanged.length}** | Removed stale manifests: **${report.actions.removed.length}**`
  );
  if (report.generatedFiles.length > 0) {
    lines.push('');
    lines.push('### Generated / Managed Paths');
    for (const f of report.generatedFiles) {
      const status = report.actions.created.includes(f)
        ? 'create'
        : report.actions.updated.includes(f)
          ? 'update'
          : 'unchanged';
      lines.push(`- \`${f}\` (${status})`);
    }
  }
  if (report.removedFiles.length > 0) {
    lines.push('');
    lines.push('### Removed Stale Manifests');
    for (const f of report.removedFiles) {
      lines.push(`- \`${f}\``);
    }
  }
  lines.push('');

  if (report.drift.length > 0 && report.check) {
    lines.push('## Drift Detected');
    lines.push('');
    for (const item of report.drift) {
      lines.push(`- \`${item.path}\` (${item.reason})`);
    }
    lines.push('');
  }

  lines.push('## Unmapped Tools');
  lines.push('');
  if (report.unmappedTools.length === 0) {
    lines.push('None.');
  } else {
    for (const item of report.unmappedTools) {
      lines.push(`- \`${item.tool}\` in **${item.agent}** (\`${item.file}\`) — omitted from frontmatter \`tools:\``);
    }
  }
  lines.push('');

  if (report.agentDelegations.length > 0) {
    lines.push('## Agent Delegations');
    lines.push('');
    for (const item of report.agentDelegations) {
      lines.push(`- **${item.agent}** (\`${item.file}\`) -> ${item.targets.map((t) => `\`${t}\``).join(', ')}`);
    }
    lines.push('');
  }

  if (report.promptCollisions.length > 0) {
    lines.push('## Prompt Slug Disambiguations');
    lines.push('');
    for (const item of report.promptCollisions) {
      lines.push(`- \`${item.file}\`: \`${item.originalSlug}\` collided with existing skill -> emitted as \`${item.assignedSlug}\``);
    }
    lines.push('');
  }

  lines.push('## Copilot-Only Flags Ignored');
  lines.push('');
  if (report.ignoredFlags.length === 0) {
    lines.push('None.');
  } else {
    for (const item of report.ignoredFlags) {
      lines.push(`- \`${item.key}\` in \`${item.file}\` (${item.surface})`);
    }
  }
  lines.push('');

  if (report.templatePlaceholders.length > 0) {
    lines.push('## Template Placeholders Flagged');
    lines.push('');
    for (const item of report.templatePlaceholders) {
      lines.push(`- \`${item.file}\`: ${item.placeholders.map((p) => `\`${p}\``).join(', ')}`);
    }
    lines.push('');
  }

  lines.push('## Rules Exceeding 24 KB Limit');
  lines.push('');
  if (report.rulesOver24KB.length === 0) {
    lines.push('None.');
  } else {
    for (const item of report.rulesOver24KB) {
      lines.push(`- \`${item.output}\` (from \`${item.source}\`): **${item.bytes.toLocaleString('en-US')} bytes** (exceeds 24,000-byte limit)`);
    }
  }
  lines.push('');

  if (report.unmappedHookEvents.length > 0) {
    lines.push('## Unmapped Hook Events');
    lines.push('');
    for (const item of report.unmappedHookEvents) {
      lines.push(`- \`${item.event}\` in \`${item.file}\``);
    }
    lines.push('');
  }

  if (report.warnings.length > 0) {
    lines.push('## Warnings');
    lines.push('');
    for (const w of report.warnings) {
      lines.push(`- \`${w.file}\`: ${w.message}`);
    }
    lines.push('');
  }

  lines.push('## Advisory: Prose References to Copilot Tool Names');
  lines.push('');
  if (report.proseToolReferences.length === 0) {
    lines.push('None detected.');
  } else {
    lines.push('_Prose was not rewritten automatically. Review these references if an agent mentions Copilot-specific tool names:_');
    lines.push('');
    for (const item of report.proseToolReferences) {
      lines.push(`- \`${item.file}\`: ${item.tools.map((t) => `\`${t}\``).join(', ')}`);
    }
  }
  lines.push('');

  if (report.ciWorkflowSnippet) {
    lines.push('## GitHub Actions CI Workflow Snippet (`.github/workflows/check-antigravity-sync.yml`)');
    lines.push('');
    lines.push('```yaml');
    lines.push(report.ciWorkflowSnippet.trimEnd());
    lines.push('```');
    lines.push('');
  }

  return `${lines.join('\n')}`;
}

/**
 * Parse CLI arguments without external dependencies.
 */
export function parseArgs(argv) {
  const opts = {
    source: '.',
    dryRun: false,
    check: false,
    mode: 'copy',
    emitCi: false,
    report: null,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--check') {
      opts.check = true;
    } else if (arg === '--emit-ci') {
      opts.emitCi = true;
    } else if (arg === '--source') {
      if (i + 1 >= argv.length) throw new Error('--source requires a directory path');
      opts.source = argv[++i];
    } else if (arg.startsWith('--source=')) {
      opts.source = arg.slice('--source='.length);
    } else if (arg === '--mode') {
      if (i + 1 >= argv.length) throw new Error('--mode requires "copy" or "manifest"');
      opts.mode = argv[++i];
    } else if (arg.startsWith('--mode=')) {
      opts.mode = arg.slice('--mode='.length);
    } else if (arg === '--report') {
      if (i + 1 >= argv.length) throw new Error('--report requires an output file path');
      opts.report = argv[++i];
    } else if (arg.startsWith('--report=')) {
      opts.report = arg.slice('--report='.length);
    } else if (!arg.startsWith('-') && opts.source === '.') {
      opts.source = arg;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return opts;
}

const USAGE = `Usage: copilot-workspace-bridge [target-dir] [options]
   or: copilot-to-antigravity [target-dir] [options]
   or: node <plugin-root>/scripts/sync-copilot.mjs [target-dir] [options]

Convert VS Code / GitHub Copilot .github/ customizations into native Antigravity .agents/ files
in one command without modifying .github/.

One-command usage from inside any target repository:
  Global CLI:           copilot-to-antigravity
  Zero-install npx:     npx github:ashvants/copilot-to-antigravity-bridge
  Windows (PowerShell): node "$env:USERPROFILE\\.gemini\\config\\plugins\\copilot-workspace-bridge\\scripts\\sync-copilot.mjs" --source .
  macOS / Linux:        node ~/.gemini/config/plugins/copilot-workspace-bridge/scripts/sync-copilot.mjs --source .

Options:
  --source <dir>          Workspace root containing .github/ (default: ".")
  --dry-run               Preview planned actions and report without writing files
  --check                 Exit non-zero if .agents/ is out of sync with .github/ (for CI)
  --mode copy|manifest    Skills mode: "copy" normalized skills (default) or "manifest" (.agents/skills.json)
  --emit-ci               Print a ready-to-use .github/workflows/check-antigravity-sync.yml snippet
  --report <path>         Write Markdown (.md) or JSON (.json) conversion report to file
  -h, --help              Show this help message
`;

/**
 * CLI entry point.
 */
export function main(argv = process.argv.slice(2)) {
  try {
    const opts = parseArgs(argv);
    if (opts.help) {
      process.stdout.write(USAGE);
      return 0;
    }

    const { report, inSync } = syncCopilotWorkspace(opts);

    if (opts.report && opts.report.toLowerCase().endsWith('.json') && (opts.dryRun || opts.check)) {
      process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    } else {
      process.stdout.write(formatMarkdownReport(report));
    }

    if (opts.check && !inSync) {
      return 1;
    }
    return 0;
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    return 2;
  }
}

function resolveRealPathSafe(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return path.resolve(p);
  }
}

const isDirectExecution =
  Boolean(process.argv[1]) &&
  resolveRealPathSafe(process.argv[1]) === resolveRealPathSafe(fileURLToPath(import.meta.url));

if (isDirectExecution) {
  process.exitCode = main();
}
