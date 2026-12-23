# Development

This page covers what the scripts in `scripts/` produce and the flags CI passes to them. Setup and the basic commands are in the [README](../README.md#development).

## What the build writes

`npm run build` writes:

```text
dist/
├── catalog.json                  # what the reader fetches
├── books/esempio@1.0.2.ptsb      # one package per book, named id@version
├── covers/                       # only for books with a cover.svg
├── library.json                  # every book and page, with titles and descriptions, for the reader's Worker
├── pages/esempio@1.0.2/          # the book as HTML for the reader's Worker
│   ├── capitolo/<chapter>.html   # plus <chapter>.md for agents that ask for Markdown
│   ├── formulario.html, esercizi.html, esami.html
│   ├── assets/                   # the book's images
│   └── LICENSE                   # only for books with their own licence
├── index.html                    # the list at books.politost.it
└── _headers                      # CORS and caching for Cloudflare Pages
```

## Comparing against a branch

Both scripts take `--base <ref>`. `check` then also enforces the version bump against that ref, and `--only-changed` limits either script to books changed since it. CI runs them this way on every pull request:

```bash
npm run check -- --base origin/main
npm run build -- --only-changed --base origin/main
```

CI also runs `npm run builder-sync`, which fails a pull request that edits a book published by the Smart Builder so that it no longer matches its `.builder.json`. [CONTRIBUTING.md](../CONTRIBUTING.md#books-from-the-builder) explains what happens next.

## Caching and reproducible builds

Packages and pages are cached for a year under their `id@version` name, and `catalog.json` pins the sha256 of each package. `build` sets the package timestamp to the last commit that changed a packed file of the book (the cover and dotfiles don't count), so building the same commit twice gives identical files except for the `generatedAt` time in `catalog.json`.
