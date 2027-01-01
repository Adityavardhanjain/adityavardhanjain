// Generates profile/banner-*.svg and profile/card-*-*.svg for the README.
// Usage: node scripts/generate-profile-cards.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { THEMES, frame, gutter, line } from './profile-ui.mjs';

const OUT = join(process.cwd(), 'profile');

const PROJECTS = [
  {
    slug: 'wikicrawl',
    name: 'WikiCrawl',
    file: 'wikicrawl/README.md',
    lang: 'typescript',
    desc: ['Crawls linked Wikipedia pages with caching and', 'renders the result as an interactive graph.'],
    rows: [
      ['stack', 'next.js · typescript'],
      ['status', '● live · 30+ stars', 'ok'],
      ['link', 'wiki-crawl.vercel.app ↗', 'accent'],
    ],
  },
  {
    slug: 'neurotetris',
    name: 'NeuroTetris',
    file: 'neurotetris/README.md',
    lang: 'python',
    desc: ['Filters live OpenBCI EEG signals for real-time', 'Tetris control and win/loss prediction.'],
    rows: [
      ['stack', 'python · openbci · ml'],
      ['result', '● 80% win/loss prediction accuracy', 'ok'],
      ['link', 'youtu.be/4zTdjzhOBEI ↗', 'accent'],
    ],
  },
  {
    slug: 'inferx',
    name: 'InferX',
    file: 'inferx/README.md',
    lang: 'rust',
    desc: ['LLM inference engine built from scratch: PagedAttention,', 'continuous batching and speculative decoding.'],
    rows: [
      ['stack', 'rust · c++20 (avx2, vnni) · cuda'],
      ['status', '● public · open source', 'ok'],
      ['link', 'github.com/Adityavardhanjain/InferX ↗', 'accent'],
    ],
  },
  {
    slug: 'linkadin',
    name: 'LinkAdin',
    file: 'linkadin/README.md',
    lang: 'typescript',
    desc: ['Research agent: turns 29 sources into quote-verified', 'dossiers with human-approved publishing.'],
    rows: [
      ['stack', 'next.js · n8n · supabase'],
      ['status', '● live showcase · 9 n8n workflows', 'ok'],
      ['link', 'link-adin.vercel.app/showcase ↗', 'accent'],
    ],
  },
];

const CARD_W = 580;
const CARD_H = 232;

function projectCard(p, mode, t) {
  const x = 56;
  const y0 = 70;
  const pitch = 23;
  const out = [];
  const rows = [
    { n: 1, y: y0, svg: line(x, y0, 16, [['# ', 'comment'], [p.name, 'fg', { bold: true }]], t) },
    { n: 2, y: y0 + pitch, svg: line(x, y0 + pitch, 12.5, [[p.desc[0], 'fg2']], t) },
    { n: 3, y: y0 + pitch * 2, svg: line(x, y0 + pitch * 2, 12.5, [[p.desc[1], 'fg2']], t) },
    { n: 4, y: y0 + pitch * 3, svg: '' },
    ...p.rows.map(([key, value, color = 'fg2'], i) => {
      const y = y0 + pitch * (4 + i);
      return {
        n: 5 + i,
        y,
        svg: line(x, y, 12.5, [[key.padEnd(8, ' '), 'key'], [value, color]], t),
      };
    }),
  ];
  for (const r of rows) {
    out.push(gutter(38, r.y, r.n, t));
    if (r.svg) out.push(r.svg);
  }
  return frame({
    id: `${p.slug}-${mode}`,
    w: CARD_W,
    h: CARD_H,
    title: p.file,
    right: p.lang,
    label: `${p.name} project card`,
    t,
    body: out.join('\n'),
  });
}

function banner(mode, t) {
  const W = 1200;
  const H = 300;
  const x = 60;
  const style = `    <style>
      @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      .cursor { animation: blink 1.15s steps(1, end) infinite; }
      @media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }
    </style>`;
  const body = [
    line(x, 82, 15, [['adi@hyderabad', 'ok'], [':', 'muted'], ['~', 'accent'], ['$ ', 'muted'], ['whoami', 'fg2']], t),
    line(
      x,
      142,
      54,
      [['Hi, ', 'fg', { bold: true }], ['adi', 'accent', { bold: true }], [' here', 'fg', { bold: true }], ['▍', 'accent', { cls: 'cursor' }]],
      t,
    ),
    line(x, 182, 19, [['Adityavardhan Jain', 'fg', { bold: true }], [' · Data Analytics Apprentice @ Google', 'fg2']], t),
    line(x, 208, 14.5, [['# gTech Ads CX · engineering, analytics, Adtech troubleshooting, Agentic AI', 'comment']], t),
    line(x, 252, 15, [['adi@hyderabad', 'ok'], [':', 'muted'], ['~', 'accent'], ['$ ', 'muted'], ['ls credentials/', 'fg2']], t),
    line(
      x,
      278,
      14.5,
      [['acm-author/   sih-2023-winner/   anthropic-ccar-f/   google-advanced-data-analyst/', 'key']],
      t,
    ),
  ].join('\n');
  return frame({
    id: `banner-${mode}`,
    w: W,
    h: H + 10,
    title: 'adityavardhanjain — zsh',
    right: 'hyderabad, in',
    label: 'Hi, adi here — Adityavardhan Jain, Data Analytics Apprentice at Google',
    t,
    body,
    defs: style,
  });
}

for (const [mode, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `banner-${mode}.svg`), banner(mode, t), 'utf8');
  for (const p of PROJECTS) {
    writeFileSync(join(OUT, `card-${p.slug}-${mode}.svg`), projectCard(p, mode, t), 'utf8');
  }
}
console.log(`Generated banner + ${PROJECTS.length} project cards × ${Object.keys(THEMES).length} themes`);
