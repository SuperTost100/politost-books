# Deployment

The books site at `books.politost.it` is the Cloudflare Pages project `politost-books`, connected to this repository. Pushes to `main` build with `npm run build` and publish `dist/`. GitHub Actions runs the checks on every pull request, and publishing needs no Cloudflare token in GitHub.

## Search engines

Every file on `books.politost.it` is sent with `X-Robots-Tag: noindex`. The books are indexed at `politost.it/reader`, so this host shouldn't compete with it in search results.

The build renders every chapter, the formulario, the exercises and the exams as plain HTML under `dist/pages/`. The reader's Worker puts that HTML into the page it sends for `politost.it/reader/libro/<id>/...`, so every chapter is plain HTML at its own URL. Crawlers that don't run JavaScript, such as many AI crawlers, can read the book there, and search engines don't have to render the reader to index it.
