// Generates minimal dark Cyberpunk HUD profile/banner-*.svg and profile/card-*-*.svg.
// Usage: node scripts/generate-profile-cards.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONO, SANS, THEMES, esc, hudFrame } from './profile-ui.mjs';

const OUT = join(process.cwd(), 'profile');

const PROJECTS = [
  {
    slug: 'wikicrawl',
    shard: '01 // WIKICRAWL',
    name: 'WikiCrawl',
    lang: 'TYPESCRIPT · NEXT.JS',
    desc: ['Crawls linked Wikipedia pages with caching and', 'renders the result as an interactive graph.'],
    stack: 'Next.js · TypeScript · Graph Traversal',
    metric: 'Live · 30+ GitHub stars',
    cta: 'LAUNCH ↗',
  },
  {
    slug: 'neurotetris',
    shard: '02 // NEUROTETRIS',
    name: 'NeuroTetris',
    lang: 'PYTHON · OPENBCI',
    desc: ['Filters live OpenBCI EEG signals for real-time', 'Tetris control and win/loss prediction.'],
    stack: 'Python · OpenBCI · EEG Signal Processing · ML',
    metric: '80% win/loss prediction accuracy',
    cta: 'WATCH DEMO ↗',
  },
  {
    slug: 'inferx',
    shard: '03 // INFERX',
    name: 'InferX',
    lang: 'RUST · C++20 · CUDA',
    desc: ['LLM inference engine built from scratch: PagedAttention,', 'continuous batching and speculative decoding.'],
    stack: 'Rust · C++20 (AVX2 / VNNI) · CUDA',
    metric: 'Open source · Zero-wrapper engine',
    cta: 'VIEW CODE ↗',
  },
  {
    slug: 'linkadin',
    shard: '04 // LINKADIN',
    name: 'LinkAdin',
    lang: 'AGENTIC AI · N8N',
    desc: ['Research agent: turns 29 sources into quote-verified', 'dossiers with human-approved publishing.'],
    stack: 'Next.js · n8n · Supabase · Gemini',
    metric: 'Live showcase · 9 n8n workflows',
    cta: 'SHOWCASE ↗',
  },
];

function projectCard(p, mode, t) {
  const W = 580;
  const H = 220;
  const x = 24;

  const body = `  <g>
    <!-- Crisp title + subtle right-edge crimson slice -->
    <rect x="${W - 4}" y="52" width="4" height="30" fill="${t.red}"/>
    <text x="${x}" y="76" fill="${t.fg}" font-family="${SANS}" font-size="26" font-weight="700" letter-spacing="-0.6">${esc(p.name)}</text>

    <!-- 2-line description -->
    <text x="${x}" y="106" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(p.desc[0])}</text>
    <text x="${x}" y="126" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(p.desc[1])}</text>

    <!-- Subtle hairline divider -->
    <line x1="${x}" y1="148" x2="${W - 24}" y2="148" stroke="${t.grid}" stroke-width="1"/>
    <rect x="${x}" y="147.5" width="32" height="2" fill="${t.cyan}"/>

    <!-- Calm metadata rows -->
    <text x="${x}" y="173" fill="${t.muted}" font-family="${MONO}" font-size="11">${esc(p.stack)}</text>
    <text x="${x}" y="196" fill="${t.cyan}" font-family="${MONO}" font-size="11.5" font-weight="600">${esc(p.metric)}</text>

    <!-- Clean yellow CTA -->
    <text x="${W - 24}" y="196" text-anchor="end" fill="${t.yellow}" font-family="${MONO}" font-size="11.5" font-weight="700" letter-spacing="0.6">${esc(p.cta)}</text>
  </g>`;

  return hudFrame({
    id: `card-${p.slug}-${mode}`,
    w: W,
    h: H,
    tag: p.shard,
    right: p.lang,
    label: `${p.name} — ${p.lang}`,
    t,
    cut: 14,
    body,
  });
}

