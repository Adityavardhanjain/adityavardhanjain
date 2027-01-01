export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'pipe' }
  | { type: 'bold'; children: InlineNode[] }
  | { type: 'italic'; children: InlineNode[] }
  | { type: 'underline'; children: InlineNode[] }
  | { type: 'link'; url: string; children: InlineNode[] };

export type SectionBlock =
  | {
      type: 'role';
      title: InlineNode[];
      dates: InlineNode[];
      org: InlineNode[];
      location: InlineNode[];
    }
  | {
      type: 'project';
      heading: InlineNode[];
      dates: InlineNode[];
    }
  | {
      type: 'list';
      items: InlineNode[][];
    }
  | {
      type: 'paragraph';
      content: InlineNode[];
    };

export interface ResumeSection {
  title: string;
  blocks: SectionBlock[];
}

export interface ParsedResume {
  name: string;
  contactRows: InlineNode[][][]; // rows -> items separated by $|$ -> inline nodes
  sections: ResumeSection[];
  rawTex: string;
}

/** Strip unescaped % comments line-by-line while preserving \% */
function stripComments(tex: string): string {
  return tex
    .split('\n')
    .map((line) => {
      let i = 0;
      while (i < line.length) {
        if (line[i] === '%' && (i === 0 || line[i - 1] !== '\\')) {
          return line.slice(0, i);
        }
        i++;
      }
      return line;
    })
    .join('\n');
}

/** Read a balanced `{...}` group starting at `start` (which points at `{` or whitespace before `{`). */
function readBraceGroup(src: string, start: number): { content: string; next: number } | null {
  let i = start;
  while (i < src.length && /\s/.test(src[i])) i++;
  if (src[i] !== '{') return null;
  let depth = 0;
  const contentStart = i + 1;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return { content: src.slice(contentStart, i), next: i + 1 };
      }
    }
    i++;
  }
  return { content: src.slice(contentStart), next: src.length };
}

function unescapeText(raw: string): string {
  return raw
    .replace(/\\&/g, '&')
    .replace(/\\%/g, '%')
    .replace(/\\\$/g, '$')
    .replace(/\\_/g, '_')
    .replace(/\\#/g, '#')
    .replace(/``/g, '“')
    .replace(/''/g, '”')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/~/g, '\u00A0')
    .replace(/\s+/g, ' ');
}

