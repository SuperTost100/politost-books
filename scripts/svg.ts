/**
 * Refuse SVG files that could run script or load anything from outside the file. A book's SVG
 * images and its cover are published on books.politost.it, and a browser that opens one directly
 * runs any script inside it with that origin.
 *
 * The check parses the file as XML, the way a browser does when it opens an SVG, and accepts only
 * drawing elements of the SVG namespace, references inside the file (`#id`, `url(#id)`) and
 * raster images embedded as data URLs. Drawings from the Smart Builder, matplotlib or a "plain
 * SVG" export pass. Editor metadata (Inkscape, Illustrator) is refused with the rest, so the
 * message asks for a plain SVG export.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';
import { BOOKS_DIR, COVER_FILE } from './books.ts';

const SVG_NS = 'http://www.w3.org/2000/svg';
const XML_NS = 'http://www.w3.org/XML/1998/namespace';

/** SVG elements that only draw. Scripts, links, foreignObject and animations are not on it. */
const ALLOWED_ELEMENTS = new Set([
  'svg', 'g', 'defs', 'symbol', 'use', 'title', 'desc', 'metadata', 'style',
  'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon',
  'text', 'tspan', 'textPath',
  'clipPath', 'mask', 'pattern', 'marker', 'linearGradient', 'radialGradient', 'stop', 'image', 'filter',
]);
const FILTER_PRIMITIVE = /^fe[A-Z][A-Za-z]*$/;
const RASTER_DATA_URL = /^data:image\/(png|jpeg|webp|gif)[;,]/i;

let parser: DOMParser | undefined;

/** What makes an SVG file unsafe to publish, one message each. Empty when it is safe. */
export function svgErrors(bytes: Uint8Array): string[] {
  const text = new TextDecoder().decode(bytes);
  // A DOCTYPE can declare entities, which hide text from the checks below.
  if (/<!DOCTYPE/i.test(text)) return ['has a DOCTYPE: export it as a plain SVG without one'];
  // An <?xml-stylesheet?> loads CSS from anywhere. Only the <?xml ...?> declaration is allowed.
  if (/<\?(?!xml\s)/.test(text)) return ['has a <?...?> instruction other than the XML declaration'];

  parser ??= new new JSDOM('').window.DOMParser();
  const doc = parser.parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement;
  if (root.localName === 'parsererror') return ['is not well-formed XML'];
  if (root.localName !== 'svg' || root.namespaceURI !== SVG_NS) return [`must start with <svg xmlns="${SVG_NS}">`];

  const errors = new Set<string>();
  for (const el of [root, ...Array.from(root.querySelectorAll('*'))]) {
    const name = el.localName;
    if (el.namespaceURI !== SVG_NS || !(ALLOWED_ELEMENTS.has(name) || FILTER_PRIMITIVE.test(name))) {
      errors.add(`has a <${el.tagName}> element, which a book image can't contain: export it as a plain SVG`);
      continue;
    }
    if (name === 'style') checkCss(el.textContent ?? '', '<style>', errors);
    for (const attr of Array.from(el.attributes)) {
      const attrName = attr.localName.toLowerCase();
      const value = attr.value.trim();
      if (attrName.startsWith('on')) errors.add(`has an event handler (${attr.name})`);
      else if (attrName === 'base' && attr.namespaceURI === XML_NS) errors.add('has xml:base, which can point #references outside the file');
      else if (attrName === 'href') {
        const raster = (name === 'image' || name === 'feImage') && RASTER_DATA_URL.test(value);
        if (!value.startsWith('#') && !raster) errors.add(`links outside the file (${attr.name}="${value.slice(0, 60)}")`);
      } else checkCss(value, `${attr.name}=`, errors);
    }
  }
  return [...errors];
}

/**
 * Refuse CSS that loads anything: an @import, an image-set(), or a url() or src() that doesn't
 * point at a #reference inside the file. A backslash and a comment are refused too, because CSS
 * escapes can spell any of these without the letters looked for, and a comment can sit between
 * the parts of a url(). Presentation attributes such as fill are parsed as CSS as well.
 * The scan is linear, so a long run of "url(" costs no more than its length.
 */
function checkCss(css: string, where: string, errors: Set<string>): void {
  if (css.includes('\\')) errors.add(`has a CSS escape (\\) in ${where}`);
  if (css.includes('/*')) errors.add(`has a CSS comment in ${where}`);
  if (/@import|image-set\(/i.test(css)) errors.add(`loads a stylesheet or image in ${where}`);
  const lower = css.toLowerCase();
  for (const fn of ['url(', 'src(']) {
    for (let at = lower.indexOf(fn); at !== -1; at = lower.indexOf(fn, at + fn.length)) {
      let i = at + fn.length;
      while (i < css.length && /\s/.test(css[i])) i++;
      if (css[i] === '"' || css[i] === "'") i++;
      if (css[i] !== '#') {
        errors.add(`loads ${css.slice(at, at + 60).replace(/\s+/g, ' ')} in ${where}`);
        break;
      }
    }
  }
}

/** The unsafe SVGs of one book, each as "<path> <reason>": its files from collectFiles, and its cover. */
export function bookSvgErrors(folder: string, files: Record<string, Uint8Array>): string[] {
  const svgs = Object.entries(files).filter(([path]) => /\.svg$/i.test(path));
  const cover = join(BOOKS_DIR, folder, COVER_FILE);
  if (existsSync(cover)) svgs.push([COVER_FILE, new Uint8Array(readFileSync(cover))]);
  return svgs.flatMap(([path, bytes]) => svgErrors(bytes).map((reason) => `${path} ${reason}`));
}
