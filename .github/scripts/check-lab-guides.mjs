// Keeps the help desk lab guides in one shape.
//   node .github/scripts/check-lab-guides.mjs
// Every guide in 05-help-desk-labs/<guide>/README.md (and the template in docs/templates) must:
//   - open with a Lab Card table right after the title, with the rows Id, Level, Hours, Summary and Resume Line, all filled in;
//   - have a unique Id, a Level of Beginner, Intermediate or Advanced, Hours as a number from 1 to 40,
//     a Summary that is one sentence of 30 words or fewer, and a Resume Line that is not a placeholder;
//   - have every required section (headings below), in any order, each with some text under it;
//   - avoid the banned phrases for visible text.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export const CARD_ROWS = ['Id', 'Level', 'Hours', 'Summary', 'Resume Line'];
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export const REQUIRED_SECTIONS = ['Overview', 'What You Need', 'Lab Steps', 'Check List', 'Resume Line', 'About This Guide'];
export const BANNED = [/made[- ]up/i, /invented/i, /seeded/i, /planted/i];

const strip = (s) => s.replace(/\r\n/g, '\n');

/** The card rows as { name: value }, or null when the Lab Card table does not follow the title. */
export function parseCard(markdown) {
  const text = strip(markdown);
  const m = text.match(/^# .+\n+\| Lab Card \| \|\n\|[-| ]+\|\n((?:\|.*\|\n?)+)/);
  if (!m) return null;
  const rows = {};
  for (const line of m[1].trim().split('\n')) {
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length >= 2) rows[cells[0]] = cells.slice(1).join('|').trim();
  }
  return rows;
}

/** Text under each H2 heading, by heading. */
export function sections(markdown) {
  const out = {};
  const parts = strip(markdown).replace(/^(```|~~~)[\s\S]*?^\1/gm, (b) => b.replace(/^## /gm, '#  ')).split(/^## /m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    out[part.slice(0, nl).trim()] = part.slice(nl + 1).trim();
  }
  return out;
}

/** Problems in one guide, as lines of text. */
export function guideProblems(markdown, name) {
  const problems = [];
  const card = parseCard(markdown);
  if (!card) return [`${name}: the Lab Card table must come right after the title`];
  for (const row of CARD_ROWS) if (!card[row]) problems.push(`${name}: the card has no ${row} row, or it is empty`);
  if (card.Level && !LEVELS.includes(card.Level)) problems.push(`${name}: Level must be one of ${LEVELS.join(', ')}`);
  if (card.Hours && !(/^\d+$/.test(card.Hours) && +card.Hours >= 1 && +card.Hours <= 40)) problems.push(`${name}: Hours must be a whole number from 1 to 40`);
  if (card.Summary) {
    const sentences = card.Summary.split(/[.!?](?:\s|$)/).filter(Boolean).length;
    if (sentences !== 1 || card.Summary.split(/\s+/).length > 30) problems.push(`${name}: the Summary must be one sentence of 30 words or fewer`);
  }
  if (card['Resume Line'] && /\[.*\]|TODO|\.\.\./.test(card['Resume Line'])) problems.push(`${name}: the Resume Line on the card is still a placeholder`);
  const found = sections(markdown);
  for (const s of REQUIRED_SECTIONS) {
    if (!(s in found)) problems.push(`${name}: the section "${s}" is missing`);
    else if (found[s].length < 20) problems.push(`${name}: the section "${s}" is empty`);
  }
  for (const re of BANNED) if (re.test(markdown.replace(/^(```|~~~)[\s\S]*?^\1/gm, ''))) problems.push(`${name}: uses a banned phrase (${re.source}); say mock, illustrative or built-in`);
  return problems;
}

/** All lab guides under root, as relative paths. */
export function guideFiles(root) {
  const base = path.join(root, '05-help-desk-labs');
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(base, e.name, 'README.md')))
    .map((e) => `05-help-desk-labs/${e.name}/README.md`);
}

/** Problems across the template and every guide, including ids that repeat. */
export function findProblems(root) {
  const problems = [];
  const files = ['docs/templates/lab-guide-template.md', ...guideFiles(root)];
  const ids = new Map();
  for (const f of files) {
    const text = fs.readFileSync(path.join(root, f), 'utf8');
    problems.push(...guideProblems(text, f));
    const id = parseCard(text)?.Id;
    if (id && f !== files[0]) ids.set(id, [...(ids.get(id) ?? []), f]);
  }
  for (const [id, list] of ids) if (list.length > 1) problems.push(`the Id "${id}" is used by ${list.join(' and ')}; each guide needs its own`);
  if (guideFiles(root).length === 0) problems.push('no lab guides found in 05-help-desk-labs/');
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
  const problems = findProblems(root);
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`Lab guide check: ok (${guideFiles(root).length} guides and the template)`);
}
