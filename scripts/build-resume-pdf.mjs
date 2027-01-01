import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const URL = process.env.RESUME_URL || 'http://localhost:3099/resume';
const OUT_PDF = join(process.cwd(), 'public/Adityavardhan_Jain.pdf');

console.log(`Rendering ${URL} -> ${OUT_PDF} ...`);

execFileSync(
  'chromium',
  [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    '--user-data-dir=/tmp/chromium-resume-profile',
    '--no-pdf-header-footer',
    `--print-to-pdf=${OUT_PDF}`,
    URL,
  ],
  { stdio: 'inherit' },
);

const info = execFileSync('pdfinfo', [OUT_PDF], { encoding: 'utf8' });
const pagesMatch = info.match(/^Pages:\s+(\d+)/m);
const pages = pagesMatch ? Number(pagesMatch[1]) : 0;

console.log(info.trim());

if (pages !== 1) {
  throw new Error(`Resume PDF must be strictly 1 page, but rendered ${pages} pages!`);
}

console.log('Verified: public/Adityavardhan_Jain.pdf is strictly 1 page.');
