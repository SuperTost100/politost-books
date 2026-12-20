import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { svgErrors } from './svg.ts';

const check = (text: string) => svgErrors(new TextEncoder().encode(text));
const svg = (body: string, attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10"${attrs}>${body}</svg>`;

test('svgErrors accepts every SVG the books ship today', () => {
  for (const book of readdirSync('books')) {
    let names: string[] = [];
    try {
      names = readdirSync(`books/${book}/assets`).filter((name) => name.endsWith('.svg'));
    } catch {
      continue;
    }
    for (const name of names) assert.deepEqual(svgErrors(readFileSync(`books/${book}/assets/${name}`)), [], `${book}/assets/${name}`);
  }
});

test('svgErrors accepts plain drawings, internal references and embedded raster images', () => {
  assert.deepEqual(check(svg('<title>t</title><defs><clipPath id="c"><rect width="5" height="5"/></clipPath></defs><g clip-path="url(#c)" style="fill: red"><path d="M0 0L1 1"/></g><use xlink:href="#c"/>')), []);
  assert.deepEqual(check(`<?xml version="1.0" encoding="UTF-8"?>\n<!-- made by hand -->\n${svg('<text x="1" y="1">a &lt; b</text>')}`), []);
  assert.deepEqual(check(svg('<image width="1" height="1" href="data:image/png;base64,iVBORw0KGgo="/>')), []);
  assert.deepEqual(check(svg('<linearGradient id="g"><stop offset="0"/></linearGradient><filter id="f"><feGaussianBlur stdDeviation="1"/></filter><rect fill="url(\'#g\')" filter="url(#f)"/>')), []);
});

const refused: Record<string, string> = {
  'an event handler on the root': svg('', ' onload="alert(document.domain)"'),
  'an event handler in upper case': svg('<rect ONCLICK="alert(1)"/>'),
  'a script element': svg('<script>alert(1)</script>'),
  'a script in the XHTML namespace': svg('<h:script xmlns:h="http://www.w3.org/1999/xhtml">alert(1)</h:script>'),
  'foreignObject with HTML': svg('<foreignObject><div xmlns="http://www.w3.org/1999/xhtml"><img src="x" onerror="alert(1)"/></div></foreignObject>'),
  'a javascript: link': svg('<a href="javascript:alert(1)"><rect width="5" height="5"/></a>'),
  'an entity-encoded javascript: href': svg('<use href="&#106;avascript:alert(1)"/>'),
  'an external use': svg('<use href="https://evil.example/x.svg#a"/>'),
  'an external xlink:href': svg('<use xlink:href="//evil.example/x.svg#a"/>'),
  'an external image': svg('<image href="https://tracker.example/pixel.png"/>'),
  'an SVG image in a data URL': svg('<image href="data:image/svg+xml;base64,PHN2Zz48L3N2Zz4="/>'),
  'a data URL outside image': svg('<use href="data:image/png;base64,iVBORw0KGgo="/>'),
  'an animation that sets href': svg('<a><animate attributeName="href" to="javascript:alert(1)"/><text>x</text></a>'),
  'a set element': svg('<set attributeName="onmouseover" to="alert(1)"/>'),
  'a DOCTYPE with entities': `<!DOCTYPE svg [<!ENTITY x "y">]>${svg('<text>&x;</text>')}`,
  'an external stylesheet instruction': `<?xml-stylesheet href="https://evil.example/x.css"?>${svg('')}`,
  'an @import in a style element': svg('<style>@import url(https://evil.example/x.css);</style>'),
  'an external url() in a style attribute': svg('<rect style="fill: url(https://tracker.example/x.svg#p)"/>'),
  'an external url() in a presentation attribute': svg('<rect fill="url(\'https://tracker.example/x.svg#p\')"/>'),
  'a root that is not svg': '<html xmlns="http://www.w3.org/1999/xhtml"><script>alert(1)</script></html>',
  'an svg root outside the SVG namespace': '<svg onload="alert(1)"></svg>',
  'malformed XML': '<svg xmlns="http://www.w3.org/2000/svg"><rect></svg>',
};

for (const [what, text] of Object.entries(refused)) {
  test(`svgErrors refuses ${what}`, () => {
    assert.notDeepEqual(check(text), []);
  });
}

test('svgErrors refuses CSS that loads through escapes or image-set()', () => {
  assert.notDeepEqual(check(svg('<style>@\\69mport "https://evil.example/x.css";</style>')), []);
  assert.notDeepEqual(check(svg('<rect style="fill: u\\72l(https://evil.example/p)"/>')), []);
  assert.notDeepEqual(check(svg('<style>svg { background: image-set("https://tracker.example/p.png" 1x) }</style>')), []);
  assert.notDeepEqual(check(svg('<g><?xml-stylesheet href="https://evil.example/x.css"?></g>')), []);
});

test('svgErrors refuses a CSS escape in a presentation attribute, which CSS parses', () => {
  assert.notDeepEqual(check(svg('<rect fill="\\75 rl(https://tracker.example/x.svg#p)"/>')), []);
});

test('svgErrors keeps a backslash in text, where it loads nothing', () => {
  assert.deepEqual(check(svg('<text>\\alpha</text>')), []);
});

test('svgErrors refuses url() split by a newline or a comment', () => {
  assert.notDeepEqual(check(svg('<style>rect { fill: url("https://tracker.example/p.svg#p"\n/**/); }</style>')), []);
  assert.notDeepEqual(check(svg('<rect fill="url(&#10;https://tracker.example/p.svg#p)"/>')), []);
  assert.notDeepEqual(check(svg('<rect fill="url(/**/\'https://tracker.example/p.svg#p\')"/>')), []);
  assert.notDeepEqual(check(svg('<rect fill="src(\'https://tracker.example/p.png\')"/>')), []);
  assert.deepEqual(check(svg('<rect fill="url(\n  \'#g\'\n)"/>')), []);
});

test('svgErrors stays fast on a long run of url( openings', () => {
  const start = performance.now();
  check(svg(`<rect fill="${'url('.repeat(16000)}"/>`));
  assert.ok(performance.now() - start < 300, `took ${Math.round(performance.now() - start)} ms`);
});

test('svgErrors refuses xml:base, which could move a #reference outside the file', () => {
  assert.notDeepEqual(check(svg('<image href="#x"/>', ' xml:base="https://tracker.example/pixel.svg"')), []);
});
