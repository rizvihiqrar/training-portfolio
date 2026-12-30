import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { findProblems, guideProblems, parseCard, sections, guideFiles, REQUIRED_SECTIONS } from './check-lab-guides.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const template = fs.readFileSync(path.join(root, 'docs/templates/lab-guide-template.md'), 'utf8');
const good = template.replace('lab-short-name', 'lab-x');

test('the real repository passes, with at least three guides and the template', () => {
  assert.deepEqual(findProblems(root), []);
  assert.ok(guideFiles(root).length >= 3);
});

test('a good guide has no problems and its card parses', () => {
  assert.deepEqual(guideProblems(good, 'g'), []);
  assert.equal(parseCard(good).Id, 'lab-x');
});

test('break: no card after the title is caught', () => {
  const bad = good.replace(/\| Lab Card[\s\S]*?\n\n/, '');
  assert.match(guideProblems(bad, 'g')[0], /Lab Card table must come right after the title/);
});

for (const row of ['Id', 'Level', 'Hours', 'Summary', 'Resume Line']) {
  test(`break: an empty ${row} row is caught`, () => {
    const bad = good.replace(new RegExp(`^\\| ${row} \\|.*$`, 'm'), `| ${row} | |`);
    assert.ok(guideProblems(bad, 'g').some((p) => p.includes(row)));
  });
}

test('break: a bad level, bad hours and a two-sentence summary are caught', () => {
  assert.ok(guideProblems(good.replace('| Level | Beginner', '| Level | Expert'), 'g').some((p) => /Level must/.test(p)));
  assert.ok(guideProblems(good.replace('| Hours | 3', '| Hours | lots'), 'g').some((p) => /Hours must/.test(p)));
  assert.ok(guideProblems(good.replace('saying what you build or fix in this lab.', 'saying this. And that.'), 'g').some((p) => /one sentence/.test(p)));
});

for (const section of REQUIRED_SECTIONS) {
  test(`break: a missing "${section}" section is caught, and put back it passes`, () => {
    const bad = good.replace(new RegExp(`^## ${section}\\n[\\s\\S]*?(?=^## |$(?![\\s\\S]))`, 'm'), '');
    assert.ok(guideProblems(bad, 'g').some((p) => p.includes(`"${section}" is missing`)));
    assert.deepEqual(guideProblems(good, 'g'), []);
  });
}

test('break: an empty section and a banned phrase are caught', () => {
  assert.ok(guideProblems(good.replace(/## Check List\n\n[^\n]*\n/, '## Check List\n\nShort.\n'), 'g').some((p) => /is empty/.test(p)));
  assert.ok(guideProblems(good + '\nAll names are made up.\n', 'g').some((p) => /banned phrase/.test(p)));
});

test('break: two guides with the same Id are caught', () => {
  const tmp = fs.mkdtempSync(path.join(process.env.TEMP ?? '/tmp', 'labs-'));
  fs.mkdirSync(path.join(tmp, 'docs/templates'), { recursive: true });
  fs.writeFileSync(path.join(tmp, 'docs/templates/lab-guide-template.md'), template);
  for (const n of ['a', 'b']) {
    fs.mkdirSync(path.join(tmp, '05-help-desk-labs', n), { recursive: true });
    fs.writeFileSync(path.join(tmp, '05-help-desk-labs', n, 'README.md'), good);
  }
  assert.ok(findProblems(tmp).some((p) => /Id "lab-x" is used by/.test(p)));
  fs.writeFileSync(path.join(tmp, '05-help-desk-labs/b/README.md'), good.replace('lab-x', 'lab-y'));
  assert.deepEqual(findProblems(tmp), []);
});

test('sections reads text under each H2', () => {
  assert.ok(sections(good).Overview.length > 20);
});
