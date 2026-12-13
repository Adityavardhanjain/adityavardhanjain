'use client';

import { useState } from 'react';

export default function WikiCrawlFrame() {
  const [interactive, setInteractive] = useState(false);

  return (
    <div className="embed-frame">
      <div className="embed-bar">
        <span>Live WikiCrawl window (seed: Artificial intelligence)</span>
        <div className="embed-controls">
          <button
            type="button"
            className="embed-toggle"
            onClick={() => setInteractive((current) => !current)}
          >
            {interactive ? 'Lock scroll' : 'Interact with graph'}
          </button>
          <a href="https://wiki-crawl.vercel.app" target="_blank" rel="noreferrer">
            Open full site
          </a>
        </div>
      </div>
      <div className="embed-viewport">
        <iframe
          className={`embed-iframe${interactive ? ' is-interactive' : ''}`}
          src="https://wiki-crawl.vercel.app/?seed=Artificial+intelligence&depth=2&nodes=150"
          title="Interactive WikiCrawl graph starting from Artificial intelligence"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
        {!interactive && (
          <button
            type="button"
            className="embed-guard"
            onClick={() => setInteractive(true)}
            aria-label="Enable interaction inside the embedded WikiCrawl window"
          >
            <span>Click to explore graph</span>
          </button>
        )}
      </div>
    </div>
  );
}
