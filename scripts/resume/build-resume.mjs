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

const RESUMES = [
  {
    html: 'kyle-cyree-resume.html',
    outputs: [
      'client/public/resumes/kyle-cyree-resume.pdf',
      'client/public/resumes/Resume - Kyle Cyree.pdf',
      'client/public/resumes/kyle-cyree-resume-design.pdf',
      'client/public/images/cyree_resume_2026.pdf',
    ],
  },
  {
    html: 'kyle-cyree-resume-design-engineer.html',
    outputs: ['client/public/resumes/kyle-cyree-resume-design-engineer.pdf'],
  },
  {
    html: 'kyle-cyree-resume-solutions.html',
    outputs: ['client/public/resumes/kyle-cyree-resume-solutions.pdf'],
  },
  {
    html: 'kyle-cyree-resume-product.html',
    outputs: ['client/public/resumes/kyle-cyree-resume-product.pdf'],
  },
  {
    html: 'kyle-cyree-resume-bizops.html',
    outputs: ['client/public/resumes/kyle-cyree-resume-bizops.pdf'],
  },
];

const browser = await chromium.launch();
const page = await browser.newPage();

for (const entry of RESUMES) {
  const htmlPath = path.join(__dirname, entry.html);
  const primaryOut = path.join(repoRoot, entry.outputs[0]);
  await page.goto('file://' + htmlPath, { waitUntil: 'networkidle' });
  await page.pdf({
    path: primaryOut,
    format: 'Letter',
    printBackground: true,
    preferCSSPageSize: true,
  });
  for (const rel of entry.outputs.slice(1)) {
    fs.copyFileSync(primaryOut, path.join(repoRoot, rel));
  }
  console.log('Generated:', entry.outputs.join(', '));
}

await browser.close();
