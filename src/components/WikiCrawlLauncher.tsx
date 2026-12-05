'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Network } from 'lucide-react';

interface WikiCrawlLauncherProps {
  liveUrl: string;
  githubUrl: string;
}

export default function WikiCrawlLauncher({
  liveUrl,
  githubUrl,
}: WikiCrawlLauncherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div className="wikicrawl-launcher" ref={containerRef}>
      <button
        type="button"
        className={`wikicrawl-launcher__trigger${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="WikiCrawl live project links"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="wikicrawl-launcher__icon" aria-hidden="true">
          <Network size={14} />
        </span>
        <span className="wikicrawl-launcher__label">WikiCrawl</span>
        <ChevronDown size={13} className="wikicrawl-launcher__chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="wikicrawl-launcher__menu" role="menu">
          <span>FLAGSHIP · WIKICRAWL</span>
          <a href={liveUrl} target="_blank" rel="noreferrer" role="menuitem" onClick={() => setOpen(false)}>
            Open live product <ArrowUpRight size={14} />
          </a>
          <a href={githubUrl} target="_blank" rel="noreferrer" role="menuitem" onClick={() => setOpen(false)}>
            View GitHub source <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </div>
  );
}
