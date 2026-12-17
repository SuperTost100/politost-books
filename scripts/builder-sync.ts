/**
 * Fail when a book the builder publishes was edited by hand. A book with a `.builder.json` must
 * match it file by file. With --base, a book this PR changes that came from the builder (its
 * ptsb.json names the builder as producer, here or on the base) must have one: its content is
 * fixed in politost-smartbook-builder and published from there, so the next export keeps the fix.
 * A PR that deletes or renames one of these books fails too. Books the PR does not touch are not
 * read, and books written by hand, such as books/esempio, pass. The cover is the repo's.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BOOKS_DIR, BUILDER_MANIFEST, annotate, backportHint, builderSyncErrors, changedBooks, collectFiles, listBooks, madeByBuilder, readBuilderManifest, readOptions } from './books.ts';

const options = readOptions();
// The books this PR changes, deleted ones included. A change to the cover alone doesn't count.
const changed = options.base ? changedBooks(options.base, true) : null;
let failed = 0;

function builderBook(folder: string): boolean {
  const path = join(BOOKS_DIR, folder, 'ptsb.json');
  if (madeByBuilder(existsSync(path) ? readFileSync(path, 'utf-8') : null)) return true;
  if (!options.base) return false;
  try {
    return madeByBuilder(execFileSync('git', ['show', `${options.base}:${path}`], { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }));
  } catch {
    return false; // No ptsb.json on the base either.
  }
}

// With --base only the books this PR changes are read; on main every book is.
for (const folder of changed ? [...changed].sort() : listBooks()) {
  if (!existsSync(join(BOOKS_DIR, folder))) {
    // A deleted (or renamed) book: only the builder may unpublish one of its books.
    if (builderBook(folder)) {
      annotate('error', join(BOOKS_DIR, folder), `this PR deletes books/${folder}, which the builder publishes. ${backportHint(folder)}`);
      failed++;
    }
    continue;
  }
  const manifestPath = join(BOOKS_DIR, folder, BUILDER_MANIFEST);
  let files, manifest;
  try {
    files = collectFiles(folder); // First, so nothing below reads through a symlink.
    manifest = readBuilderManifest(folder);
  } catch (err) {
    annotate('error', manifestPath, (err as Error).message);
    failed++;
    continue;
  }
  if (!manifest) {
    if (changed && builderBook(folder)) {
      annotate('error', join(BOOKS_DIR, folder, 'smartbook.json'), `books/${folder} has no ${BUILDER_MANIFEST}, so this change did not come from the builder. ${backportHint(folder)}`);
      failed++;
    }
    continue;
  }
  const errors = builderSyncErrors(files, manifest);
  for (const message of errors) {
    const file = message.split(' ')[0];
    annotate('error', join(BOOKS_DIR, folder, file), `hand edit in books/${folder}: ${message}. ${backportHint(folder, manifest.projectId)}`);
  }
  if (errors.length) failed++;
  else console.log(`ok  ${folder} matches ${BUILDER_MANIFEST}`);
}

if (failed) {
  console.error(`${failed} book(s) differ from what the builder published.`);
  process.exit(1);
}
