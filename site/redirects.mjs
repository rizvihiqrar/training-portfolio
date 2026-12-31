// This site moved to https://iqrar-rizvi.github.io/. Writes one redirect page per old address into _site/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const NEW = 'https://iqrar-rizvi.github.io';
export const MAP = {
  'index.html': '/#training',
  'docs/about.html': '/#about',
  'docs/overview.html': '/#training',
  'docs/templates/course-page-template.html': '/#training',
  'docs/templates/lesson-plan-template.html': '/#training',
  '01-onboarding-programs/index.html': '/#training',
  '04-technical-enablement/index.html': '/#training',
  '01-onboarding-programs/qa-automation-onboarding/index.html': '/training/qa-automation-onboarding/',
  '01-onboarding-programs/qa-automation-onboarding/full/qa-automation-onboarding-full.html': '/training/qa-automation-onboarding/full/',
  '01-onboarding-programs/qa-automation-onboarding/quiz.html': '/training/qa-automation-onboarding/quiz/',
  '01-onboarding-programs/qa-automation-onboarding/lesson-plan-day-5-practice.html': '/training/qa-automation-onboarding/lesson-plan/',
  '01-onboarding-programs/qa-automation-onboarding/rubric-day-10-practical-round.html': '/training/qa-automation-onboarding/scoring-guide/',
  '01-onboarding-programs/qa-automation-onboarding/survey.html': '/training/qa-automation-onboarding/survey/',
  '04-technical-enablement/git-workflow-guide/index.html': '/training/git-workflow-guide/',
  '04-technical-enablement/git-workflow-guide/full/git-workflow-guide-full.html': '/training/git-workflow-guide/full/',
  '04-technical-enablement/git-workflow-guide/quiz.html': '/training/git-workflow-guide/quiz/',
  '04-technical-enablement/jira-workflow-guide/index.html': '/training/jira-workflow-guide/',
  '04-technical-enablement/jira-workflow-guide/full/jira-workflow-guide-full.html': '/training/jira-workflow-guide/full/',
  '04-technical-enablement/jira-workflow-guide/quiz.html': '/training/jira-workflow-guide/quiz/',
  'docs/templates/lab-guide-template.html': '/#training',
  '05-help-desk-labs/index.html': '/#training',
  '05-help-desk-labs/active-directory-lab/index.html': '/#training',
  '05-help-desk-labs/small-office-network-lab/index.html': '/#training',
  '05-help-desk-labs/ticketing-lab/index.html': '/#training',
  '05-help-desk-labs/dns-dhcp-checks-lab/index.html': '/#training',
  '404.html': '/#training',
};

export function page(url) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>This page has moved</title>
<link rel="canonical" href="${url}">
<script>location.replace('${url}' + ('${url}'.includes('#') ? '' : location.hash))</script>
<meta http-equiv="refresh" content="0; url=${url}">
</head>
<body>
<main><h1>This page has moved</h1><p><a href="${url}">Open the new page</a></p></main>
</body>
</html>
`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '_site');
  fs.rmSync(out, { recursive: true, force: true });
  for (const [from, to] of Object.entries(MAP)) {
    fs.mkdirSync(path.dirname(path.join(out, from)), { recursive: true });
    fs.writeFileSync(path.join(out, from), page(NEW + to));
  }
  // old direct links to the Word handouts keep downloading
  const materials = '01-onboarding-programs/qa-automation-onboarding/materials';
  fs.cpSync(path.join(out, '..', materials), path.join(out, materials), { recursive: true });
  console.log(`wrote ${Object.keys(MAP).length} redirect pages`);
}
