import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parsePtsbEntries } from '@politost/content-core';
import { collectFiles } from './books.ts';
import { describe, mathmlOnly, plainText, writePages } from './pages.ts';

async function renderEsempio() {
  const dist = mkdtempSync(join(tmpdir(), 'pages-'));
  const book = await writePages(dist, parsePtsbEntries(collectFiles('esempio')), '2026-10-13T00:00:00.000Z', false);
  const read = (path: string) => readFileSync(join(dist, `pages/esempio@${book.version}`, path), 'utf-8');
  return { book, read, done: () => rmSync(dist, { recursive: true, force: true }) };
}

test('writePages lists every chapter and section with a title and a description', async () => {
  const { book, done } = await renderEsempio();
  try {
    assert.deepEqual(Object.keys(book.pages), ['capitolo/benvenuto', 'capitolo/nel-libro', 'capitolo/prova-tu', 'formulario', 'esercizi', 'esami']);
    for (const page of Object.values(book.pages)) {
      assert.ok(page.title);
      assert.ok(page.description.length > 40 && page.description.length <= 155, page.description);
    }
    assert.equal(book.license, 'https://creativecommons.org/licenses/by-sa/4.0/');
  } finally {
    done();
  }
});

test('a chapter page holds its text, numbered formulas and links that work without JavaScript', async () => {
  const { read, done } = await renderEsempio();
  try {
    const html = read('capitolo/nel-libro.html');
    assert.match(html, /<h1>2\. Cosa trovi nel libro<\/h1>/);
    assert.match(html, /<section class="paragraph-section" id="p1"><h2>2\.1 Testo e formule<\/h2>/);
    assert.match(html, /<div class="numbered-formula" id="formula-2\.1">/);
    assert.match(html, /href="\/reader\/libro\/esempio\/capitolo\/benvenuto#p2"/);
    assert.match(html, /href="\/reader\/libro\/esempio\/formulario#formula-2\.1">\(2\.1\)<\/a>/);
    assert.match(html, /<img src="https:\/\/books\.politost\.it\/pages\/esempio@[^/]+\/assets\/cosa-trovi\.svg" alt="Schema delle sezioni di uno smartbook"/);
    assert.doesNotMatch(html, /\{\{formula|\[\[hover|ref:chapter|<!--/);

    const md = read('capitolo/nel-libro.md');
    assert.match(md, /^## 2\.1 Testo e formule$/m);
    assert.match(md, /\[paragrafo sulle sezioni\]\(https:\/\/politost\.it\/reader\/libro\/esempio\/capitolo\/benvenuto#p2\)/);
    assert.match(md, /!\[Schema delle sezioni di uno smartbook\]\(https:\/\/books\.politost\.it\//);
  } finally {
    done();
  }
});

test('without a formulario, formula links go to the formula in its chapter', async () => {
  const dist = mkdtempSync(join(tmpdir(), 'pages-'));
  try {
    const bundle = parsePtsbEntries(collectFiles('esempio'));
    bundle.config.sections.formulario.enabled = false;
    const book = await writePages(dist, bundle, '2026-10-13T00:00:00.000Z', false);
    assert.ok(!('formulario' in book.pages));
    const html = readFileSync(join(dist, book.folder, 'capitolo/nel-libro.html'), 'utf-8');
    assert.match(html, /href="\/reader\/libro\/esempio\/capitolo\/nel-libro#formula-2\.1">\(2\.1\)<\/a>/);
    assert.doesNotMatch(html, /formulario#/);
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test('exercise pages keep hints and solutions in collapsed blocks', async () => {
  const { read, done } = await renderEsempio();
  try {
    const html = read('esercizi.html');
    assert.match(html, /<article class="ssr-exercise" id="E1\.1">/);
    assert.match(html, /<details><summary>Suggerimento<\/summary>/);
    assert.match(html, /<details><summary>Soluzione<\/summary>/);
  } finally {
    done();
  }
});

const BOXES = `Testo prima.

:::definition{id="2.7" title="Limite di $f$"}
Corpo della definizione.
:::

:::theorem{kind="lemma" id="2.8" title="di Prova"}
Enunciato del lemma.

$$x^2$$
:::

:::proof
Passi della dimostrazione.
:::

:::example{id="2.9"}
Risolvi $2x = 6$.

:::solution
Si divide per 2.
:::
:::

\`\`\`
:::definition
\`\`\`

Testo dopo.

:::remark{data-id="9" id="2.10"}
Corpo.
:::
Attaccato alla scatola.

:::example{id="2.11"}
Enunciato.
:::solution
Passi.
:::
:::

\`\`\`\`
\`\`\`
:::proof
\`\`\`\``;

/** The esempio book with its second chapter's first paragraph replaced by `content`. */
async function renderParagraph(content: string) {
  const dist = mkdtempSync(join(tmpdir(), 'pages-'));
  try {
    const bundle = parsePtsbEntries(collectFiles('esempio'));
    bundle.chapterFiles['02-nel-libro.md'] = `---\nchapter: 2\ntitle: Cosa trovi nel libro\n---\n\n## p1 | Prova\n\n${content}\n`;
    const book = await writePages(dist, bundle, '2026-10-13T00:00:00.000Z', false);
    const read = (ext: string) => readFileSync(join(dist, book.folder, `capitolo/nel-libro.${ext}`), 'utf-8');
    return { html: read('html'), md: read('md') };
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
}

test('a chapter page holds its boxes, with proofs and solutions in collapsed blocks', async () => {
  const { html } = await renderParagraph(BOXES);
  assert.match(html, /<div class="sb-box sb-box--tinted" data-box="definition" data-tone="definition" id="definizione-2\.7">/);
  assert.match(html, /Definizione <span class="sb-box-num">2\.7<\/span>/);
  assert.match(html, /<span class="sb-box-name">Limite di <span class="katex">/);
  assert.match(html, /id="teorema-2\.8"[\s\S]*Lemma <span class="sb-box-num">2\.8<\/span>[\s\S]*Enunciato del lemma\.[\s\S]*<details class="sb-box-fold" data-fold="proof"><summary[^>]*><span class="sb-box-word">Dimostrazione<\/span>[\s\S]*Passi della dimostrazione\.[\s\S]*<\/details>/);
  assert.match(html, /id="esempio-2\.9"[\s\S]*Risolvi[\s\S]*<details class="sb-box-fold" data-fold="solution"><summary[^>]*><span class="sb-box-word">Svolgimento<\/span>[\s\S]*Si divide per 2\.[\s\S]*<\/details>/);
  assert.ok(html.indexOf('Testo prima.') < html.indexOf('Corpo della definizione.') && html.indexOf('Si divide per 2.') < html.indexOf('Testo dopo.'));
  assert.equal(html.match(/:::/g)?.length, 2, 'only those inside the code blocks');
});

test('the Markdown copy turns boxes into quotes that start with their label', async () => {
  const { md } = await renderParagraph(BOXES);
  assert.match(md, /^> \*\*Definizione 2\.7\*\* · Limite di \$f\$\n>\n> Corpo della definizione\.\n\n/m);
  assert.match(md, /^> \*\*Lemma 2\.8\*\* · di Prova\n>\n> Enunciato del lemma\.\n>\n> \$\$x\^2\$\$\n\n> \*\*Dimostrazione\*\*\n>\n> Passi della dimostrazione\.\n\n/m);
  assert.match(md, /^> \*\*Esempio 2\.9\*\*\n>\n> Risolvi \$2x = 6\$\.\n>\n> \*\*Svolgimento\*\*\n>\n> Si divide per 2\.\n\n```\n:::definition\n```\n\nTesto dopo\.$/m);
  assert.match(md, /^> \*\*Osservazione 2\.10\*\*\n>\n> Corpo\.\n\nAttaccato alla scatola\.$/m);
  assert.match(md, /^> Enunciato\.\n>\n> \*\*Svolgimento\*\*\n>\n> Passi\.$/m);
  assert.match(md, /^````\n```\n:::proof\n````$/m);
});

test('a caption with an open interval keeps its text and does not swallow the next link', async () => {
  const { html, md } = await renderParagraph(':::image{src="assets/cosa-trovi.svg" alt="Schema" caption="Fig. 2.1 — f su ]0,1[ senza massimo"}\n:::\n\nVedi il [primo capitolo](ref:chapter/1#p2).');
  assert.match(html, /<figcaption>Fig\. 2\.1 — f su \]0,1\[ senza massimo<\/figcaption>/);
  assert.match(html, /Vedi il <a href="\/reader\/libro\/esempio\/capitolo\/benvenuto#p2">primo capitolo<\/a>\./);
  assert.match(md, /\*Fig\. 2\.1 — f su \]0,1\[ senza massimo\*\n\nVedi il \[primo capitolo\]\(https:\/\/politost\.it\/reader\/libro\/esempio\/capitolo\/benvenuto#p2\)\./);
});

test('formulas in a caption and in the name of a formula are drawn, in the chapter and in the formula sheet', async () => {
  const { html } = await renderParagraph(':::image{src="assets/cosa-trovi.svg" alt="Schema" caption="Fig. 2.1 — Al tendere di $\\bar{x}$ a $x_0$"}\n:::');
  const caption = /<figcaption>([\s\S]*?)<\/figcaption>/.exec(html)![1];
  assert.equal(caption.match(/<math/g)?.length, 2);

  const dist = mkdtempSync(join(tmpdir(), 'pages-'));
  try {
    const bundle = parsePtsbEntries(collectFiles('esempio'));
    const file = Object.keys(bundle.chapterFiles).find((name) => bundle.chapterFiles[name].includes(':::formula{'))!;
    bundle.chapterFiles[file] = bundle.chapterFiles[file].replace(/label="[^"]*"/, () => 'label="Rotore in $\\mathbb R^3$"');
    const book = await writePages(dist, bundle, '2026-12-24T00:00:00.000Z', false);
    const sheet = readFileSync(join(dist, book.folder, 'formulario.html'), 'utf-8');
    assert.match(sheet, /Rotore in <[^\n]*<math/);
    assert.ok(!sheet.includes('$'));
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
});

test('plainText drops markup and reads inline TeX as words', () => {
  assert.equal(plainText('Marco fa $120\\,\\text{km}$ in **due** ore, vedi {{formula:2.1}}.'), 'Marco fa 120 km in due ore, vedi (2.1).');
  assert.equal(plainText(':::definition{id="1.1"}\nUn corpo.\n:::'), 'Un corpo.');
  assert.equal(plainText('Il [capitolo 3](ref:chapter/3#p1) e $$x^2$$ basta.'), 'Il capitolo 3 e basta.');
});

test('describe cuts at a word and stays within the limit', () => {
  const text = 'parola '.repeat(40).trim();
  const out = describe(text);
  assert.ok(out.length <= 155);
  assert.ok(out.endsWith('parola…'));
  assert.equal(describe('breve'), 'breve');
});

test('mathmlOnly keeps the MathML of a formula and drops the spans that draw it', () => {
  const katex = '<span class="katex"><span class="katex-mathml"><math><mi>x</mi></math></span><span class="katex-html" aria-hidden="true"><span class="base"><span class="mord">x</span></span></span></span>';
  assert.equal(mathmlOnly(`a ${katex} b`), 'a <span class="katex"><span class="ssr-math"><math><mi>x</mi></math></span></span> b');
  assert.equal(mathmlOnly('no math'), 'no math');
});
