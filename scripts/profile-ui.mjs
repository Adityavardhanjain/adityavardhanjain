// Shared "editor window" design system for the GitHub profile README assets.
// Deliberately GitHub-native (neutral greys, one blue accent, monospace) so the
// profile reads as part of GitHub instead of a copy of the portfolio site.

export const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";

export const THEMES = {
  light: {
    bg: '#ffffff',
    bar: '#f6f8fa',
    border: '#d0d7de',
    dot: '#d0d7de',
    fg: '#1f2328',
    fg2: '#424a53',
    muted: '#656d76',
    comment: '#6e7781',
    key: '#0550ae',
    accent: '#0969da',
    ok: '#1a7f37',
    track: '#eaeef2',
    seg: ['#0969da', '#1f2328', '#8250df', '#8c959f'],
  },
  dark: {
    bg: '#0d1117',
    bar: '#161b22',
    border: '#30363d',
    dot: '#30363d',
    fg: '#e6edf3',
    fg2: '#c9d1d9',
    muted: '#8b949e',
    comment: '#6e7681',
    key: '#79c0ff',
    accent: '#58a6ff',
    ok: '#3fb950',
    track: '#21262d',
    seg: ['#58a6ff', '#e6edf3', '#bc8cff', '#6e7681'],
  },
};

export function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** One line of text made of [text, colorKey, {bold}] tokens. */
export function line(x, y, size, tokens, t, extra = '') {
  const spans = tokens
    .map(([text, color = 'fg', opts = {}]) => {
      const weight = opts.bold ? ' font-weight="700"' : '';
      const cls = opts.cls ? ` class="${opts.cls}"` : '';
      return `<tspan fill="${t[color] || color}"${weight}${cls}>${esc(text)}</tspan>`;
    })
    .join('');
  return `  <text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" xml:space="preserve"${extra}>${spans}</text>`;
}

export function gutter(x, y, n, t) {
  return `  <text x="${x}" y="${y}" text-anchor="end" fill="${t.comment}" fill-opacity="0.7" font-family="${MONO}" font-size="11">${n}</text>`;
}

/** Window chrome: traffic-light dots, file name, optional right-hand label. */
export function frame({ id, w, h, title, right = '', label, t, body, defs = '' }) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}">
  <defs>
    <clipPath id="clip-${id}"><rect width="${w}" height="${h}" rx="9"/></clipPath>
${defs}
  </defs>
  <g clip-path="url(#clip-${id})">
    <rect width="${w}" height="${h}" fill="${t.bg}"/>
    <rect width="${w}" height="38" fill="${t.bar}"/>
    <line x1="0" y1="38.5" x2="${w}" y2="38.5" stroke="${t.border}"/>
    <circle cx="20" cy="19" r="4.5" fill="${t.dot}"/>
    <circle cx="37" cy="19" r="4.5" fill="${t.dot}"/>
    <circle cx="54" cy="19" r="4.5" fill="${t.dot}"/>
    <text x="76" y="23" fill="${t.muted}" font-family="${MONO}" font-size="12">${esc(title)}</text>
${right ? `    <text x="${w - 16}" y="23" text-anchor="end" fill="${t.comment}" font-family="${MONO}" font-size="11.5">${esc(right)}</text>` : ''}
${body}
  </g>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="8.5" stroke="${t.border}"/>
</svg>
`;
}
