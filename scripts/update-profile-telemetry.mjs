import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PLUGIN_GH = '/home/aditya/.gemini/config/plugins/github/skills/github/scripts/gh';

function resolveToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  try {
    return execFileSync('gh', ['auth', 'token'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const OWNER = process.env.GITHUB_REPOSITORY_OWNER || 'Adityavardhanjain';
const TOKEN = resolveToken();
const OUT_DIR = join(process.cwd(), 'profile');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const THEMES = {
  light: {
    card: '#ffffff',
    plate: '#efece4',
    border: '#cbc4b6',
    borderSoft: '#e0dbd0',
    ink: '#161a22',
    ink2: '#414957',
    ink3: '#646e80',
    accent: '#b86b00',
    segColors: ['#b86b00', '#161a22', '#526075', '#8c96a6'],
  },
  dark: {
    card: '#131c2e',
    plate: '#111827',
    border: '#2d3e59',
    borderSoft: '#1f2b3f',
    ink: '#eef2f6',
    ink2: '#a8b4c4',
    ink3: '#7c8da6',
    accent: '#f5b041',
    segColors: ['#f5b041', '#eef2f6', '#7c8da6', '#475569'],
  },
};

const EXCLUDED_LANGS = new Set(['HTML', 'CSS', 'SCSS', 'Dockerfile', 'Makefile']);
const LANG_ALIASES = {
  'Jupyter Notebook': 'Python',
  PLpgSQL: 'SQL',
  TSQL: 'SQL',
};

const GRAPHQL_QUERY = `
  query($login: String!) {
    user(login: $login) {
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node { name }
            }
          }
        }
      }
    }
  }
`;

function aggregateGraphqlRepos(json) {
  const repos = json?.data?.user?.repositories;
  if (!repos) {
    throw new Error(`Unexpected GraphQL payload: ${JSON.stringify(json)}`);
  }

  let stars = 0;
  const totals = new Map();
  for (const repo of repos.nodes) {
    stars += repo.stargazerCount || 0;
    for (const edge of repo.languages?.edges || []) {
      const raw = edge.node?.name;
      if (!raw || EXCLUDED_LANGS.has(raw)) continue;
      const name = LANG_ALIASES[raw] || raw;
      totals.set(name, (totals.get(name) || 0) + (edge.size || 0));
    }
  }
  return { repoCount: repos.totalCount, stars, totals };
}

async function fetchRepoTelemetry() {
  const jsonFlagIdx = process.argv.indexOf('--graphql-json');
  if (jsonFlagIdx !== -1 && process.argv[jsonFlagIdx + 1]) {
    const raw = readFileSync(process.argv[jsonFlagIdx + 1], 'utf8');
    return aggregateGraphqlRepos(JSON.parse(raw));
  }

  if (TOKEN) {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'adityavardhanjain-profile-telemetry',
      },
      body: JSON.stringify({ query: GRAPHQL_QUERY, variables: { login: OWNER } }),
    });
    if (!res.ok) {
      throw new Error(`GitHub GraphQL failed: ${res.status} ${await res.text()}`);
    }
    return aggregateGraphqlRepos(await res.json());
  }

  if (existsSync(PLUGIN_GH)) {
    try {
      const out = execFileSync(
        PLUGIN_GH,
        ['api', 'graphql', '-f', `query=${GRAPHQL_QUERY}`, '-F', `login=${OWNER}`],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
      );
      return aggregateGraphqlRepos(JSON.parse(out));
    } catch {
      // Fall through to REST fallback if plugin wrapper lacks injected token in parent process
    }
  }

  // Unauthenticated REST fallback (public owner repos only)
  const res = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=100&type=owner`, {
    headers: { 'User-Agent': 'adityavardhanjain-profile-telemetry' },
  });
  if (!res.ok) throw new Error(`GitHub REST failed: ${res.status}`);
  const list = (await res.json()).filter((r) => !r.fork && !r.private);
  let stars = 0;
  const totals = new Map();
  for (const r of list) {
    stars += r.stargazers_count || 0;
    if (r.language && !EXCLUDED_LANGS.has(r.language)) {
      const name = LANG_ALIASES[r.language] || r.language;
      totals.set(name, (totals.get(name) || 0) + Math.max(1, r.size || 1));
    }
  }
  return { repoCount: list.length, stars, totals };
}

function computeTopLanguages(totals) {
  const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const sum = entries.reduce((acc, [, v]) => acc + v, 0) || 1;
  const rawPcts = entries.map(([name, bytes]) => ({
    name,
    pct: Math.max(1, Math.round((bytes / sum) * 1000) / 10),
  }));
  // Normalize rounded percentages so they sum cleanly to 100.0%
  const totalPct = rawPcts.reduce((a, x) => a + x.pct, 0);
  if (rawPcts.length > 0) {
    rawPcts[0].pct = Math.round((rawPcts[0].pct + (100 - totalPct)) * 10) / 10;
  }
  return rawPcts;
}

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderStackSvg(mode, t) {
  const rows = [
    ['LANGUAGES', 'Python · SQL (BigQuery) · TypeScript · Rust · C++'],
    ['AI & ML', 'Agentic AI · RAG · LLM Eval · PyTorch · OpenCV · YOLO'],
    ['DATA & CLOUD', 'GCP · Azure Databricks · PySpark · GA4 · SQLGlot'],
    ['SYSTEMS', 'Next.js · FastAPI · CUDA · Docker · Supabase · n8n'],
  ];

  const rowsSvg = rows
    .map(([label, items], idx) => {
      const y = 78 + idx * 32;
      return `  <text x="28" y="${y}" fill="${t.accent}" font-family="${MONO}" font-size="10.5" font-weight="600">${esc(label)}</text>
  <text x="138" y="${y}" fill="${t.ink2}" font-family="${SANS}" font-size="13">${esc(items)}</text>
  ${idx < rows.length - 1 ? `<line x1="28" y1="${y + 12}" x2="552" y2="${y + 12}" stroke="${t.borderSoft}" stroke-width="1"/>` : ''}`;
    })
    .join('\n');

  return `<svg width="580" height="216" viewBox="0 0 580 216" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Core Stack and Domains">
  <rect width="580" height="216" rx="10" fill="${t.card}"/>
  <rect x="0.75" y="0.75" width="578.5" height="214.5" rx="9.25" stroke="${t.border}" stroke-width="1.4"/>
  <rect x="0" y="0" width="580" height="3.5" rx="1.5" fill="${t.accent}"/>

  <text x="28" y="38" fill="${t.ink}" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="-0.3">Core Stack &amp; Tooling</text>
  <text x="552" y="38" text-anchor="end" fill="${t.ink3}" font-family="${MONO}" font-size="10.5">PRODUCTION &amp; RESEARCH</text>
  <line x1="28" y1="52" x2="552" y2="52" stroke="${t.borderSoft}" stroke-width="1"/>

${rowsSvg}
</svg>
`;
}

function renderTelemetrySvg(mode, t, { repoCount, stars, langs }) {
  const barX = 28;
  const barY = 70;
  const barW = 524;
  const barH = 10;

  let cursor = barX;
  const segments = langs
    .map((item, idx) => {
      const w = idx === langs.length - 1 ? barX + barW - cursor : Math.max(8, (item.pct / 100) * barW);
      const x = cursor;
      cursor += w;
      return `    <rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(0, w - 1.5).toFixed(1)}" height="${barH}" fill="${t.segColors[idx % t.segColors.length]}"/>`;
    })
    .join('\n');

  const legendItems = langs
    .map((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const lx = col === 0 ? 28 : 300;
      const ly = 114 + row * 30;
      const color = t.segColors[idx % t.segColors.length];
      return `  <circle cx="${lx + 5}" cy="${ly - 4}" r="4.5" fill="${color}"/>
  <text x="${lx + 17}" y="${ly}" fill="${t.ink}" font-family="${SANS}" font-size="13" font-weight="600">${esc(item.name)}</text>
  <text x="${lx + 244}" y="${ly}" text-anchor="end" fill="${t.ink3}" font-family="${MONO}" font-size="11.5">${item.pct.toFixed(1)}%</text>`;
    })
    .join('\n');

  return `<svg width="580" height="216" viewBox="0 0 580 216" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Open-Source Codebase Distribution">
  <defs>
    <clipPath id="bar-clip-${mode}">
      <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="5"/>
    </clipPath>
  </defs>

  <rect width="580" height="216" rx="10" fill="${t.card}"/>
  <rect x="0.75" y="0.75" width="578.5" height="214.5" rx="9.25" stroke="${t.border}" stroke-width="1.4"/>
  <rect x="0" y="0" width="580" height="3.5" rx="1.5" fill="${t.accent}"/>

  <text x="28" y="38" fill="${t.ink}" font-family="${SANS}" font-size="17" font-weight="700" letter-spacing="-0.3">Open-Source Codebase</text>
  <text x="552" y="38" text-anchor="end" fill="${t.accent}" font-family="${MONO}" font-size="11.5" font-weight="600">${repoCount} PUBLIC REPOS  ·  ${stars} ★</text>
  <line x1="28" y1="52" x2="552" y2="52" stroke="${t.borderSoft}" stroke-width="1"/>

  <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="5" fill="${t.plate}"/>
  <g clip-path="url(#bar-clip-${mode})">
${segments}
  </g>

${legendItems}

  <line x1="28" y1="168" x2="552" y2="168" stroke="${t.borderSoft}" stroke-width="1"/>
  <text x="28" y="191" fill="${t.ink3}" font-family="${MONO}" font-size="10.5">Day-to-day industry work lives in private repos · Synced via GitHub API</text>
</svg>
`;
}

async function main() {
  const { repoCount, stars, totals } = await fetchRepoTelemetry();
  const langs = computeTopLanguages(totals);

  for (const [mode, theme] of Object.entries(THEMES)) {
    writeFileSync(join(OUT_DIR, `stack-${mode}.svg`), renderStackSvg(mode, theme), 'utf8');
    writeFileSync(
      join(OUT_DIR, `telemetry-${mode}.svg`),
      renderTelemetrySvg(mode, theme, { repoCount, stars, langs }),
      'utf8',
    );
  }

  console.log(
    `Generated stack & telemetry SVGs (${repoCount} public repos, ${stars} stars):`,
    langs.map((l) => `${l.name} ${l.pct}%`).join(', '),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