function banner(mode, t) {
  const W = 1200;
  const H = 296;
  const x = 52;

  const defs = `    <style>
      @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      .cursor { animation: blink 1.1s steps(1, end) infinite; }
      @media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }
    </style>
    <linearGradient id="cyber-fade-${mode}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="0.09"/>
      <stop offset="60%" stop-color="${t.red}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${t.bg}" stop-opacity="0"/>
    </linearGradient>`;

  // Restrained, architectural Night City geometric composition on the right
  const art = `  <g>
    <rect x="880" y="34" width="320" height="${H - 34}" fill="url(#cyber-fade-${mode})"/>
    <line x1="880" y1="34" x2="880" y2="${H}" stroke="${t.grid}" stroke-width="1"/>

    <!-- Minimal crimson glitch block + cyan frame + yellow status pill -->
    <rect x="1096" y="72" width="104" height="156" fill="${t.red}" fill-opacity="0.88"/>
    <rect x="1028" y="136" width="68" height="8" fill="${t.red}"/>
    <rect x="938" y="96" width="136" height="114" stroke="${t.cyan}" stroke-opacity="0.7" stroke-width="1.25" fill="none"/>
    <rect x="938" y="72" width="106" height="20" fill="${t.yellow}"/>
    <text x="948" y="85.5" fill="${t.yellowInk}" font-family="${MONO}" font-size="10.5" font-weight="700" letter-spacing="1">SYS // ONLINE</text>

    <!-- Single quiet coordinate readout -->
    <text x="954" y="186" fill="${t.cyan}" font-family="${MONO}" font-size="10.5" font-weight="600">HYD · 17.38°N</text>
    <text x="954" y="201" fill="${t.muted}" font-family="${MONO}" font-size="10">78.48°E</text>

    <!-- Thin vertical cyan beam -->
    <rect x="1084" y="34" width="2" height="${H - 34}" fill="${t.cyan}" fill-opacity="0.5"/>
  </g>`;

  const body = `${art}
  <g>
    <!-- Eyebrow -->
    <rect x="${x}" y="58" width="8" height="8" fill="${t.red}"/>
    <text x="${x + 16}" y="66" fill="${t.cyan}" font-family="${MONO}" font-size="12" font-weight="600" letter-spacing="1.2">HYDERABAD, INDIA  //  AI/ML · DATA ANALYTICS · SYSTEMS</text>

    <!-- Crisp Display Headline with subtle chromatic edge -->
    <text x="${x + 1.8}" y="138" fill="${t.cyan}" fill-opacity="0.45" font-family="${SANS}" font-size="60" font-weight="800" letter-spacing="-1.6">Hi, adi here</text>
    <text x="${x - 1.8}" y="138" fill="${t.red}" fill-opacity="0.45" font-family="${SANS}" font-size="60" font-weight="800" letter-spacing="-1.6">Hi, adi here</text>
    <text x="${x}" y="138" fill="${t.fg}" font-family="${SANS}" font-size="60" font-weight="800" letter-spacing="-1.6">Hi, <tspan fill="${t.yellow}">adi</tspan> here<tspan fill="${t.yellow}" font-weight="400" class="cursor"> _</tspan></text>

    <!-- Role & focus -->
    <text x="${x}" y="178" fill="${t.fg}" font-family="${SANS}" font-size="19.5" font-weight="600">Adityavardhan Jain <tspan fill="${t.muted}" font-weight="400">·</tspan> <tspan fill="${t.cyan}">Data Analytics Apprentice @ Google</tspan></text>
    <text x="${x}" y="206" fill="${t.fg2}" font-family="${MONO}" font-size="13">gTech Ads CX  ·  engineering, analytics, Adtech troubleshooting &amp; Agentic AI</text>

    <!-- Clean divider -->
    <line x1="${x}" y1="230" x2="820" y2="230" stroke="${t.grid}" stroke-width="1"/>
    <rect x="${x}" y="229" width="64" height="2.5" fill="${t.yellow}"/>

    <!-- Credentials -->
    <text x="${x}" y="262" fill="${t.muted}" font-family="${MONO}" font-size="11.5" letter-spacing="0.4">ACM Author  <tspan fill="${t.red}">/</tspan>  SIH 2023 Winner  <tspan fill="${t.red}">/</tspan>  Anthropic CCAR-F  <tspan fill="${t.red}">/</tspan>  Google Advanced Data Analyst</text>
  </g>`;

  return hudFrame({
    id: `banner-${mode}`,
    w: W,
    h: H,
    tag: 'NET // ADITYAVARDHANJAIN',
    right: 'HYDERABAD, IN',
    label: 'Hi, adi here — Adityavardhan Jain, Data Analytics Apprentice at Google',
    t,
    cut: 18,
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

console.log(`Generated minimal dark cyberpunk banner + ${PROJECTS.length} project cards`);
