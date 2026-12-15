// Checks the built site (dist/) after `npm run build`. Run it with `npm run check`.
// It looks at every page in the sitemap, the 404 page and the old /web-apps and /saas addresses, and fails if:
// - a page doesn't have exactly one <h1>, <main> and <title>
// - an id is used twice on a page, or a button points (aria-controls) at an id that doesn't exist
// - a link, picture or file on this site is missing, or a #part of a link doesn't exist on its page
// It never contacts other websites.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const base = 'https://skauden.com';
const read = (path) => readFileSync(path, 'utf8');
const fileFor = (path) => join('dist', decodeURIComponent(path), /\.\w+$/.test(path) ? '' : 'index.html');

const paths = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
assert.ok(paths.length > 0, 'the sitemap lists no pages');

const links = new Set();
const forwards = ['/web-apps/', '/saas/'];
for (const path of [...paths, '/404.html', ...forwards]) {
  const html = read(fileFor(path));
  if (!forwards.includes(path)) {
    for (const tag of ['h1', 'main', 'title']) {
      assert.equal(html.match(new RegExp(`<${tag}(?: |>)`, 'g'))?.length, 1, `${path}: needs exactly one <${tag}>`);
    }
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, new Set(ids).size, `${path}: the same id is used twice`);
    for (const [, id] of html.matchAll(/\saria-(?:controls|labelledby)="([^"]+)"/g)) {
      for (const target of id.split(' ')) assert.ok(ids.includes(target), `${path}: nothing has id "${target}"`);
    }
  }
  for (const [, href] of html.matchAll(/\s(?:href|src|data-full)="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), base + path);
    if (url.origin !== base) continue;
    links.add(url.href);
    const file = fileFor(url.pathname);
    assert.ok(existsSync(file), `${path}: links to ${url.pathname}, which doesn't exist`);
    if (url.hash) assert.ok(read(file).includes(`id="${url.hash.slice(1)}"`), `${path}: ${url.pathname}${url.hash} doesn't exist`);
  }
}
console.log(`OK: checked ${paths.length} pages, the 404 page, /web-apps, /saas and ${links.size} links on this site.`);
