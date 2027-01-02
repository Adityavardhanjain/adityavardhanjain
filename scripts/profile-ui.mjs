// Cyberpunk HUD / Night City graphic design system for GitHub profile README assets.
// Palette inspired by high-contrast neon yellow, crimson glitch blocks, electric cyan, and void ink.

export const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
export const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

export const THEMES = {
  dark: {
    bg: '#090b10',
    panel: '#10141f',
    headerBg: '#121622',
    border: '#242c40',
    borderHi: '#fcee09',
    yellow: '#fcee09',
    yellowInk: '#090b10',
    red: '#ff1f4b',
    cyan: '#00d4ff',
    fg: '#f4f6fb',
    fg2: '#b6c0d4',
    muted: '#6e7a96',
    grid: '#1d2436',
    scanOpacity: '0.06',
    seg: ['#fcee09', '#00d4ff', '#ff1f4b', '#6e7a96'],
  },
  light: {
    bg: '#f7f4e9',
    panel: '#ffffff',
    headerBg: '#11131a',
    border: '#11131a',
    borderHi: '#11131a',
    yellow: '#fcee09',
    yellowInk: '#090b10',
    red: '#e61942',
    cyan: '#0082c8',
    fg: '#0d1017',
    fg2: '#2d3446',
    muted: '#5c657a',
    grid: '#ded8c5',
    scanOpacity: '0.035',
    seg: ['#e61942', '#0082c8', '#11131a', '#7a8399'],
  },
};

export function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Chamfered 45-degree HUD polygon path (top-left & bottom-right cut). */
export function chamferPath(w, h, cut = 18, pad = 0.75) {
  const x0 = pad;
  const y0 = pad;
  const x1 = w - pad;
  const y1 = h - pad;
  return `M ${x0 + cut} ${y0} L ${x1} ${y0} L ${x1} ${y1 - cut} L ${x1 - cut} ${y1} L ${x0} ${y1} L ${x0} ${y0 + cut} Z`;
}

/** Glitch block cluster along the right edge, echoing the crimson/yellow/cyan reference art. */
export function glitchCluster(w, h, t, variant = 0) {
  const shift = (variant % 3) * 14;
  return `  <g opacity="0.92">
    <rect x="${w - 18}" y="${50 + shift}" width="18" height="36" fill="${t.red}"/>
    <rect x="${w - 30}" y="${58 + shift}" width="12" height="6" fill="${t.red}" opacity="0.85"/>
    <rect x="${w - 10}" y="${92 + shift}" width="10" height="18" fill="${t.yellow}"/>
    <rect x="${w - 22}" y="${116 + shift}" width="22" height="3" fill="${t.cyan}"/>
    <rect x="${w - 8}" y="${h - 62}" width="8" height="22" fill="${t.red}" opacity="0.7"/>
    <line x1="${w - 34}" y1="38" x2="${w - 34}" y2="${h - 24}" stroke="${t.red}" stroke-opacity="0.22" stroke-width="1"/>
  </g>`;
}

/** Cyberpunk HUD frame with chamfered corners, scanlines, high-contrast header strip & targeting ticks. */
export function hudFrame({ id, w, h, tag, right = '', label, t, body, defs = '', cut = 16, glitch = '' }) {
  const clipD = chamferPath(w, h, cut, 0);
  const borderD = chamferPath(w, h, cut, 0.75);
  const barH = 34;

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}">
  <defs>
    <clipPath id="clip-${id}"><path d="${clipD}"/></clipPath>
    <pattern id="scan-${id}" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="1" fill="#000000" fill-opacity="${t.scanOpacity}"/>
    </pattern>
${defs}
  </defs>
  <g clip-path="url(#clip-${id})">
    <rect width="${w}" height="${h}" fill="${t.bg}"/>
    <rect width="${w}" height="${h}" fill="url(#scan-${id})"/>

    <!-- Top tactical header bar -->
    <rect width="${w}" height="${barH}" fill="${t.headerBg}"/>
    <rect x="0" y="0" width="8" height="${barH}" fill="${t.yellow}"/>
    <rect x="8" y="0" width="4" height="${barH}" fill="${t.red}"/>
    <line x1="0" y1="${barH}" x2="${w}" y2="${barH}" stroke="${t.yellow}" stroke-width="1.5"/>

    <!-- Header tag & right-side readout -->
    <text x="24" y="21.5" fill="${t.yellow}" font-family="${MONO}" font-size="11.5" font-weight="700" letter-spacing="1.2">${esc(tag)}</text>
${right ? `    <text x="${w - 18}" y="21.5" text-anchor="end" fill="#00d4ff" font-family="${MONO}" font-size="11" font-weight="600" letter-spacing="0.8">${esc(right)}</text>` : ''}

    <!-- Subtle bottom-left targeting bracket -->
    <path d="M 14 ${h - 14} L 14 ${h - 24} M 14 ${h - 14} L 24 ${h - 14}" stroke="${t.cyan}" stroke-width="1.4" stroke-opacity="0.7"/>
    <!-- Bottom-right yellow chamfer accent -->
    <path d="M ${w - cut - 14} ${h - 3} L ${w - cut} ${h - 3} L ${w - 3} ${h - cut} L ${w - 3} ${h - cut - 14}" stroke="${t.yellow}" stroke-width="2" fill="none"/>

${glitch}
${body}
  </g>
  <path d="${borderD}" stroke="${t.border}" stroke-width="1.5" fill="none"/>
</svg>
`;
}
