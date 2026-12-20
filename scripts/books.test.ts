import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { builderSyncErrors, changedBooks, collectFiles, compareSemver, isSemver, lastChange, madeByBuilder } from './books.ts';

test('isSemver accepts MAJOR.MINOR.PATCH with optional prerelease', () => {
  assert.ok(isSemver('1.0.0'));
  assert.ok(isSemver('2.10.3-beta.1'));
  assert.ok(!isSemver('1.0'));
  assert.ok(!isSemver(1));
});

test('compareSemver follows semver precedence', () => {
  const sorted = ['1.0.0-alpha', '1.0.0-alpha.1', '1.0.0-alpha.beta', '1.0.0-beta', '1.0.0-beta.2', '1.0.0-beta.11', '1.0.0-rc.1', '1.0.0', '1.0.1', '1.2.0', '1.10.0', '2.0.0'];
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(compareSemver(sorted[i - 1], sorted[i]) < 0, `${sorted[i - 1]} < ${sorted[i]}`);
    assert.ok(compareSemver(sorted[i], sorted[i - 1]) > 0, `${sorted[i]} > ${sorted[i - 1]}`);
  }
  assert.equal(compareSemver('1.2.3', '1.2.3+build'), 0);
});

test('builderSyncErrors lists every file that differs from the manifest, and nothing for a published folder', () => {
  const sha = (text: string) => createHash('sha256').update(text).digest('hex');
  const bytes = (text: string) => new TextEncoder().encode(text);
  const manifest = { files: { 'smartbook.json': sha('{}'), 'chapters/01-a.md': sha('testo'), 'esami.md': sha('esami') } };
  assert.deepEqual(builderSyncErrors({ 'smartbook.json': bytes('{}'), 'chapters/01-a.md': bytes('testo'), 'esami.md': bytes('esami') }, manifest), []);
  assert.deepEqual(builderSyncErrors({ 'smartbook.json': bytes('{}'), 'chapters/01-a.md': bytes('testo corretto'), 'grafici.json': bytes('[]') }, manifest), [
    'chapters/01-a.md was edited outside the builder',
    'esami.md was removed outside the builder',
    'grafici.json was added outside the builder',
  ]);
});

test('madeByBuilder reads the producer of ptsb.json', () => {
  assert.ok(madeByBuilder('{"producer": "politost-smart-builder/0.5.1-alpha"}'));
  assert.ok(!madeByBuilder('{"producer": "someone-else/1.0"}'));
  assert.ok(!madeByBuilder('{}'));
  assert.ok(!madeByBuilder('not json'));
  assert.ok(!madeByBuilder(null));
});

