<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/ptsb-lockup-dark.svg">
    <img alt="PoliTost Smartbook" src="docs/assets/ptsb-lockup-light.svg" height="56">
  </picture>
</p>

<p align="center">
  The free PoliTost smartbooks, one folder of Markdown chapters per book.<br>
  Read them in the browser with no account, or fix and add books with a pull request.
</p>

<p align="center">
  <a href="https://github.com/SuperTost100/politost-books/actions/workflows/check.yml"><img alt="Checks" src="https://img.shields.io/github/actions/workflow/status/SuperTost100/politost-books/check.yml?branch=main&label=checks"></a>
  <a href="LICENSE-CONTENT"><img alt="Content: CC BY-SA 4.0" src="https://img.shields.io/badge/content-CC%20BY--SA%204.0-0f6e66"></a>
  <a href="LICENSE"><img alt="Code: MIT" src="https://img.shields.io/badge/code-MIT-0f6e66"></a>
</p>

<p align="center">
  <a href="#use-it">Use it</a> ·
  <a href="https://politost.it/reader">Open the reader</a> ·
  <a href="#documentation">Documentation</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/reader-library-dark.png">
  <img alt="The PoliTost reader library with five books, each shown with its cover, author and version: Guida di esempio, Analisi Matematica 1, Analisi Matematica 2, Chimica di base and Fisica 1." src="docs/screenshots/reader-library-light.png">
</picture>

## Use it

**Read online.** Open [politost.it/reader](https://politost.it/reader) and pick a book. The reader needs no account. It downloads the book when you open it and keeps a copy in your browser.

**Download a book.** Every book is a `.ptsb` file at `https://books.politost.it/books/<id>@<version>.ptsb`, for example [`fisica-1@1.3.0.ptsb`](https://books.politost.it/books/fisica-1@1.3.0.ptsb). The [index page](https://books.politost.it) lists them. You can import one into the reader, or into [Pyxis](https://github.com/SuperTost100/politost-pyxis), which keeps its chapters and exercises.

**Read the Markdown.** Each chapter in `books/<id>/chapters/` is a plain Markdown file that renders on GitHub.

**Fix or add a book.** [CONTRIBUTING.md](CONTRIBUTING.md) covers the folder layout, the checks and how to preview a book in the reader before you open the pull request. Four of the books come from the [PoliTost Smart Builder](https://github.com/SuperTost100/politost-smartbook-builder): you fix them with a pull request like any other, and a maintainer carries the fix back into the builder.

## What's in it

Every book is a set of chapters. Most add exercises, past-exam practice and interactive graphs, which the reader shows as tabs. The books are in Italian.

| Book                                               | Chapters | Also has                     |
| -------------------------------------------------- | -------- | ---------------------------- |
| [Analisi Matematica 1](books/analisi-1)            | 11       | Exercises, exams, graphs     |
| [Analisi Matematica 2](books/analisi-matematica-2) | 9        | Exercises, exams, graphs     |
| [Chimica di base](books/chimica-di-base)           | 17       | Exercises, exams, graphs     |
| [Fisica 1](books/fisica-1)                         | 14       | Exercises, exams, graphs     |
| [Guida di esempio](books/esempio)                  | 3        | Every file type, incl. a lab |

`books/esempio` uses every file the format allows. It is the quickest way to see the syntax before you write your own.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/reader-chapter-dark.png">
  <img alt="Chapter 3 of Fisica 1, Dinamica del punto, in the reader: the chapter index on the left, section 3.1 Introduzione in the middle, and tabs for Capitoli, Formulario, Esercizi, Prove d'esame and Grafici &amp; Calcoli at the top." src="docs/screenshots/reader-chapter-light.png">
</picture>

A chapter of Fisica 1 in the reader. The tabs at the top open the book's formulario, exercises, past exams and graphs.

## How a book gets published

Anyone with a GitHub account can add a book or fix one. Readers need no account.

1. **You write.** A book lives in `books/<id>/`: `smartbook.json`, one Markdown file per chapter, and optional exercises, exams, lab snippets, graphs and images. The format is in the [content spec](https://github.com/SuperTost100/politost-content/blob/main/spec/content-format.md).
2. **CI checks.** `npm run check` runs the same validation the reader runs on import, so a book that passes here opens there. A pull request that changes a book must also raise its `version`.
3. **CI packs a preview.** Each pull request uploads the packed `.ptsb` of the books it changes as a workflow artifact. Reviewers import it into the reader with the upload button.
4. **Merge publishes.** Cloudflare Pages builds `main` and serves the catalog, the packages and an HTML copy of every book at `books.politost.it`. The reader lists the new version, and search engines read each chapter at its own `politost.it/reader/libro/<id>/...` URL.

There is no server and no database. The books site is static files, and the reader runs in the browser. [docs/deployment.md](docs/deployment.md) has the details.

## Development

You need Node.js 22.22.2 or a later 22 release, 24.15.0 or a later 24 release, or Node.js 26 and newer. CI runs Node.js 24.

```bash
git clone https://github.com/SuperTost100/politost-books.git
cd politost-books
npm ci
npm test         # tests for the scripts
npm run check    # validate every book
npm run build    # pack every book into dist/
```

`npm run check` prints `ok  <id>@<version>` for each valid book. What `npm run build` writes, and the `--base` and `--only-changed` flags CI uses on pull requests, are in [docs/development.md](docs/development.md).

## Documentation

| Read this                                                                                         | To learn                                                             |
| ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [CONTRIBUTING.md](CONTRIBUTING.md)                                                                | How to write, check and preview a book, and how builder books work   |
| [Content spec](https://github.com/SuperTost100/politost-content/blob/main/spec/content-format.md) | Every file a book folder can hold                                    |
| [docs/development.md](docs/development.md)                                                        | What the build writes, the script flags and how packages are cached  |
| [docs/deployment.md](docs/deployment.md)                                                          | How `main` reaches `books.politost.it` and the reader's search pages |

## License

This repository has two licenses.

| What                  | License                                                                    |
| --------------------- | -------------------------------------------------------------------------- |
| The books in `books/` | [CC BY-SA 4.0](LICENSE-CONTENT), unless a book's own folder says otherwise |
| The scripts           | [MIT](LICENSE)                                                             |

You can share and adapt the books with credit, under the same license. Don't add textbook pages, lecture slides or exam texts you don't own.
