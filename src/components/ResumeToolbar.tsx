'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ResumeToolbar({ rawTex }: { rawTex: string }) {
  const [showTex, setShowTex] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyTex = async () => {
    try {
      await navigator.clipboard.writeText(rawTex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="resume-chrome no-print">
      <div className="resume-toolbar">
        <div className="resume-toolbar__left">
          <Link href="/" className="resume-back">
            ← Portfolio
          </Link>
          <span className="resume-badge">Compiled from resume/main.tex · 1 Page</span>
        </div>

        <div className="resume-toolbar__actions">
          <button
            type="button"
            className="neural-btn"
            aria-pressed={showTex}
            onClick={() => setShowTex((v) => !v)}
          >
            {showTex ? 'Hide .tex' : 'View .tex'}
          </button>
          <button type="button" className="neural-btn" onClick={() => window.print()}>
            Print
          </button>
          <a
            className="neural-btn neural-btn--accent"
            href="/Adityavardhan_Jain.pdf"
            download="Adityavardhan_Jain_Resume.pdf"
          >
            Download PDF ↓
          </a>
        </div>
      </div>

      {showTex && (
        <div className="resume-tex-drawer">
          <div className="resume-tex-drawer__bar">
            <code>resume/main.tex</code>
            <button type="button" className="neural-btn" onClick={copyTex}>
              {copied ? 'Copied ✓' : 'Copy LaTeX'}
            </button>
          </div>
          <pre className="resume-tex-drawer__code">
            <code>{rawTex}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
