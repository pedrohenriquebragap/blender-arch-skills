#!/usr/bin/env node
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

function withTempRepoCopy(fn) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'blender-arch-skills-test-'));
  try {
    fs.cpSync(repoRoot, tmpDir, {
      recursive: true,
      filter: (src) => path.basename(src) !== '.git',
    });
    return fn(tmpDir);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function runValidator(cwd) {
  return spawnSync(process.execPath, [path.join(cwd, 'scripts', 'validate-plugin.mjs')], {
    cwd,
    encoding: 'utf8',
  });
}

test('validator passes on live repository', () => {
  const res = runValidator(repoRoot);
  assert.equal(res.status, 0, `Expected exit 0, got ${res.status}\n${res.stderr}`);
  assert.match(res.stdout, /Validation PASSED:/);
});

test('validator fails when manifests are out of sync', () => {
  withTempRepoCopy((tmp) => {
    const mirrorPath = path.join(tmp, '.antigravity-plugin', 'plugin.json');
    const data = JSON.parse(fs.readFileSync(mirrorPath, 'utf8'));
    data.version = '9.9.9';
    fs.writeFileSync(mirrorPath, JSON.stringify(data, null, 2) + '\n', 'utf8');

    const res = runValidator(tmp);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /not byte-for-byte identical/);
  });
});

test('validator fails when an extra top-level skill directory is added', () => {
  withTempRepoCopy((tmp) => {
    const extraDir = path.join(tmp, 'skills', 'extra-skill');
    fs.mkdirSync(extraDir, { recursive: true });
    fs.writeFileSync(
      path.join(extraDir, 'SKILL.md'),
      '---\nname: extra-skill\ndescription: Extra\n---\n',
      'utf8'
    );

    const res = runValidator(tmp);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /must contain only the single router directory/);
  });
});

test('validator fails when a lifecycle guide is unindexed in router SKILL.md', () => {
  withTempRepoCopy((tmp) => {
    const routerPath = path.join(tmp, 'skills', 'using-blender-arch-skills', 'SKILL.md');
    const updated = fs
      .readFileSync(routerPath, 'utf8')
      .replace(/\r\n/g, '\n')
      .replace(/^.*client-brief-interview\.md`.*\n/m, '');
    fs.writeFileSync(routerPath, updated, 'utf8');

    const res = runValidator(tmp);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /not indexed/);
  });
});

test('validator fails on broken template reference', () => {
  withTempRepoCopy((tmp) => {
    const readmePath = path.join(tmp, 'README.md');
    fs.appendFileSync(readmePath, '\nSee `templates/does-not-exist.md`.\n', 'utf8');

    const res = runValidator(tmp);
    assert.equal(res.status, 1);
    assert.match(res.stderr, /broken template reference/);
  });
});

test('session-start hook outputs valid SessionStart JSON', () => {
  let stdout;
  if (process.platform === 'win32') {
    const psScript = path.join(repoRoot, 'hooks', 'session-start.ps1');
    stdout = execFileSync(
      'powershell',
      ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psScript],
      { cwd: repoRoot, encoding: 'utf8' }
    );
  } else {
    const shScript = path.join(repoRoot, 'hooks', 'session-start.sh');
    stdout = execFileSync('bash', [shScript], { cwd: repoRoot, encoding: 'utf8' });
  }

  const parsed = JSON.parse(stdout);
  assert.equal(parsed.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.ok(
    parsed.hookSpecificOutput.additionalContext.includes('using-blender-arch-skills'),
    'Expected additionalContext to mention using-blender-arch-skills'
  );
});