export function parseInline(src: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let buf = '';
  let i = 0;

  const flush = () => {
    if (!buf) return;
    const cleaned = unescapeText(buf);
    if (cleaned) nodes.push({ type: 'text', value: cleaned });
    buf = '';
  };

  while (i < src.length) {
    // Handle $|$ vertical pipe separator
    if (src.startsWith('$|$', i)) {
      flush();
      nodes.push({ type: 'pipe' });
      i += 3;
      continue;
    }

    // Handle braced declarations like {\LARGE\bfseries Name}
    if (src[i] === '{') {
      const grp = readBraceGroup(src, i);
      if (grp) {
        flush();
        const inner = grp.content
          .replace(/^\\(?:LARGE|Large|large|footnotesize|small)\b\s*/g, '')
          .trim();
        if (inner.startsWith('\\bfseries')) {
          nodes.push({
            type: 'bold',
            children: parseInline(inner.replace(/^\\bfseries\b\s*/, '')),
          });
        } else if (inner.startsWith('\\itshape')) {
          nodes.push({
            type: 'italic',
            children: parseInline(inner.replace(/^\\itshape\b\s*/, '')),
          });
        } else {
          nodes.push(...parseInline(inner));
        }
        i = grp.next;
        continue;
      }
    }

    if (src[i] === '\\') {
      // Escaped special symbol (\&, \%, \$, \_, \#)
      if ('&%$_#'.includes(src[i + 1] || '')) {
        buf += src.slice(i, i + 2);
        i += 2;
        continue;
      }

      // Command name
      const cmdMatch = src.slice(i).match(/^\\([a-zA-Z]+)/);
      if (cmdMatch) {
        const cmd = cmdMatch[1];
        const afterCmd = i + cmd.length + 1;

        if (cmd === 'textbf') {
          const arg = readBraceGroup(src, afterCmd);
          if (arg) {
            flush();
            nodes.push({ type: 'bold', children: parseInline(arg.content) });
            i = arg.next;
            continue;
          }
        } else if (cmd === 'textit' || cmd === 'emph') {
          const arg = readBraceGroup(src, afterCmd);
          if (arg) {
            flush();
            nodes.push({ type: 'italic', children: parseInline(arg.content) });
            i = arg.next;
            continue;
          }
        } else if (cmd === 'underline') {
          const arg = readBraceGroup(src, afterCmd);
          if (arg) {
            flush();
            nodes.push({ type: 'underline', children: parseInline(arg.content) });
            i = arg.next;
            continue;
          }
        } else if (cmd === 'href' || cmd === 'weblink') {
          const arg1 = readBraceGroup(src, afterCmd);
          const arg2 = arg1 ? readBraceGroup(src, arg1.next) : null;
          if (arg1 && arg2) {
            flush();
            nodes.push({
              type: 'link',
              url: arg1.content.trim(),
              children: parseInline(arg2.content),
            });
            i = arg2.next;
            continue;
          }
        } else if (cmd === 'textcolor') {
          const arg1 = readBraceGroup(src, afterCmd);
          const arg2 = arg1 ? readBraceGroup(src, arg1.next) : null;
          if (arg1 && arg2) {
            flush();
            nodes.push(...parseInline(arg2.content));
            i = arg2.next;
            continue;
          }
        } else if (cmd === 'vspace' || cmd === 'addvspace' || cmd === 'hspace') {
          const arg = readBraceGroup(src, afterCmd);
          i = arg ? arg.next : afterCmd;
          continue;
        } else if (
          cmd === 'footnotesize' ||
          cmd === 'small' ||
          cmd === 'large' ||
          cmd === 'Large' ||
          cmd === 'LARGE' ||
          cmd === 'entrygap' ||
          cmd === 'hfill'
        ) {
          i = afterCmd;
          while (i < src.length && src[i] === ' ') i++;
          continue;
        }
      }
    }

    buf += src[i];
    i++;
  }

  flush();
  return nodes;
}

function inlineToPlainText(nodes: InlineNode[]): string {
  return nodes
    .map((n) => {
      if (n.type === 'text') return n.value;
      if (n.type === 'pipe') return ' | ';
      return inlineToPlainText(n.children);
    })
    .join('')
    .trim();
}

