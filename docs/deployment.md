# Deployment

The books site at `books.politost.it` is the Cloudflare Pages project `politost-books`, connected to this repository. Pushes to `main` build with `npm run build` and publish `dist/`. GitHub Actions runs the checks on every pull request, and publishing needs no Cloudflare token in GitHub.

## Search engines

Every file on `books.politost.it` is sent with `X-Robots-Tag: noindex`. The books are indexed at `politost.it/reader`, so this host shouldn't compete with it in search results.

The build renders every chapter, the formulario, the exercises and the exams as plain HTML under `dist/pages/`. The reader's Worker puts that HTML into the page it sends for `politost.it/reader/libro/<id>/...`, so Google, Bing and AI crawlers, which don't run the reader's JavaScript, read the book at its own URL.
