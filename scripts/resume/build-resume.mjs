import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require('playwright');
} catch {
  playwright = require('/Users/kendallkylecyree/Developer/semi/node_modules/playwright');
}
const { chromium } = playwright;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const htmlPath = path.join(__dirname, 'kyle-cyree-resume.html');
const outFiles = [
  path.join(repoRoot, 'client/public/resumes/kyle-cyree-resume.pdf'),
  path.join(repoRoot, 'client/public/resumes/Resume - Kyle Cyree.pdf'),
  path.join(repoRoot, 'client/public/resumes/kyle-cyree-resume-design.pdf'),
  path.join(repoRoot, 'client/public/images/cyree_resume_2026.pdf'),
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });

const primaryOut = outFiles[0];
await page.pdf({
  path: primaryOut,
  format: 'Letter',
  printBackground: true,
  preferCSSPageSize: true,
});

await browser.close();

for (const target of outFiles.slice(1)) {
  fs.copyFileSync(primaryOut, target);
}

console.log('Generated ATS-friendly resume PDF at:', primaryOut);
console.log('Synced copies to:', outFiles.slice(1).join(', '));
