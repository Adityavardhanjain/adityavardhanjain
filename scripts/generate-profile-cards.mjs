// Generates ultra-minimal dark cyberpunk profile/banner-*.svg and profile/card-*-*.svg.
// Usage: node scripts/generate-profile-cards.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONO, SANS, THEMES, esc, minimalPlate } from './profile-ui.mjs';

const OUT = join(process.cwd(), 'profile');

const PROJECTS = [
  {
    slug: 'wikicrawl',
    num: '01',
    name: 'WikiCrawl',
    accentKey: 'yellow',
    desc: 'Interactive Wikipedia knowledge graph crawler with caching and scalable rendering.',
    meta: 'Next.js · TypeScript  //  30+ stars',
    cta: 'LIVE ↗',
  },
  {
    slug: 'neurotetris',
    num: '02',
    name: 'NeuroTetris',
    accentKey: 'cyan',
    desc: 'OpenBCI EEG signal processing and ML pipeline for real-time Tetris control.',
    meta: 'Python · OpenBCI · ML  //  80% accuracy',
    cta: 'DEMO ↗',
  },
  {
    slug: 'inferx',
    num: '03',
    name: 'InferX',
    accentKey: 'red',
    desc: 'From-scratch LLM inference engine: PagedAttention, continuous batching & speculative decoding.',
    meta: 'Rust · C++20 SIMD · CUDA  //  Open source',
    cta: 'CODE ↗',
  },
  {
    slug: 'linkadin',
    num: '04',
    name: 'LinkAdin',
    accentKey: 'yellow',
    desc: 'Autonomous research agent turning 29 sources into quote-verified, human-gated posts.',
    meta: 'Next.js · n8n · Supabase  //  9 workflows',
    cta: 'SHOWCASE ↗',
  },
];

function wrapTwoLines(text, maxChars = 54) {
  const words = text.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of words) {
    if ((line1 + ' ' + w).trim().length <= maxChars && !line2) {
      line1 = (line1 + ' ' + w).trim();
    } else {
      line2 = (line2 + ' ' + w).trim();
    }
  }
  return [line1, line2];
}

function projectCard(p, mode, t) {
  const W = 580;
  const H = 148;
  const x = 24;
  const accent = t[p.accentKey];
  const [d1, d2] = wrapTwoLines(p.desc, 58);

  const body = `  <g>
    <text x="${x}" y="34" fill="${accent}" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="1">${p.num}</text>
    <text x="${x + 26}" y="35" fill="${t.fg}" font-family="${SANS}" font-size="20" font-weight="700" letter-spacing="-0.4">${esc(p.name)}</text>
    <text x="${W - 22}" y="34" text-anchor="end" fill="${accent}" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="0.6">${esc(p.cta)}</text>

    <text x="${x}" y="68" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(d1)}</text>
    ${d2 ? `<text x="${x}" y="88" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(d2)}</text>` : ''}

    <text x="${x}" y="124" fill="${t.muted}" font-family="${MONO}" font-size="11">${esc(p.meta)}</text>
  </g>`;

  return minimalPlate({
    id: `card-${p.slug}-${mode}`,
    w: W,
    h: H,
    label: `${p.name} — ${p.meta}`,
    accent,
    t,
    cut: 10,
    body,
  });
}

function banner(mode, t) {
  const W = 1200;
  const H = 192;
  const x = 44;

  const defs = `    <style>
      @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      .cursor { animation: blink 1.15s steps(1, end) infinite; }
      @media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }
    </style>`;

  const body = `  <g>
    <!-- Minimal right-edge neon sliver (quiet cyberpunk signature) -->
    <rect x="${W - 5}" y="34" width="5" height="62" fill="${t.red}"/>
    <rect x="${W - 5}" y="102" width="5" height="22" fill="${t.cyan}"/>
    <text x="${W - 32}" y="42" text-anchor="end" fill="${t.muted}" font-family="${MONO}" font-size="11" letter-spacing="1">HYD // 17.38°N</text>

    <!-- Eyebrow -->
    <text x="${x}" y="42" fill="${t.cyan}" font-family="${MONO}" font-size="11.5" font-weight="600" letter-spacing="1.2">ADITYAVARDHAN JAIN  //  AI · ML · DATA ANALYTICS</text>

    <!-- Hero Display with subtle chromatic edge -->
    <text x="${x + 1.5}" y="106" fill="${t.cyan}" fill-opacity="0.4" font-family="${SANS}" font-size="52" font-weight="800" letter-spacing="-1.4">Hi, adi here</text>
    <text x="${x - 1.5}" y="106" fill="${t.red}" fill-opacity="0.4" font-family="${SANS}" font-size="52" font-weight="800" letter-spacing="-1.4">Hi, adi here</text>
    <text x="${x}" y="106" fill="${t.fg}" font-family="${SANS}" font-size="52" font-weight="800" letter-spacing="-1.4">Hi, <tspan fill="${t.yellow}">adi</tspan> here<tspan fill="${t.yellow}" font-weight="400" class="cursor"> _</tspan></text>

    <!-- Single clean subtitle -->
    <text x="${x}" y="148" fill="${t.fg2}" font-family="${MONO}" font-size="13.5">Data Analytics Apprentice @ Google (gTech Ads CX)  <tspan fill="${t.red}">/</tspan>  ACM Author  <tspan fill="${t.red}">/</tspan>  SIH Winner</text>
  </g>`;

  return minimalPlate({
    id: `banner-${mode}`,
    w: W,
    h: H,
    label: 'Hi, adi here — Adityavardhan Jain, Data Analytics Apprentice at Google',
    accent: t.yellow,
    t,
    cut: 16,
    defs,
    body,
  });
}

for (const [mode, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `banner-${mode}.svg`), banner(mode, t), 'utf8');
  PROJECTS.forEach((p) => {
    writeFileSync(join(OUT, `card-${p.slug}-${mode}.svg`), projectCard(p, mode, t), 'utf8');
  });
}

console.log(`Generated ultra-minimal dark cyberpunk banner + ${PROJECTS.length} project cards`);
