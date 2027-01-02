// Ultra-minimal dark Cyberpunk SVG primitives for GitHub profile README assets.
// Deep obsidian surface, crisp 45-degree chamfer, razor-thin neon yellow/crimson/cyan accents.

export const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
export const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";

export const DARK = {
  bg: '#090b10',
  border: '#1c2233',
  grid: '#151a27',
  yellow: '#fcee09',
  red: '#ff1f4b',
  cyan: '#00d4ff',
  fg: '#f3f6fc',
  fg2: '#9aa6be',
  muted: '#5d6880',
  seg: ['#fcee09', '#00d4ff', '#ff1f4b', '#5d6880'],
};

export const THEMES = {
  dark: DARK,
  light: DARK,
};

export function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 45-degree chamfered corner path (bottom-right cut only for quiet geometric edge). */
export function chamferPath(w, h, cut = 12, pad = 0.75) {
  const x0 = pad;
  const y0 = pad;
  const x1 = w - pad;
  const y1 = h - pad;
  return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1 - cut} L ${x1 - cut} ${y1} L ${x0} ${y1} Z`;
}

/** Minimal dark obsidian plate with a subtle 2.5px left accent bar and bottom-right chamfer. */
export function minimalPlate({ id, w, h, label, accent = DARK.yellow, t = DARK, body, defs = '', cut = 12 }) {
  const clipD = chamferPath(w, h, cut, 0);
  const borderD = chamferPath(w, h, cut, 0.75);

  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label)}">
  <defs>
    <clipPath id="clip-${id}"><path d="${clipD}"/></clipPath>
${defs}
  </defs>
  <g clip-path="url(#clip-${id})">
    <rect width="${w}" height="${h}" fill="${t.bg}"/>
    <rect x="0" y="0" width="2.5" height="${h}" fill="${accent}"/>
    <path d="M ${w - cut - 8} ${h - 1.5} L ${w - cut} ${h - 1.5} L ${w - 1.5} ${h - cut} L ${w - 1.5} ${h - cut - 8}" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.7" fill="none"/>
${body}
  </g>
  <path d="${borderD}" stroke="${t.border}" stroke-width="1.15" fill="none"/>
</svg>
`;
}