test('collectFiles refuses a symlink anywhere in a book folder', () => {
  const root = mkdtempSync(join(tmpdir(), 'books-'));
  const secret = join(root, 'secret.txt');
  writeFileSync(secret, 'build machine secret');
  const book = (name: string) => {
    mkdirSync(join(root, name, 'assets'), { recursive: true });
    writeFileSync(join(root, name, 'smartbook.json'), '{}');
    return join(root, name);
  };
  try {
    book('clean');
    assert.deepEqual(Object.keys(collectFiles('clean', root)), ['smartbook.json']);

    symlinkSync(secret, join(book('asset'), 'assets', 'leak.png'));
    assert.throws(() => collectFiles('asset', root), /asset\/assets\/leak\.png is a symlink/);

    symlinkSync(secret, join(book('cover'), 'cover.svg'));
    assert.throws(() => collectFiles('cover', root), /cover\/cover\.svg is a symlink/);

    symlinkSync(secret, join(book('dotfile'), '.builder.json'));
    assert.throws(() => collectFiles('dotfile', root), /dotfile\/\.builder\.json is a symlink/);

    symlinkSync(join(book('dir'), 'assets'), join(root, 'dir', 'more'));
    assert.throws(() => collectFiles('dir', root), /dir\/more is a symlink/);

    mkdirSync(join(book('dotdir'), '.cache'));
    symlinkSync(secret, join(root, 'dotdir', '.cache', 'leak'));
    assert.throws(() => collectFiles('dotdir', root), /dotdir\/\.cache\/leak is a symlink/);

    mkdirSync(join(book('coverdir'), 'cover.svg'));
    symlinkSync(secret, join(root, 'coverdir', 'cover.svg', 'leak'));
    assert.throws(() => collectFiles('coverdir', root), /coverdir\/cover\.svg\/leak is a symlink/);

    symlinkSync(book('target'), join(root, 'linked'));
    assert.throws(() => collectFiles('linked', root), /linked is a symlink/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

// Git variables a git hook or `git -c` passes down: they name another repo or override its config.
const GIT_INHERITED_VARS = [
  'GIT_DIR',
  'GIT_WORK_TREE',
  'GIT_INDEX_FILE',
  'GIT_COMMON_DIR',
  'GIT_OBJECT_DIRECTORY',
  'GIT_CONFIG_PARAMETERS',
  'GIT_CONFIG_COUNT',
];

/**
 * A throwaway git repo with books/, as the cwd while `body` runs. The inherited git variables are
 * cleared meanwhile, so nothing writes to another repo and the caller's config overrides don't apply.
 */
function inRepo(body: (commit: (date: string, files: Record<string, string | null>) => void) => void) {
  const dir = mkdtempSync(join(tmpdir(), 'books-git-'));
  const cwd = process.cwd();
  const saved: Record<string, string | undefined> = {};
  for (const name of GIT_INHERITED_VARS) {
    saved[name] = process.env[name];
    delete process.env[name];
  }
  const run = (args: string[], date?: string) =>
    execFileSync('git', args, { cwd: dir, env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date } });
  run(['init', '-q', '-b', 'main']);
  run(['config', 'user.email', 'test@example.com']);
  run(['config', 'user.name', 'test']);
  run(['config', 'commit.gpgsign', 'false']);
  run(['config', 'tag.gpgsign', 'false']);
  const commit = (date: string, files: Record<string, string | null>) => {
    for (const [path, text] of Object.entries(files)) {
      if (text === null) rmSync(join(dir, path), { recursive: true });
      else {
        mkdirSync(join(dir, path, '..'), { recursive: true });
        writeFileSync(join(dir, path), text);
      }
    }
    run(['add', '-A']);
    run(['commit', '-q', '-m', date], date);
  };
  try {
    process.chdir(dir);
    body(commit);
  } finally {
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
    for (const [name, value] of Object.entries(saved)) if (value !== undefined) process.env[name] = value;
  }
}

test('changedBooks counts what goes into the package, and a deleted or renamed book', () => {
  inRepo((commit) => {
    const book = (id: string) => ({ [`books/${id}/smartbook.json`]: '{}', [`books/${id}/chapters/01.md`]: id });
    commit('2026-01-01T00:00:00Z', { ...book('cover'), ...book('dotfile'), ...book('chapter'), ...book('deleted'), ...book('renamed') });
    execFileSync('git', ['tag', 'base']);
    commit('2026-01-02T00:00:00Z', {
      'books/cover/cover.svg': '<svg/>',
      'books/dotfile/.builder.json': '{}',
      'books/dotfile/assets/.DS_Store': 'x',
      'books/chapter/chapters/01.md': 'changed',
      'books/deleted': null,
      'books/README.md': 'not a book',
      'books/.gitkeep': '',
    });
    execFileSync('git', ['mv', 'books/renamed', 'books/moved']);
    execFileSync('git', ['commit', '-q', '-m', 'rename']);
    assert.deepEqual([...changedBooks('base')].sort(), ['chapter', 'deleted', 'moved', 'renamed']);
    assert.deepEqual([...changedBooks('base', true)].sort(), ['chapter', 'deleted', 'dotfile', 'moved', 'renamed']);
  });
});

test('inRepo ignores a GIT_DIR inherited from a git hook', () => {
  const outer = mkdtempSync(join(tmpdir(), 'books-outer-'));
  const env = { ...process.env };
  for (const name of GIT_INHERITED_VARS) delete env[name];
  execFileSync('git', ['init', '-q', outer], { env });
  const inherited = process.env.GIT_DIR;
  process.env.GIT_DIR = join(outer, '.git');
  try {
    inRepo((commit) => {
      commit('2026-01-01T00:00:00Z', { 'books/a/smartbook.json': '{}' });
      assert.equal(lastChange('a'), '2026-01-01T00:00:00.000Z');
    });
    assert.equal(process.env.GIT_DIR, join(outer, '.git'));
    const outerGit = { ...env, GIT_DIR: join(outer, '.git') };
    assert.throws(() => execFileSync('git', ['config', '--local', 'user.email'], { env: outerGit, stdio: 'pipe' }));
  } finally {
    if (inherited === undefined) delete process.env.GIT_DIR;
    else process.env.GIT_DIR = inherited;
    rmSync(outer, { recursive: true, force: true });
  }
});

test('lastChange dates a book by the files that go into the package', () => {
  inRepo((commit) => {
    commit('2026-01-01T10:00:00Z', { 'books/a/smartbook.json': '{}' });
    commit('2026-02-01T10:00:00Z', { 'books/a/cover.svg': '<svg/>', 'books/a/.builder.json': '{}', 'books/a/assets/.DS_Store': 'x' });
    assert.equal(lastChange('a'), '2026-01-01T10:00:00.000Z');
    commit('2026-03-01T10:00:00Z', { 'books/a/assets/fig.png': 'png' });
    assert.equal(lastChange('a'), '2026-03-01T10:00:00.000Z');
  });
});
