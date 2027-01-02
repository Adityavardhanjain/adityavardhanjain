// Minimal dark Cyberpunk HUD design system for GitHub profile README assets.
// Deep obsidian base, sharp chamfered corners, restrained yellow/crimson/cyan accents.

export const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
export const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

export const DARK = {
  bg: '#0a0d14',
  headerBg: '#0f131d',
  border: '#1e2536',
  grid: '#171d2b',
  yellow: '#fcee09',
  yellowInk: '#0a0d14',
  red: '#ff1f4b',
  cyan: '#00d4ff',
  fg: '#f2f5fa',
  fg2: '#a4b0c6',
  muted: '#64708a',
  seg: ['#fcee09', '#00d4ff', '#ff1f4b', '#5a6680'],
};

// Keep light/dark keys so any existing script consumers still write cleanly, both dark-first.
export const THEMES = {
  dark: DARK,
  light: DARK,
};

export function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Clean 45-degree chamfered corner path (top-left & bottom-right). */
export function chamferPath(w, h, cut = 14, pad = 0.75) {
  const x0 = pad;
  const y0 = pad;
  const x1 = w - pad;
  const y1 = h - pad;
  return `M ${x0 + cut} ${y0} L ${x1} ${y0} L ${x1} ${y1 - cut} L ${x1 - cut} ${y1} L ${x0} ${y1} L ${x0} ${y0 + cut} Z`;
}

/** Minimal dark Cyberpunk HUD frame: chamfered corners, sleek header bar, single subtle corner notch. */
export function hudFrame({ id, w, h, tag, right = '', label, t = DARK, body, defs = '', cut = 14 }) {
  const clipD = chamferPath(w, h, cut, 0);
  const borderD = chamferPath(w, h, cut, 0.75);
  const barH = 34;

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}">
  <defs>
    <clipPath id="clip-${id}"><path d="${clipD}"/></clipPath>
${defs}
  </defs>
  <g clip-path="url(#clip-${id})">
    <rect width="${w}" height="${h}" fill="${t.bg}"/>

    <!-- Sleek dark header rail -->
    <rect width="${w}" height="${barH}" fill="${t.headerBg}"/>
    <rect x="0" y="0" width="6" height="${barH}" fill="${t.yellow}"/>
    <rect x="6" y="0" width="3" height="${barH}" fill="${t.red}"/>
    <line x1="0" y1="${barH}" x2="${w}" y2="${barH}" stroke="${t.border}" stroke-width="1"/>

    <!-- Header labels -->
    <text x="22" y="21.5" fill="${t.yellow}" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="1.2">${esc(tag)}</text>
${right ? `    <text x="${w - 20}" y="21.5" text-anchor="end" fill="${t.muted}" font-family="${MONO}" font-size="10.5" font-weight="600" letter-spacing="0.8">${esc(right)}</text>` : ''}

    <!-- Minimal bottom-right chamfer tick -->
    <path d="M ${w - cut - 10} ${h - 2} L ${w - cut} ${h - 2} L ${w - 2} ${h - cut} L ${w - 2} ${h - cut - 10}" stroke="${t.yellow}" stroke-width="1.6" stroke-opacity="0.85" fill="none"/>

${body}
  </g>
  <path d="${borderD}" stroke="${t.border}" stroke-width="1.25" fill="none"/>
</svg>
`;
}
