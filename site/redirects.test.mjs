import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAP, NEW, page } from './redirects.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function oldPages(dir = '') {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => {
    if (['.git', '.github', 'node_modules', 'site', '_site'].includes(e.name)) return [];
    const rel = dir ? `${dir}/${e.name}` : e.name;
    if (e.isDirectory()) return oldPages(rel);
    return e.name.endsWith('.md') ? [rel.replace(/(^|\/)README\.md$/i, '$1index.html').replace(/\.md$/, '.html')] : [];
  });
}

test('every page the old site published has a redirect', () => {
  assert.deepEqual(oldPages().filter((p) => !(p in MAP)), []);
  assert.ok('404.html' in MAP);
});

test('every redirect points at the new site, in the tag and in a link', () => {
  for (const to of Object.values(MAP)) {
    assert.match(to, /^\//);
    const html = page(NEW + to);
    assert.ok(html.includes(`content="0; url=${NEW + to}"`));
    assert.ok(html.includes(`<a href="${NEW + to}">`));
  }
});

test('every new-site link in the README is a redirect target', () => {
  const known = new Set(Object.values(MAP).map((to) => NEW + to));
  known.add(NEW + '/');
  const used = fs.readFileSync(path.join(root, 'README.md'), 'utf8').match(/https:..iqrar-rizvi.github.io[^) ]*/g);
  assert.ok(used.length > 1);
  assert.deepEqual(used.filter((u) => !known.has(u)), []);
});
