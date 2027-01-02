// Generates Cyberpunk HUD profile/banner-*.svg and profile/card-*-*.svg for README.md.
// Usage: node scripts/generate-profile-cards.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONO, SANS, THEMES, esc, glitchCluster, hudFrame } from './profile-ui.mjs';

const OUT = join(process.cwd(), 'profile');

const PROJECTS = [
  {
    slug: 'wikicrawl',
    shard: 'SHARD // 01',
    name: 'WikiCrawl',
    lang: 'TYPESCRIPT · NEXT.JS',
    desc: ['Crawls linked Wikipedia pages with caching and', 'renders the result as an interactive graph.'],
    stack: 'next.js · typescript · graph traversal',
    metric: 'LIVE · 30+ GITHUB STARS',
    cta: '[ LAUNCH ↗ ]',
    urlText: 'wiki-crawl.vercel.app',
  },
  {
    slug: 'neurotetris',
    shard: 'SHARD // 02',
    name: 'NeuroTetris',
    lang: 'PYTHON · OPENBCI',
    desc: ['Filters live OpenBCI EEG signals for real-time', 'Tetris control and win/loss prediction.'],
    stack: 'python · openbci · eeg signal processing · ml',
    metric: '80% WIN/LOSS PREDICTION ACCURACY',
    cta: '[ WATCH DEMO ↗ ]',
    urlText: 'youtu.be/4zTdjzhOBEI',
  },
  {
    slug: 'inferx',
    shard: 'SHARD // 03',
    name: 'InferX',
    lang: 'RUST · C++20 · CUDA',
    desc: ['LLM inference engine built from scratch: PagedAttention,', 'continuous batching and speculative decoding.'],
    stack: 'rust · c++20 (avx2 / vnni) · cuda',
    metric: 'OPEN SOURCE · ZERO-WRAPPER ENGINE',
    cta: '[ VIEW CODE ↗ ]',
    urlText: 'github.com/Adityavardhanjain/InferX',
  },
  {
    slug: 'linkadin',
    shard: 'SHARD // 04',
    name: 'LinkAdin',
    lang: 'AGENTIC AI · N8N',
    desc: ['Research agent: turns 29 sources into quote-verified', 'dossiers with human-approved publishing.'],
    stack: 'next.js · n8n · supabase · gemini',
    metric: 'LIVE SHOWCASE · 9 N8N WORKFLOWS',
    cta: '[ SHOWCASE ↗ ]',
    urlText: 'link-adin.vercel.app/showcase',
  },
];

