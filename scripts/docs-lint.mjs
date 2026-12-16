import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const DOCS_DIR = resolve(ROOT, 'docs');
const PLANS_DIR = resolve(DOCS_DIR, 'plans');
const INDEX_FILE = resolve(DOCS_DIR, 'README.md');
const LINK_RE = /!?\[[^\]]*\]\((?:<([^>]+)>|([^)\s]+))(?:\s+"[^"]*")?\)/g;
const CODE_RE = /```[\s\S]*?```|`[^`\n]*`/g;

function listMarkdownFiles() {
  const stdout = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '*.md'],
    { cwd: ROOT, encoding: 'utf8' }
  );
  return stdout
    .split('\n')
    .filter(Boolean)
    .map((file) => resolve(ROOT, file))
    .filter((file) => existsSync(file) && statSync(file).isFile());
}

function extractLinkTargets(filePath) {
  const text = readFileSync(filePath, 'utf8').replaceAll(CODE_RE, '');
  const targets = [];
  for (const match of text.matchAll(LINK_RE)) {
    const raw = (match[1] ?? match[2] ?? '').trim();
    if (
      !raw ||
      raw.startsWith('/') ||
      raw.startsWith('#') ||
      raw.includes('{') ||
      raw.includes('<')
    ) {
      continue;
    }
    if (/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw)) {
      continue;
    }
    const cleanPath = decodeURIComponent(raw.split('#')[0].split('?')[0]);
    if (!cleanPath) continue;
    targets.push({ raw, target: resolve(dirname(filePath), cleanPath) });
  }
  return targets;
}

function getIgnoredPaths(targets) {
  const inside = targets.filter((t) => t.startsWith(`${ROOT}/`));
  if (inside.length === 0) return new Set();
  try {
    const stdout = execFileSync('git', ['check-ignore', '--no-index', '--stdin'], {
      cwd: ROOT,
      encoding: 'utf8',
      input: inside.map((t) => relative(ROOT, t)).join('\n'),
    });
    return new Set(
      stdout
        .split('\n')
        .filter(Boolean)
        .map((line) => resolve(ROOT, line))
    );
  } catch {
    return new Set();
  }
}

function walkMarkdown(dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = resolve(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMarkdown(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results.toSorted((a, b) => a.localeCompare(b));
}

const errors = [];
const files = listMarkdownFiles();
const missing = [];

for (const file of files) {
  for (const { raw, target } of extractLinkTargets(file)) {
    if (!existsSync(target)) {
      missing.push({ file, raw, target });
    }
  }
}

const ignored = getIgnoredPaths(missing.map((m) => m.target));
for (const { file, raw, target } of missing) {
  if (!ignored.has(target)) {
    errors.push(`${relative(ROOT, file)}: broken link: ${raw}`);
  }
}

if (existsSync(INDEX_FILE)) {
  const indexed = new Set(extractLinkTargets(INDEX_FILE).map((t) => t.target));
  for (const docFile of walkMarkdown(DOCS_DIR)) {
    if (docFile === INDEX_FILE || docFile.startsWith(`${PLANS_DIR}/`)) continue;
    if (!indexed.has(docFile)) {
      errors.push(`${relative(ROOT, docFile)}: missing from docs/README.md`);
    }
  }
} else {
  errors.push('docs/README.md: missing');
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(error);
  }
  process.exit(1);
}

console.log(`docs:lint: ${files.length} files checked, no errors`);
