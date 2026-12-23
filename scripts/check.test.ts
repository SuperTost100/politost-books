import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const CHECK = resolve('scripts/check.ts');
const TSX = import.meta.resolve('tsx');

const CHAPTER = `:::image{src="assets/retta.svg" alt="Una retta"}
:::

:::example{id="1.1"}
Risolvi $2x = 6$.

:::solution
Si divide per 2: $x = 3$.
:::
:::`;

/** Run check.ts the way CI does, in a folder that holds only this book. */
function checkBook(specVersion: string, extra: Record<string, string> = {}) {
  const root = mkdtempSync(join(tmpdir(), 'check-'));
  const files: Record<string, string> = {
    'smartbook.json': JSON.stringify({
      id: 'prova',
      title: 'Prova',
      subject: 'Prova',
      version: '1.0.0',
      specVersion,
      sections: Object.fromEntries(
        ['smartbook', 'formulario', 'esercizi', 'esami', 'ide', 'grafici', 'risposte'].map((key) => [key, { enabled: key === 'smartbook', label: key }]),
      ),
      chapters: [{ id: 'uno', number: 1, title: 'Uno', file: '01-uno.md' }],
    }),
    'chapters/01-uno.md': `---\nchapter: 1\ntitle: Uno\n---\n\n## p1 | Primo\n\n${CHAPTER}\n`,
    'assets/retta.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0L10 10"/></svg>',
    ...extra,
  };
  try {
    for (const [path, text] of Object.entries(files)) {
      const full = join(root, 'books/prova', path);
      mkdirSync(dirname(full), { recursive: true });
      writeFileSync(full, text);
    }
    const { status, stdout, stderr } = spawnSync(process.execPath, ['--import', TSX, CHECK], { cwd: root, encoding: 'utf-8' });
    return { status, output: stdout + stderr };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test('check accepts a book with a folded solution and an SVG image', () => {
  const { status, output } = checkBook('1.5');
  assert.equal(status, 0, output);
  assert.match(output, /^ok {2}prova@1\.0\.0$/m);
  assert.doesNotMatch(output, /::warning/);
});

test('check accepts a book with its own licence file, and refuses any other file the reader never reads', () => {
  const licensed = checkBook('1.5', { LICENSE: 'CC BY 4.0' });
  assert.equal(licensed.status, 0, licensed.output);
  const notes = checkBook('1.5', { 'appunti.txt': 'da rivedere' });
  assert.equal(notes.status, 1, notes.output);
  assert.match(notes.output, /::error .*appunti\.txt/);
});

test('check refuses a folded solution in a book that declares an older format', () => {
  const { status, output } = checkBook('1.3');
  assert.equal(status, 1, output);
  assert.match(output, /::error .*:::solution.*1\.5/);
});
