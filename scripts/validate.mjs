#!/usr/bin/env node
/**
 * ai-toolkit 仓库校验脚本（零依赖）
 * 用法：node scripts/validate.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const requiredFiles = ['README.md', 'LICENSE', 'LICENSE-DOCS', 'CONTRIBUTING.md'];
for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) fail(`缺少根文件：${file}`);
}

function listDirs(rel) {
  const abs = join(root, rel);
  if (!existsSync(abs)) return [];
  return readdirSync(abs, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort();
}

function read(rel) {
  return readFileSync(join(root, rel), 'utf8');
}

function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  if (!match) return null;
  const fields = {};
  const lines = match[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const kv = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(lines[i]);
    if (!kv) continue;
    const [, key, rawValue] = kv;
    let value = rawValue.trim();
    if (value === '' || value === '>' || value === '|' || value === '>-' || value === '|-') {
      const collected = [];
      for (let j = i + 1; j < lines.length; j += 1) {
        if (/^\S/.test(lines[j]) && lines[j].trim() !== '') break;
        if (lines[j].trim() !== '') collected.push(lines[j].trim());
      }
      value = collected.join(' ').trim();
    }
    fields[key] = value;
  }
  return fields;
}

function requireIndexEntry(indexRel, name, kind) {
  const abs = join(root, indexRel);
  if (!existsSync(abs)) {
    fail(`缺少索引文件：${indexRel}`);
    return;
  }
  const text = read(indexRel);
  if (!text.includes(`${name}/`)) fail(`${kind} “${name}” 未出现在索引 ${indexRel} 中`);
}

const skills = listDirs('skills');
for (const name of skills) {
  const rel = `skills/${name}/SKILL.md`;
  if (!existsSync(join(root, rel))) {
    fail(`Skill “${name}” 缺少 SKILL.md`);
    continue;
  }
  const text = read(rel);
  const fm = parseFrontmatter(text);
  if (!fm) {
    fail(`${rel} 缺少 YAML frontmatter`);
    continue;
  }
  for (const key of ['name', 'description', 'license']) {
    if (!fm[key] || !fm[key].trim()) fail(`${rel} 的 frontmatter 缺少必填字段：${key}`);
  }
  if (fm.name && fm.name.replace(/^["']|["']$/g, '') !== name) {
    fail(`${rel} 的 name（${fm.name}）与目录名（${name}）不一致`);
  }
  requireIndexEntry('skills/README.md', name, 'Skill');
}

const plugins = listDirs('plugins');
for (const name of plugins) {
  const rel = `plugins/${name}/README.md`;
  if (!existsSync(join(root, rel))) {
    fail(`Plugin “${name}” 缺少 README.md`);
    continue;
  }
  if (read(rel).trim().length < 50) warn(`Plugin “${name}” 的 README.md 内容过短`);
  requireIndexEntry('plugins/README.md', name, 'Plugin');
}

const solutions = listDirs('solutions');
for (const name of solutions) {
  const rel = `solutions/${name}/README.md`;
  if (!existsSync(join(root, rel))) {
    fail(`Solution “${name}” 缺少 README.md`);
    continue;
  }
  if (read(rel).trim().length < 50) warn(`Solution “${name}” 的 README.md 内容过短`);
  requireIndexEntry('solutions/README.md', name, 'Solution');
}

const TEXT_EXTENSIONS = new Set([
  '.md', '.txt', '.json', '.yml', '.yaml', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx',
  '.ps1', '.sh', '.py', '.cmd', '.bat', '.toml', '.html', '.css', '.csv', '.xml', '.svg',
]);
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', '.venv', 'venv']);
const privacyPatterns = [
  {
    re: /[A-Za-z]:[\\/]Users[\\/](?!<)/g,
    label: '疑似包含 Windows 用户目录的绝对路径（请改用占位符、~ 或 %USERPROFILE%）',
  },
];
let scanned = 0;
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const abs = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(abs);
      continue;
    }
    if (!entry.isFile()) continue;
    if (!TEXT_EXTENSIONS.has(extname(entry.name).toLowerCase())) continue;
    if (statSync(abs).size > 2 * 1024 * 1024) continue;
    const rel = relative(root, abs).replaceAll('\\', '/');
    if (rel === 'scripts/validate.mjs') continue;
    const text = readFileSync(abs, 'utf8');
    scanned += 1;
    for (const { re, label } of privacyPatterns) {
      re.lastIndex = 0;
      if (re.test(text)) fail(`${rel} ${label}`);
    }
  }
}
walk(root);

const summary = `skills ${skills.length} 个，plugins ${plugins.length} 个，solutions ${solutions.length} 个，扫描文本文件 ${scanned} 个`;
for (const message of warnings) console.warn(`⚠️  ${message}`);
if (errors.length > 0) {
  console.error(`❌ 校验失败（${errors.length} 项）：`);
  for (const message of errors) console.error(`  - ${message}`);
  process.exit(1);
}
console.log(`✅ 校验通过：${summary}`);