function parseSectionBody(body: string): SectionBlock[] {
  const blocks: SectionBlock[] = [];
  let i = 0;

  while (i < body.length) {
    // Skip whitespace & formatting spacing macros
    const ws = body.slice(i).match(/^(?:\s|\\entrygap\b|\\par\b)+/);
    if (ws) {
      i += ws[0].length;
      if (i >= body.length) break;
    }

    if (body.startsWith('\\vspace', i) || body.startsWith('\\addvspace', i)) {
      const cmdEnd = i + (body.startsWith('\\vspace', i) ? 7 : 10);
      const grp = readBraceGroup(body, cmdEnd);
      i = grp ? grp.next : cmdEnd;
      continue;
    }

    // \role{1}{2}{3}{4}
    if (body.startsWith('\\role', i) && !/[a-zA-Z]/.test(body[i + 5] || '')) {
      const a1 = readBraceGroup(body, i + 5);
      const a2 = a1 ? readBraceGroup(body, a1.next) : null;
      const a3 = a2 ? readBraceGroup(body, a2.next) : null;
      const a4 = a3 ? readBraceGroup(body, a3.next) : null;
      if (a1 && a2 && a3 && a4) {
        blocks.push({
          type: 'role',
          title: parseInline(a1.content.trim()),
          dates: parseInline(a2.content.trim()),
          org: parseInline(a3.content.trim()),
          location: parseInline(a4.content.trim()),
        });
        i = a4.next;
        continue;
      }
    }

    // \project{1}{2}
    if (body.startsWith('\\project', i) && !/[a-zA-Z]/.test(body[i + 8] || '')) {
      const a1 = readBraceGroup(body, i + 8);
      const a2 = a1 ? readBraceGroup(body, a1.next) : null;
      if (a1 && a2) {
        blocks.push({
          type: 'project',
          heading: parseInline(a1.content.trim()),
          dates: parseInline(a2.content.trim()),
        });
        i = a2.next;
        continue;
      }
    }

    // \begin{itemize} ... \end{itemize}
    if (body.startsWith('\\begin{itemize}', i)) {
      const endIdx = body.indexOf('\\end{itemize}', i);
      const listContent =
        endIdx >= 0 ? body.slice(i + '\\begin{itemize}'.length, endIdx) : body.slice(i + 15);
      const rawItems = listContent
        .split(/\\item\b/)
        .map((s) => s.trim())
        .filter(Boolean);
      blocks.push({
        type: 'list',
        items: rawItems.map((item) => parseInline(item)),
      });
      i = endIdx >= 0 ? endIdx + '\\end{itemize}'.length : body.length;
      continue;
    }

    // Plain paragraph up to next \par, \entrygap, \role, \project, \begin{itemize}, or blank line
    const rest = body.slice(i);
    const stopMatch = rest.match(
      /(?:\\par\b|\\entrygap\b|\\role\b|\\project\b|\\begin\{itemize\}|\n\s*\n)/,
    );
    const chunk = (stopMatch && stopMatch.index !== undefined ? rest.slice(0, stopMatch.index) : rest).trim();
    if (chunk) {
      blocks.push({
        type: 'paragraph',
        content: parseInline(chunk),
      });
    }
    if (stopMatch && stopMatch.index !== undefined) {
      i += Math.max(1, stopMatch.index);
    } else {
      break;
    }
  }

  return blocks;
}

export function parseResumeTex(rawTex: string): ParsedResume {
  const cleaned = stripComments(rawTex);
  const docStart = cleaned.indexOf('\\begin{document}');
  const docEnd = cleaned.indexOf('\\end{document}');
  const doc =
    docStart >= 0
      ? cleaned.slice(docStart + '\\begin{document}'.length, docEnd >= 0 ? docEnd : undefined)
      : cleaned;

  let name = 'Adityavardhan Jain';
  const contactRows: InlineNode[][][] = [];
  let afterHeader = doc;

  const centerStart = doc.indexOf('\\begin{center}');
  const centerEnd = doc.indexOf('\\end{center}');
  if (centerStart >= 0 && centerEnd > centerStart) {
    const centerBody = doc.slice(centerStart + '\\begin{center}'.length, centerEnd).trim();
    afterHeader = doc.slice(centerEnd + '\\end{center}'.length);

    // Split center block by LaTeX row breaks \\[4pt], \\[2pt], or \\
    const lines = centerBody
      .split(/\\\\(?:\s*\[[^\]]*\])?/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length > 0) {
      name = inlineToPlainText(parseInline(lines[0])) || name;
      for (const row of lines.slice(1)) {
        const parts = row
          .split('$|$')
          .map((p) => parseInline(p.trim()))
          .filter((nodes) => nodes.length > 0);
        if (parts.length > 0) contactRows.push(parts);
      }
    }
  }

  // Parse \section{...} blocks
  const sections: ResumeSection[] = [];
  const secRegex = /\\section\{([^}]*)\}/g;
  const matches = [...afterHeader.matchAll(secRegex)];

  for (let idx = 0; idx < matches.length; idx++) {
    const m = matches[idx];
    const secTitle = unescapeText(m[1]).trim();
    const startPos = (m.index ?? 0) + m[0].length;
    const endPos = idx + 1 < matches.length ? (matches[idx + 1].index ?? afterHeader.length) : afterHeader.length;
    const secBody = afterHeader.slice(startPos, endPos).trim();
    sections.push({
      title: secTitle,
      blocks: parseSectionBody(secBody),
    });
  }

  return {
    name,
    contactRows,
    sections,
    rawTex,
  };
}
