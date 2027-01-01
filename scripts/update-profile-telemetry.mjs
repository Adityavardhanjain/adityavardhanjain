import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { MONO, THEMES, esc, frame, gutter, line } from './profile-ui.mjs';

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
  const totalPct = rawPcts.reduce((a, x) => a + x.pct, 0);
  if (rawPcts.length > 0) {
    rawPcts[0].pct = Math.round((rawPcts[0].pct + (100 - totalPct)) * 10) / 10;
  }
  return rawPcts;
}

function renderStackSvg(mode, t) {
  const rows = [
    ['languages', 'python · sql · typescript · rust · c++'],
    ['ai_ml', 'agentic ai · rag · evals · pytorch · yolo'],
    ['data', 'gcp · bigquery · databricks · pyspark · sqlglot'],
    ['systems', 'next.js · fastapi · cuda · docker · supabase · n8n'],
  ];

  const x = 56;
  const y0 = 70;
  const pitch = 24;
  const bodyLines = [
    gutter(38, y0, 1, t),
    line(x, y0, 13, [['[stack]', 'comment']], t),
    ...rows.flatMap(([k, v], idx) => {
      const y = y0 + pitch * (idx + 1);
      return [
        gutter(38, y, idx + 2, t),
        line(x, y, 12.2, [[k.padEnd(10, ' '), 'key'], ['= ', 'muted'], [`"${v}"`, 'fg2']], t),
      ];
    }),
    gutter(38, y0 + pitch * 5.6, 6, t),
    line(x, y0 + pitch * 5.6, 11.5, [['# production & research tooling', 'comment']], t),
  ];

  return frame({
    id: `stack-${mode}`,
    w: 580,
    h: 224,
    title: 'stack.toml',
    right: 'toml',
    label: 'Core Stack and Tooling',
    t,
    body: bodyLines.join('\n'),
  });
}

function renderTelemetrySvg(mode, t, { repoCount, stars, langs }) {
  const barX = 24;
  const barY = 98;
  const barW = 532;
  const barH = 10;

  let cursor = barX;
  const segments = langs
    .map((item, idx) => {
      const w = idx === langs.length - 1 ? barX + barW - cursor : Math.max(8, (item.pct / 100) * barW);
      const x = cursor;
      cursor += w;
      return `    <rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(0, w - 1.5).toFixed(1)}" height="${barH}" fill="${t.seg[idx % t.seg.length]}"/>`;
    })
    .join('\n');

  const legend = langs
    .map((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const lx = col === 0 ? 24 : 300;
      const ly = 140 + row * 26;
      const color = t.seg[idx % t.seg.length];
      return `  <circle cx="${lx + 5}" cy="${ly - 4}" r="4" fill="${color}"/>
  <text x="${lx + 17}" y="${ly}" fill="${t.fg}" font-family="${MONO}" font-size="12.5" font-weight="600">${esc(item.name)}</text>
  <text x="${lx + 256}" y="${ly}" text-anchor="end" fill="${t.muted}" font-family="${MONO}" font-size="12">${item.pct.toFixed(1)}%</text>`;
    })
    .join('\n');

  const body = [
    line(
      24,
      74,
      13,
      [
        ['$ ', 'muted'],
        ['gh ', 'fg'],
        ['stats --public', 'fg2'],
        ['   →  ', 'comment'],
        [`${repoCount} repos`, 'accent', { bold: true }],
        [' · ', 'muted'],
        [`${stars} ★`, 'ok', { bold: true }],
      ],
      t,
    ),
    `  <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="5" fill="${t.track}"/>`,
    `  <g clip-path="url(#bar-clip-${mode})">\n${segments}\n  </g>`,
    legend,
    `  <line x1="24" y1="184" x2="556" y2="184" stroke="${t.border}" stroke-opacity="0.6"/>`,
    line(24, 205, 11, [['# industry work lives in private repos · synced via GitHub API', 'comment']], t),
  ].join('\n');

  const defs = `    <clipPath id="bar-clip-${mode}"><rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="5"/></clipPath>`;

  return frame({
    id: `telemetry-${mode}`,
    w: 580,
    h: 224,
    title: 'telemetry.log',
    right: 'public repos',
    label: 'Open-Source Codebase Distribution',
    t,
    body,
    defs,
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
    `Generated stack & telemetry SVGs (${repoCount} public repos, ${stars} stars):`,
    langs.map((l) => `${l.name} ${l.pct}%`).join(', '),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