function projectCard(p, idx, mode, t) {
  const W = 580;
  const H = 236;
  const x = 24;

  const body = `  <g>
    <!-- Subtle chromatic title shadow + crisp main title -->
    <text x="${x + 1.5}" y="76" fill="${t.cyan}" fill-opacity="0.38" font-family="${SANS}" font-size="28" font-weight="800" letter-spacing="-0.6">${esc(p.name)}</text>
    <text x="${x - 1.2}" y="76" fill="${t.red}" fill-opacity="0.38" font-family="${SANS}" font-size="28" font-weight="800" letter-spacing="-0.6">${esc(p.name)}</text>
    <text x="${x}" y="76" fill="${t.fg}" font-family="${SANS}" font-size="28" font-weight="800" letter-spacing="-0.6">${esc(p.name)}</text>

    <!-- Description -->
    <text x="${x}" y="106" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(p.desc[0])}</text>
    <text x="${x}" y="126" fill="${t.fg2}" font-family="${SANS}" font-size="13.5">${esc(p.desc[1])}</text>

    <!-- Divider with cyan tick -->
    <line x1="${x}" y1="146" x2="${W - 44}" y2="146" stroke="${t.grid}" stroke-width="1"/>
    <rect x="${x}" y="145" width="44" height="2.5" fill="${t.cyan}"/>

    <!-- Structured telemetry rows -->
    <text x="${x}" y="170" fill="${t.red}" font-family="${MONO}" font-size="10.5" font-weight="700">STACK</text>
    <text x="${x + 62}" y="170" fill="${t.fg2}" font-family="${MONO}" font-size="11.5">${esc(p.stack)}</text>

    <text x="${x}" y="191" fill="${t.cyan}" font-family="${MONO}" font-size="10.5" font-weight="700">SIGNAL</text>
    <text x="${x + 62}" y="191" fill="${t.fg}" font-family="${MONO}" font-size="11.5" font-weight="600">${esc(p.metric)}</text>

    <!-- Bottom link & CTA badge -->
    <text x="${x + 14}" y="217" fill="${t.muted}" font-family="${MONO}" font-size="10.5">${esc(p.urlText)}</text>
    <rect x="${W - 156}" y="200" width="122" height="22" fill="${t.yellow}"/>
    <text x="${W - 95}" y="215" text-anchor="middle" fill="${t.yellowInk}" font-family="${MONO}" font-size="10.5" font-weight="700">${esc(p.cta)}</text>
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
    glitch: glitchCluster(W, H, t, idx),
    body,
  });
}

function banner(mode, t) {
  const W = 1200;
  const H = 316;
  const x = 52;

  const defs = `    <style>
      @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      @keyframes pulseBar { 0%, 100% { opacity: 0.95; } 50% { opacity: 0.45; } }
      .cursor { animation: blink 1.05s steps(1, end) infinite; }
      .pulse { animation: pulseBar 2.8s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) { .cursor, .pulse { animation: none; } }
    </style>
    <linearGradient id="cyber-glow-${mode}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cyan}" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="${t.red}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${t.yellow}" stop-opacity="0.18"/>
    </linearGradient>`;

  // Right-side Cyberpunk geometric glitch artwork inspired directly by the user's image
  const art = `  <g>
    <!-- Soft neon field -->
    <rect x="836" y="34" width="364" height="${H - 34}" fill="url(#cyber-glow-${mode})"/>
    <!-- Technical vertical & horizontal grid lines -->
    <line x1="870" y1="34" x2="870" y2="${H}" stroke="${t.grid}" stroke-width="1"/>
    <line x1="936" y1="34" x2="936" y2="${H}" stroke="${t.red}" stroke-opacity="0.35" stroke-width="1"/>
    <line x1="1018" y1="34" x2="1018" y2="${H}" stroke="${t.cyan}" stroke-opacity="0.3" stroke-width="1"/>
    <line x1="1104" y1="34" x2="1104" y2="${H}" stroke="${t.red}" stroke-opacity="0.4" stroke-width="1"/>
    <line x1="836" y1="114" x2="1200" y2="114" stroke="${t.grid}" stroke-width="1"/>
    <line x1="836" y1="204" x2="1200" y2="204" stroke="${t.grid}" stroke-width="1"/>

    <!-- Bold crimson glitch tower blocks (direct nod to right-edge red glitch art) -->
    <rect x="1038" y="64" width="162" height="54" fill="${t.red}"/>
    <rect x="1116" y="118" width="84" height="148" fill="${t.red}" fill-opacity="0.9"/>
    <rect x="978" y="138" width="76" height="10" fill="${t.red}" class="pulse"/>
    <rect x="912" y="156" width="96" height="5" fill="${t.red}" fill-opacity="0.85"/>
    <rect x="1056" y="156" width="60" height="84" fill="${t.headerBg}" stroke="${t.red}" stroke-width="1.5"/>

    <!-- Electric yellow architectural counter-blocks -->
    <rect x="886" y="72" width="128" height="22" fill="${t.yellow}"/>
    <text x="898" y="87" fill="${t.yellowInk}" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="1.2">SYS // ONLINE</text>
    <rect x="1014" y="232" width="92" height="16" fill="${t.yellow}"/>
    <rect x="1156" y="42" width="44" height="12" fill="${t.yellow}"/>

    <!-- Cyan wireframe framing + crosshair telemetry -->
    <rect x="918" y="108" width="154" height="108" stroke="${t.cyan}" stroke-width="1.5" fill="none"/>
    <rect x="928" y="118" width="54" height="6" fill="${t.cyan}"/>
    <text x="932" y="182" fill="${t.cyan}" font-family="${MONO}" font-size="10.5" font-weight="700">NODE_17.38N</text>
    <text x="932" y="198" fill="${t.fg2}" font-family="${MONO}" font-size="10">78.48E · HYD</text>

    <!-- Vertical glitch scan beam -->
    <rect x="1086" y="34" width="4" height="${H - 34}" fill="${t.cyan}" fill-opacity="0.65"/>
    <rect x="1093" y="34" width="2" height="${H - 34}" fill="${t.yellow}" fill-opacity="0.8"/>

    <!-- Micro barcode strip bottom-right -->
    <g fill="${t.fg}" fill-opacity="0.7">
      <rect x="888" y="268" width="3" height="18"/>
      <rect x="894" y="268" width="1.5" height="18"/>
      <rect x="899" y="268" width="5" height="18"/>
      <rect x="908" y="268" width="2" height="18"/>
      <rect x="913" y="268" width="4" height="18"/>
      <rect x="921" y="268" width="1.5" height="18"/>
      <rect x="926" y="268" width="6" height="18"/>
      <rect x="936" y="268" width="2" height="18"/>
      <rect x="942" y="268" width="3" height="18"/>
      <rect x="949" y="268" width="1.5" height="18"/>
      <rect x="954" y="268" width="5" height="18"/>
      <rect x="963" y="268" width="2" height="18"/>
      <text x="978" y="281" fill="${t.muted}" font-family="${MONO}" font-size="10" letter-spacing="1.4">ID//ADI-2027</text>
    </g>
  </g>`;

  const body = `${art}
  <g>
    <!-- Eyebrow tag -->
    <rect x="${x}" y="58" width="10" height="10" fill="${t.red}"/>
    <text x="${x + 18}" y="67" fill="${t.cyan}" font-family="${MONO}" font-size="12.5" font-weight="700" letter-spacing="1.4">HYDERABAD, INDIA  //  AI/ML · DATA ANALYTICS · SYSTEMS</text>

    <!-- Oversized Display Headline with subtle chromatic aberration -->
    <text x="${x + 2.5}" y="142" fill="${t.cyan}" fill-opacity="0.55" font-family="${SANS}" font-size="64" font-weight="800" letter-spacing="-1.8">Hi, adi here</text>
    <text x="${x - 2.5}" y="142" fill="${t.red}" fill-opacity="0.55" font-family="${SANS}" font-size="64" font-weight="800" letter-spacing="-1.8">Hi, adi here</text>
    <text x="${x}" y="142" fill="${t.fg}" font-family="${SANS}" font-size="64" font-weight="800" letter-spacing="-1.8">Hi, <tspan fill="${mode === 'dark' ? t.yellow : t.red}">adi</tspan> here<tspan fill="${t.yellow}" font-weight="400" class="cursor"> _</tspan></text>

    <!-- Role & Focus -->
    <text x="${x}" y="184" fill="${t.fg}" font-family="${SANS}" font-size="20" font-weight="700">Adityavardhan Jain <tspan fill="${t.muted}" font-weight="400">·</tspan> <tspan fill="${t.cyan}">Data Analytics Apprentice @ Google</tspan></text>
    <text x="${x}" y="213" fill="${t.fg2}" font-family="${MONO}" font-size="13.5">gTech Ads CX  //  engineering · analytics · Adtech troubleshooting · Agentic AI</text>

    <!-- Horizontal accent rule -->
    <line x1="${x}" y1="238" x2="800" y2="238" stroke="${t.grid}" stroke-width="1"/>
    <rect x="${x}" y="237" width="84" height="3" fill="${t.yellow}"/>
    <rect x="${x + 90}" y="237" width="28" height="3" fill="${t.red}"/>

    <!-- Credential shard strip -->
    <text x="${x}" y="272" fill="${t.muted}" font-family="${MONO}" font-size="12" font-weight="600" letter-spacing="0.6">ACM AUTHOR  <tspan fill="${t.red}">//</tspan>  SIH 2023 WINNER  <tspan fill="${t.red}">//</tspan>  ANTHROPIC CCAR-F  <tspan fill="${t.red}">//</tspan>  GOOGLE ADVANCED DATA ANALYST</text>
  </g>`;

  return hudFrame({
    id: `banner-${mode}`,
    w: W,
    h: H,
    tag: 'NET // ADITYAVARDHANJAIN.PROFILE',
    right: 'BUILD 2027 · ACCESS GRANTED',
    label: 'Hi, adi here — Adityavardhan Jain, Data Analytics Apprentice at Google',
    t,
    cut: 20,
    defs,
    body,
  });
}

for (const [mode, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `banner-${mode}.svg`), banner(mode, t), 'utf8');
  PROJECTS.forEach((p, idx) => {
    writeFileSync(join(OUT, `card-${p.slug}-${mode}.svg`), projectCard(p, idx, mode, t), 'utf8');
  });
}

console.log(`Generated cyberpunk HUD banner + ${PROJECTS.length} project shard cards × ${Object.keys(THEMES).length} themes`);
