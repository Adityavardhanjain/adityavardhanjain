'use client';

import { useEffect, useState } from 'react';

const SEED_TOPICS = [
  'Artificial intelligence',
  'Brain–computer interface',
  'Computer vision',
  'Space exploration',
] as const;

type Seed = (typeof SEED_TOPICS)[number];

export default function WikiCrawlFrame() {
  const [seed, setSeed] = useState<Seed>(SEED_TOPICS[0]);
  const [interactive, setInteractive] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const iframeUrl = `https://wiki-crawl.vercel.app/?seed=${encodeURIComponent(seed)}&depth=2&nodes=150`;

  useEffect(() => {
    if (!interactive) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setInteractive(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [interactive]);

  const chooseSeed = (next: Seed) => {
    if (next === seed) return;
    setLoaded(false);
    setInteractive(false);
    setSeed(next);
  };

  const statusText = !loaded
    ? 'Loading…'
    : interactive
      ? 'Exploring — press Esc to lock'
      : 'Live · scroll locked';

  return (
    <div className="embed-frame">
      <div className="embed-bar">
        <div className="embed-title">
          <span className="embed-status" aria-live="polite">
            {statusText}
          </span>
          <code className="embed-host">wiki-crawl.vercel.app</code>
        </div>

        <div className="embed-controls">
          <button
            type="button"
            className="embed-toggle"
            aria-pressed={interactive}
            onClick={() => setInteractive((current) => !current)}
          >
            {interactive ? 'Lock scroll' : 'Explore graph'}
          </button>
          <button
            type="button"
            className="embed-toggle"
            aria-pressed={expanded}
            onClick={() => setExpanded((current) => !current)}
          >
            {expanded ? 'Shrink' : 'Expand'}
          </button>
          <a href={iframeUrl} target="_blank" rel="noreferrer">
            Open full site
          </a>
        </div>
      </div>

      <div className="embed-seeds" role="group" aria-label="Choose a starting topic">
        <span className="embed-seeds__label">Start from:</span>
        <div className="embed-seeds__list">
          {SEED_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className="embed-seed"
              aria-pressed={seed === topic}
              onClick={() => chooseSeed(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className={`embed-viewport${expanded ? ' is-expanded' : ''}`}>
        <iframe
          key={seed}
          className={`embed-iframe${interactive ? ' is-interactive' : ''}`}
          src={iframeUrl}
          title={`Interactive WikiCrawl graph starting from ${seed}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          onLoad={() => setLoaded(true)}
        />

        <button
          type="button"
          className={`embed-guard${interactive || !loaded ? ' is-hidden' : ''}`}
          onClick={() => setInteractive(true)}
          tabIndex={interactive || !loaded ? -1 : 0}
          aria-label={`Unlock pan and zoom in the ${seed} graph`}
        >
          <span>Click to explore graph</span>
        </button>

        <div className={`embed-loading${loaded ? ' is-hidden' : ''}`} aria-hidden={loaded}>
          Crawling Wikipedia from &ldquo;{seed}&rdquo;…
        </div>
      </div>
    </div>
  );
}
