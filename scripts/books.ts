import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parseArgs } from 'node:util';

export const BOOKS_DIR = 'books';
/** Shown on the books site and listed in catalog.json, but not packed into the .ptsb. */
export const COVER_FILE = 'cover.svg';

export interface Options {
  /** Git ref to compare against, e.g. origin/main. */
  base?: string;
  /** Only books with files changed since `base`. */
  onlyChanged: boolean;
}

export function readOptions(): Options {
  const { values } = parseArgs({
    options: {
      base: { type: 'string' },
      'only-changed': { type: 'boolean', default: false },
    },
  });
  if (values['only-changed'] && !values.base) {
    throw new Error('--only-changed needs --base <ref>');
  }
  return { base: values.base, onlyChanged: values['only-changed'] ?? false };
}

export function git(...args: string[]): string {
  return execFileSync('git', args, { encoding: 'utf-8' }).trim();
}

/** Every folder under books/, sorted. */
export function listBooks(): string[] {
  return readdirSync(BOOKS_DIR)
    .filter((name) => !name.startsWith('.') && statSync(join(BOOKS_DIR, name)).isDirectory())
    .sort();
}

/**
 * The manifest the builder's `npm run publish-book` writes into a book folder: the sha256 of every
 * file `collectFiles` returns. A book with one is written by the builder only.
 */
export const BUILDER_MANIFEST = '.builder.json';

/** Whether a book's ptsb.json (its text, or null when there is none) names the builder as its producer. */
export function madeByBuilder(ptsbJson: string | null): boolean {
  if (ptsbJson === null) return false;
  try {
    return String((JSON.parse(ptsbJson) as { producer?: unknown }).producer ?? '').startsWith('politost-smart-builder/');
  } catch {
    return false; // Not JSON: the reader's own check reports it.
  }
}

/**
 * What happens to a change to a builder book. A contributor outside the project cannot run the builder, so a maintainer
 * carries the change into it and publishes the book again on the same branch.
 */
export function backportHint(folder: string, projectId = '<project id>'): string {
  return `This book is written in the PoliTost Smart Builder, which publishes the whole folder. Your change is not lost: a maintainer carries it into the builder and publishes the book again on this branch, and then this check passes. Maintainers: follow "Books from the builder" in CONTRIBUTING.md (back-port with --project ${projectId} --from <checkout>/books/${folder}).`;
}

export function readBuilderManifest(folder: string): { projectId?: string; files: Record<string, string> } | null {
  const path = join(BOOKS_DIR, folder, BUILDER_MANIFEST);
  if (!existsSync(path)) return null;
  const manifest = JSON.parse(readFileSync(path, 'utf-8')) as { files?: unknown };
  if (!manifest.files || typeof manifest.files !== 'object') throw new Error(`${path} has no "files" map`);
  return manifest as { projectId?: string; files: Record<string, string> };
}

/**
 * The files of a book that differ from its builder manifest, each as one message: changed, added
 * by hand, or removed. An empty list means the folder is exactly what the builder published.
 */
export function builderSyncErrors(files: Record<string, Uint8Array>, manifest: { files: Record<string, string> }): string[] {
  const errors: string[] = [];
  for (const path of [...new Set([...Object.keys(files), ...Object.keys(manifest.files)])].sort()) {
    if (!(path in manifest.files)) errors.push(`${path} was added outside the builder`);
    else if (!(path in files)) errors.push(`${path} was removed outside the builder`);
    else if (createHash('sha256').update(files[path]).digest('hex') !== manifest.files[path]) errors.push(`${path} was edited outside the builder`);
  }
  return errors;
}

/**
 * Book folders with a packed file added, changed or removed since `base`, a folder deleted or
 * renamed included. The cover and dotfiles are not packed, so a change to them alone doesn't count,
 * unless `withDotfiles` is set: then only the cover is left out.
 */
export function changedBooks(base: string, withDotfiles = false): Set<string> {
  const out = git('diff', '--name-only', '--no-renames', `${base}...HEAD`, '--', BOOKS_DIR);
  const books = new Set<string>();
  for (const path of out.split('\n').filter(Boolean)) {
    const [, folder, ...rest] = path.split('/');
    // A file right under books/, such as a README, and hidden folders are not books (see listBooks).
    if (!rest.length || folder.startsWith('.')) continue;
    if (rest.join('/') === COVER_FILE) continue;
    if (!withDotfiles && rest.some((part) => part.startsWith('.'))) continue;
    books.add(folder);
  }
  return books;
}

