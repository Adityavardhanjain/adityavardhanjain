import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONO, THEMES, esc, hudFrame } from './profile-ui.mjs';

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
  const totalPct = rawPcts.reduce((a, x) => a + x.pct, 0);
  if (rawPcts.length > 0) {
    rawPcts[0].pct = Math.round((rawPcts[0].pct + (100 - totalPct)) * 10) / 10;
  }
  return rawPcts;
}

function renderStackSvg(mode, t) {
  const W = 580;
  const H = 216;
  const rows = [
    ['LANG', 'Python · SQL (BigQuery) · TypeScript · Rust · C++', t.red],
    ['AI/ML', 'Agentic AI · RAG · LLM Eval · PyTorch · OpenCV · YOLO', t.cyan],
    ['DATA', 'GCP · Azure Databricks · PySpark · GA4 · SQLGlot', t.red],
    ['SYS', 'Next.js · FastAPI · CUDA · Docker · Supabase · n8n', t.cyan],
  ];

  const rowsSvg = rows
    .map(([label, items, color], idx) => {
      const y = 70 + idx * 32;
      return `    <text x="24" y="${y}" fill="${color}" font-family="${MONO}" font-size="11" font-weight="700">${esc(label)}</text>
    <text x="86" y="${y}" fill="${t.fg2}" font-family="${MONO}" font-size="11.8">${esc(items)}</text>
    ${idx < rows.length - 1 ? `<line x1="24" y1="${y + 12}" x2="${W - 24}" y2="${y + 12}" stroke="${t.grid}" stroke-width="1"/>` : ''}`;
    })
    .join('\n');

  const body = `  <g>
${rowsSvg}
    <text x="24" y="${H - 16}" fill="${t.muted}" font-family="${MONO}" font-size="10.2">Production &amp; research tooling</text>
  </g>`;

  return hudFrame({
    id: `stack-${mode}`,
    w: W,
    h: H,
    tag: 'SYS // CORE_STACK',
    right: 'LOADOUT',
    label: 'Core Stack and Tooling',
    t,
    cut: 14,
    body,
  });
}

function renderTelemetrySvg(mode, t, { repoCount, stars, langs }) {
  const W = 580;
  const H = 216;
  const barX = 24;
  const barY = 86;
  const barW = 532;
  const barH = 9;

  let cursor = barX;
  const segments = langs
    .map((item, idx) => {
      const w = idx === langs.length - 1 ? barX + barW - cursor : Math.max(10, (item.pct / 100) * barW);
      const x = cursor;
      cursor += w;
      return `    <rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(0, w - 2).toFixed(1)}" height="${barH}" fill="${t.seg[idx % t.seg.length]}"/>`;
    })
    .join('\n');

  const legend = langs
    .map((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const lx = col === 0 ? 24 : 300;
      const ly = 128 + row * 26;
      const color = t.seg[idx % t.seg.length];
      return `    <rect x="${lx}" y="${ly - 8}" width="8" height="8" fill="${color}"/>
    <text x="${lx + 16}" y="${ly}" fill="${t.fg}" font-family="${MONO}" font-size="12" font-weight="600">${esc(item.name)}</text>
    <text x="${lx + 252}" y="${ly}" text-anchor="end" fill="${t.muted}" font-family="${MONO}" font-size="11.5">${item.pct.toFixed(1)}%</text>`;
    })
    .join('\n');

  const body = `  <g>
    <text x="24" y="66" fill="${t.fg2}" font-family="${MONO}" font-size="12.5"><tspan fill="${t.yellow}" font-weight="700">${repoCount}</tspan> public repos  <tspan fill="${t.muted}">·</tspan>  <tspan fill="${t.cyan}" font-weight="700">${stars} ★</tspan></text>

    <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" fill="${t.grid}"/>
${segments}

${legend}

    <line x1="24" y1="176" x2="${W - 24}" y2="176" stroke="${t.grid}" stroke-width="1"/>
    <text x="24" y="${H - 16}" fill="${t.muted}" font-family="${MONO}" font-size="10.2">Industry work lives in private repos · Synced via GitHub API</text>
  </g>`;

  return hudFrame({
    id: `telemetry-${mode}`,
    w: W,
    h: H,
    tag: 'NET // TELEMETRY',
    right: 'PUBLIC API',
    label: 'Open-Source Codebase Distribution',
    t,
    cut: 14,
    body,
  });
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
    `Generated minimal dark cyberpunk stack & telemetry SVGs (${repoCount} public repos, ${stars} stars):`,
    langs.map((l) => `${l.name} ${l.pct}%`).join(', '),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
