'use client';

import { useState } from 'react';
import { ArrowUpRight, Lock, MousePointerClick, Network } from 'lucide-react';

interface WikiCrawlPreviewProps {
  liveUrl: string;
}

export default function WikiCrawlPreview({ liveUrl }: WikiCrawlPreviewProps) {
  const [interactive, setInteractive] = useState(false);

  return (
    <div className="wikicrawl-visual">
      <div className="wikicrawl-preview-label">
        <span className="wikicrawl-launcher__icon" aria-hidden="true">
          <Network size={14} />
        </span>
        <span>LIVE PRODUCT PREVIEW</span>
        <button
          type="button"
          className={`wikicrawl-interact-toggle${interactive ? ' is-active' : ''}`}
          onClick={() => setInteractive((current) => !current)}
        >
          {interactive ? (
            <>
              <Lock size={12} aria-hidden="true" /> Lock scroll
            </>
          ) : (
            <>
              <MousePointerClick size={12} aria-hidden="true" /> Interact live
            </>
          )}
        </button>
        <a href={liveUrl} target="_blank" rel="noreferrer">
          Open full site <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="wikicrawl-iframe-shell">
        <iframe
          className={`wikicrawl-iframe${interactive ? ' is-interactive' : ''}`}
          src="https://wiki-crawl.vercel.app/?seed=Artificial+intelligence&depth=2&nodes=150"
          title="Interactive WikiCrawl preview showing an explored Wikipedia knowledge graph"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
        {!interactive && (
          <button
            type="button"
            className="wikicrawl-iframe-guard"
            onClick={() => setInteractive(true)}
            aria-label="Enable live interaction inside WikiCrawl preview"
          >
            <span className="wikicrawl-iframe-guard__pill">
              <MousePointerClick size={14} aria-hidden="true" />
              Click to explore live graph
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