/**
 * The date of the last commit that changed a packed file of the book (not the cover or a dotfile),
 * so a rebuild of the same version gives the same bytes. A book not committed yet, while you
 * preview it locally, gets the current time.
 */
export function lastChange(folder: string): string {
  const root = `${BOOKS_DIR}/${folder}`;
  // In a pathspec * also matches /, so the last one leaves out dotfiles at any depth.
  const date = git('log', '-1', '--format=%cI', '--', root, `:(exclude)${root}/${COVER_FILE}`, `:(exclude)${root}/.*`, `:(exclude)${root}/*/.*`);
  return (date ? new Date(date) : new Date()).toISOString();
}

/**
 * Throw when the path is a symlink. Git keeps a symlink from a pull request as it is, and reading
 * through it would pack and publish whatever file of the build machine it points to.
 */
function refuseSymlink(path: string): void {
  if (lstatSync(path).isSymbolicLink()) throw new Error(`${path.replace(/\\/g, '/')} is a symlink: commit the file itself`);
}

/**
 * The files of one book, keyed by path inside its folder. Dotfiles and the cover stay out. Throws
 * when the folder or anything in it, dotfiles and the cover included, is a symlink.
 */
export function collectFiles(folder: string, booksDir = BOOKS_DIR): Record<string, Uint8Array> {
  const root = join(booksDir, folder);
  const out: Record<string, Uint8Array> = {};
  // Folders left out of the result (dotfolders, a folder named like the cover) are still walked for symlinks.
  const walk = (dir: string, keep: boolean) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      refuseSymlink(full);
      const rel = relative(root, full).replace(/\\/g, '/');
      const keepThis = keep && !name.startsWith('.') && rel !== COVER_FILE;
      if (statSync(full).isDirectory()) walk(full, keepThis);
      else if (keepThis) out[rel] = new Uint8Array(readFileSync(full));
    }
  };
  refuseSymlink(root);
  walk(root, true);
  return out;
}

/**
 * Take a book's own licence (LICENSE, LICENCE.md, ...) out of its files. It replaces the repository's
 * CC BY-SA 4.0, and packBook refuses it because the reader never reads it, so build.ts publishes it
 * next to the book's pages instead.
 */
export function splitLicense(files: Record<string, Uint8Array>): { packed: Record<string, Uint8Array>; license: Record<string, Uint8Array> } {
  const isLicense = ([path]: [string, Uint8Array]) => /^LICEN[CS]E[^/]*$/i.test(path);
  const entries = Object.entries(files);
  return {
    packed: Object.fromEntries(entries.filter((entry) => !isLicense(entry))),
    license: Object.fromEntries(entries.filter(isLicense)),
  };
}

const SEMVER_RE = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/;

export function isSemver(value: unknown): value is string {
  return typeof value === 'string' && SEMVER_RE.test(value);
}

/** Semver precedence: negative when a < b. A prerelease sorts before its release. */
export function compareSemver(a: string, b: string): number {
  const [, aMaj, aMin, aPat, aPre] = SEMVER_RE.exec(a)!;
  const [, bMaj, bMin, bPat, bPre] = SEMVER_RE.exec(b)!;
  const core = Number(aMaj) - Number(bMaj) || Number(aMin) - Number(bMin) || Number(aPat) - Number(bPat);
  if (core) return core;
  if (aPre === bPre) return 0;
  if (aPre === undefined) return 1;
  if (bPre === undefined) return -1;
  const aParts = aPre.split('.');
  const bParts = bPre.split('.');
  for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
    const x = aParts[i];
    const y = bParts[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    const xNum = /^\d+$/.test(x);
    const yNum = /^\d+$/.test(y);
    if (xNum && yNum) {
      if (Number(x) !== Number(y)) return Number(x) - Number(y);
    } else if (xNum !== yNum) {
      return xNum ? -1 : 1;
    } else if (x !== y) {
      return x < y ? -1 : 1;
    }
  }
  return 0;
}

/** A GitHub annotation, so the message shows on the PR diff. */
export function annotate(level: 'error' | 'warning', file: string, message: string): void {
  const text = message.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
  console.log(`::${level} file=${file}::${text}`);
}
