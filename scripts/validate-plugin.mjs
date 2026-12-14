#!/usr/bin/env node
/**
 * Zero-dependency validator for blender-arch-skills.
 * Enforces Single-Router Progressive Disclosure, manifest sync, frontmatter,
 * 6-section compliance, TOML commands, internal references, templates, and logo.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

const errors = [];

function addError(scope, message) {
  errors.push(`[${scope}] ${message}`);
}

function readUtf8(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;

  const fields = {};
  for (const rawLine of match[1].split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[key] = value;
  }
  return fields;
}

function validateManifests() {
  const rootManifestPath = path.join(repoRoot, 'plugin.json');
  const mirrorManifestPath = path.join(repoRoot, '.antigravity-plugin', 'plugin.json');

  if (!fs.existsSync(rootManifestPath)) {
    addError('manifest', 'Missing plugin.json');
    return;
  }
  if (!fs.existsSync(mirrorManifestPath)) {
    addError('manifest', 'Missing .antigravity-plugin/plugin.json');
    return;
  }

  const rootRaw = fs.readFileSync(rootManifestPath);
  const mirrorRaw = fs.readFileSync(mirrorManifestPath);
  if (!rootRaw.equals(mirrorRaw)) {
    addError('manifest', 'plugin.json and .antigravity-plugin/plugin.json are not byte-for-byte identical');
  }

  let manifest;
  try {
    manifest = JSON.parse(rootRaw.toString('utf8'));
  } catch (err) {
    addError('manifest', `Invalid JSON in plugin.json: ${err.message}`);
    return;
  }

  const requiredFields = [
    'name',
    'displayName',
    'version',
    'description',
    'logo',
    'author',
    'license',
    'keywords',
    'homepage',
    'repository',
    'suggestedPrompts',
  ];

  for (const field of requiredFields) {
    const val = manifest[field];
    const missing =
      val === undefined ||
      val === null ||
      (typeof val === 'string' && val.trim() === '') ||
      (Array.isArray(val) && val.length === 0);
    if (missing) {
      addError('manifest', `Missing or empty required field: ${field}`);
    }
  }

  if (manifest.version && !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(manifest.version)) {
    addError('manifest', `Invalid semver version: "${manifest.version}"`);
  }

  if (manifest.logo) {
    const logoPath = path.join(repoRoot, manifest.logo);
    if (!fs.existsSync(logoPath)) {
      addError('manifest', `Manifest logo file not found: "${manifest.logo}"`);
    }
  }
}

function validateSkillStructure(relPath, expectedName, content) {
  const requiredSections = [
    '## Overview',
    '## When to Use',
    '## Process',
    '## Common Rationalizations',
    '## Red Flags',
    '## Verification',
  ];

  const fm = parseFrontmatter(content);
  if (!fm) {
    addError('skills', `${relPath}: missing or malformed YAML frontmatter`);
  } else {
    if (fm.name !== expectedName) {
      addError('skills', `${relPath}: frontmatter name "${fm.name ?? ''}" does not match "${expectedName}"`);
    }
    if (!fm.description || fm.description.trim().length === 0) {
      addError('skills', `${relPath}: frontmatter description is empty`);
    }
  }

  for (const heading of requiredSections) {
    const headingRegex = new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm');
    if (!headingRegex.test(content)) {
      addError('skills', `${relPath}: missing required section "${heading}"`);
    }
  }
}

function validateSkillsAndGuides() {
  const skillsDir = path.join(repoRoot, 'skills');
  if (!fs.existsSync(skillsDir)) {
    addError('skills', 'Missing skills/ directory');
    return { routerCount: 0, guideCount: 0 };
  }

  const topDirs = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);

  if (topDirs.length !== 1 || topDirs[0] !== 'using-blender-arch-skills') {
    addError(
      'skills',
      `skills/ must contain only the single router directory "using-blender-arch-skills" (found: ${topDirs.join(', ')})`
    );
  }

  const routerRelPath = 'skills/using-blender-arch-skills/SKILL.md';
  const routerFile = path.join(repoRoot, routerRelPath);
  if (!fs.existsSync(routerFile)) {
    addError('skills', `Missing ${routerRelPath}`);
    return { routerCount: 0, guideCount: 0 };
  }

  const routerContent = readUtf8(routerFile).replace(/\r\n/g, '\n');
  validateSkillStructure(routerRelPath, 'using-blender-arch-skills', routerContent);

  const guidesDir = path.join(skillsDir, 'using-blender-arch-skills', 'references');
  if (!fs.existsSync(guidesDir)) {
    addError('skills', 'Missing skills/using-blender-arch-skills/references/ directory');
    return { routerCount: 1, guideCount: 0 };
  }

  const guideDirs = fs
    .readdirSync(guidesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  const diskGuides = new Set();
  for (const name of guideDirs) {
    const relPath = `skills/using-blender-arch-skills/references/${name}/${name}.md`;
    const fullPath = path.join(guidesDir, name, `${name}.md`);
    if (!fs.existsSync(fullPath)) {
      addError('skills', `Missing lifecycle guide ${relPath}`);
      continue;
    }
    diskGuides.add(name);
    const content = readUtf8(fullPath).replace(/\r\n/g, '\n');
    validateSkillStructure(relPath, name, content);
  }

  const indexedGuides = new Set();
  const indexRegex = /File:\s*`references\/([a-z0-9-]+)\/\1\.md`/g;
  let match;
  while ((match = indexRegex.exec(routerContent)) !== null) {
    const name = match[1];
    if (indexedGuides.has(name)) {
      addError('skills', `${routerRelPath}: duplicate index entry for "${name}"`);
    }
    indexedGuides.add(name);
  }

  for (const name of diskGuides) {
    if (!indexedGuides.has(name)) {
      addError('skills', `Lifecycle guide "${name}" on disk is not indexed in ${routerRelPath}`);
    }
  }
  for (const name of indexedGuides) {
    if (!diskGuides.has(name)) {
      addError(
        'skills',
        `${routerRelPath} indexes "${name}" but skills/using-blender-arch-skills/references/${name}/${name}.md does not exist`
      );
    }
  }

  return { routerCount: 1, guideCount: diskGuides.size };
}

function validateAgents() {
  const agentsDir = path.join(repoRoot, 'agents');
  if (!fs.existsSync(agentsDir)) {
    addError('agents', 'Missing agents/ directory');
    return [];
  }

  const agentFiles = fs.readdirSync(agentsDir).filter((f) => f.endsWith('.md'));
  const agentNames = [];

  for (const file of agentFiles) {
    const stem = path.basename(file, '.md');
    const relPath = `agents/${file}`;
    const content = readUtf8(path.join(agentsDir, file)).replace(/\r\n/g, '\n');
    const fm = parseFrontmatter(content);

    agentNames.push(stem);
    if (!fm) {
      addError('agents', `${relPath}: missing or malformed YAML frontmatter`);
    } else {
      if (fm.name !== stem) {
        addError('agents', `${relPath}: frontmatter name "${fm.name ?? ''}" does not match filename "${stem}"`);
      }
      if (!fm.description || fm.description.trim().length === 0) {
        addError('agents', `${relPath}: frontmatter description is empty`);
      }
    }

    for (const heading of ['## Output Format', '## Composition']) {
      const headingRegex = new RegExp(`^${heading}\\s*$`, 'm');
      if (!headingRegex.test(content)) {
        addError('agents', `${relPath}: missing required section "${heading}"`);
      }
    }
  }

  return agentNames;
}

function validateCommands() {
  const commandsDir = path.join(repoRoot, 'commands');
  if (!fs.existsSync(commandsDir)) {
    addError('commands', 'Missing commands/ directory');
    return new Set();
  }

  const commandFiles = fs.readdirSync(commandsDir).filter((f) => f.endsWith('.toml'));
  const commandNames = new Set();

  for (const file of commandFiles) {
    const stem = path.basename(file, '.toml');
    commandNames.add(stem);
    const relPath = `commands/${file}`;
    const content = readUtf8(path.join(commandsDir, file)).replace(/\r\n/g, '\n');

    const descMatch = content.match(/^description\s*=\s*"([^"]*)"/m);
    if (!descMatch || descMatch[1].trim().length === 0) {
      addError('commands', `${relPath}: missing or empty description = "..."`);
    }

    const promptStart = content.match(/^prompt\s*=\s*"""\s*\n([\s\S]*?)"""\s*$/m);
    if (!promptStart) {
      addError('commands', `${relPath}: missing or unclosed multiline prompt = """..."""`);
    } else if (promptStart[1].trim().length === 0) {
      addError('commands', `${relPath}: prompt body is empty`);
    }
  }

  return commandNames;
}

function validateTemplates() {
  const templatesDir = path.join(repoRoot, 'templates');
  if (!fs.existsSync(templatesDir)) {
    addError('templates', 'Missing templates/ directory');
    return 0;
  }

  let count = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else count++;
    }
  };
  walk(templatesDir);

  if (count === 0) {
    addError('templates', 'templates/ directory is empty');
  }
  return count;
}

function collectMarkdownAndTomlFiles() {
  const files = [];
  for (const f of ['README.md', 'AGENTS.md', 'GEMINI.md']) {
    const full = path.join(repoRoot, f);
    if (fs.existsSync(full)) files.push({ rel: f, full });
  }

  for (const dir of ['skills', 'agents', 'commands', 'rules']) {
    const base = path.join(repoRoot, dir);
    if (!fs.existsSync(base)) continue;
    const walk = (current) => {
      for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith('.md') || entry.name.endsWith('.toml')) {
          files.push({ rel: path.relative(repoRoot, full).replace(/\\/g, '/'), full });
        }
      }
    };
    walk(base);
  }

  return files;
}

function validateReferencesAndCommands(commandNames) {
  const files = collectMarkdownAndTomlFiles();
  const routerGuidesRoot = path.join(repoRoot, 'skills', 'using-blender-arch-skills');

  for (const { rel, full } of files) {
    const content = readUtf8(full);

    // 1. Shared root references: `references/<file>.md`
    const rootRefRegex = /`(references\/[a-zA-Z0-9._-]+\.md)`/g;
    let match;
    while ((match = rootRefRegex.exec(content)) !== null) {
      const target = path.join(repoRoot, match[1]);
      if (!fs.existsSync(target)) {
        addError('refs', `${rel}: broken shared reference "${match[1]}"`);
      }
    }

    // 2. Router lifecycle guide references: `references/<name>/<name>.md`
    const guideRefRegex = /`(references\/[a-z0-9-]+\/[a-z0-9-]+\.md)`/g;
    while ((match = guideRefRegex.exec(content)) !== null) {
      const target = path.join(routerGuidesRoot, match[1]);
      if (!fs.existsSync(target)) {
        addError('refs', `${rel}: broken lifecycle guide reference "${match[1]}"`);
      }
    }

    // 3. Template references: `templates/<path>`
    const tplRefRegex = /`(templates\/[a-zA-Z0-9._\/-]+)`/g;
    while ((match = tplRefRegex.exec(content)) !== null) {
      if (match[1].endsWith('/')) continue;
      const target = path.join(repoRoot, match[1]);
      if (!fs.existsSync(target)) {
        addError('refs', `${rel}: broken template reference "${match[1]}"`);
      }
    }

    // 4. Standalone backticked slash commands: `/cmd`
    const cmdRegex = /`\/([a-z0-9-]+)`/g;
    while ((match = cmdRegex.exec(content)) !== null) {
      const cmd = match[1];
      if (!commandNames.has(cmd)) {
        addError('refs', `${rel}: references unknown slash command "/${cmd}" (no commands/${cmd}.toml)`);
      }
    }
  }
}

validateManifests();
const { routerCount, guideCount } = validateSkillsAndGuides();
const agentNames = validateAgents();
const commandNames = validateCommands();
const templateCount = validateTemplates();
validateReferencesAndCommands(commandNames);

if (errors.length > 0) {
  console.error(`\nValidation FAILED with ${errors.length} error(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Validation PASSED: ${routerCount} router skill + ${guideCount} lifecycle guides, ${agentNames.length} agents, ${commandNames.size} commands, ${templateCount} templates.`
);
