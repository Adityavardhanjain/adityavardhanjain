'use client';

import { useEffect, useState } from 'react';

const SEED_TOPICS = [
  'Artificial intelligence',
  'Brain–computer interface',
  'Computer vision',
  'Space exploration',
] as const;

type Seed = (typeof SEED_TOPICS)[number];

interface GraphPreview {
  center: string;
  nodes: { label: string; x: number; y: number; hop: 1 | 2 }[];
  edges: [number, number][]; // -1 = center
  stats: string;
}

const PREVIEWS: Record<Seed, GraphPreview> = {
  'Artificial intelligence': {
    center: 'Artificial intelligence',
    stats: 'Depth 2 · 150 cached nodes · 30+ GitHub stars',
    nodes: [
      { label: 'Machine learning', x: 250, y: 112, hop: 1 },
      { label: 'Neural network', x: 615, y: 108, hop: 1 },
      { label: 'Natural language', x: 230, y: 266, hop: 1 },
      { label: 'Robotics', x: 625, y: 262, hop: 1 },
      { label: 'Deep learning', x: 430, y: 66, hop: 2 },
      { label: 'Transformer', x: 750, y: 175, hop: 2 },
      { label: 'Turing test', x: 115, y: 186, hop: 2 },
      { label: 'Reinforcement', x: 430, y: 314, hop: 2 },
    ],
    edges: [
      [-1, 0],
      [-1, 1],
      [-1, 2],
      [-1, 3],
      [0, 4],
      [1, 4],
      [1, 5],
      [0, 6],
      [2, 6],
      [2, 7],
      [3, 7],
      [3, 5],
    ],
  },
  'Brain–computer interface': {
    center: 'Brain–computer interface',
    stats: 'Depth 2 · 150 cached nodes · Multi-hop traversal',
    nodes: [
      { label: 'EEG', x: 245, y: 112, hop: 1 },
      { label: 'Neuroprosthetics', x: 625, y: 112, hop: 1 },
      { label: 'Signal processing', x: 235, y: 266, hop: 1 },
      { label: 'Motor cortex', x: 620, y: 266, hop: 1 },
      { label: 'OpenBCI', x: 430, y: 66, hop: 2 },
      { label: 'Neuralink', x: 750, y: 185, hop: 2 },
      { label: 'P300 wave', x: 115, y: 186, hop: 2 },
      { label: 'Neuroscience', x: 430, y: 314, hop: 2 },
    ],
    edges: [
      [-1, 0],
      [-1, 1],
      [-1, 2],
      [-1, 3],
      [0, 4],
      [0, 6],
      [2, 6],
      [1, 5],
      [3, 5],
      [1, 4],
      [2, 7],
      [3, 7],
    ],
  },
  'Computer vision': {
    center: 'Computer vision',
    stats: 'Depth 2 · 150 cached nodes · Instant seed cache',
    nodes: [
      { label: 'Object detection', x: 248, y: 110, hop: 1 },
      { label: 'SLAM', x: 620, y: 112, hop: 1 },
      { label: 'OCR', x: 235, y: 266, hop: 1 },
      { label: 'OpenCV', x: 625, y: 266, hop: 1 },
      { label: 'YOLO', x: 430, y: 66, hop: 2 },
      { label: 'LiDAR', x: 748, y: 185, hop: 2 },
      { label: 'CNN', x: 115, y: 186, hop: 2 },
      { label: 'Pose estimation', x: 430, y: 314, hop: 2 },
    ],
    edges: [
      [-1, 0],
      [-1, 1],
      [-1, 2],
      [-1, 3],
      [0, 4],
      [0, 6],
      [2, 6],
      [1, 5],
      [3, 5],
      [0, 7],
      [3, 7],
      [1, 4],
    ],
  },
  'Space exploration': {
    center: 'Space exploration',
    stats: 'Depth 2 · 150 cached nodes · Bounded BFS expansion',
    nodes: [
      { label: 'Orbital mechanics', x: 245, y: 112, hop: 1 },
      { label: 'Mars rover', x: 622, y: 112, hop: 1 },
      { label: 'Telemetry', x: 238, y: 266, hop: 1 },
      { label: 'Satellites', x: 622, y: 266, hop: 1 },
      { label: 'ISRO', x: 430, y: 66, hop: 2 },
      { label: 'James Webb', x: 748, y: 185, hop: 2 },
      { label: 'Apollo program', x: 118, y: 186, hop: 2 },
      { label: 'Propulsion', x: 430, y: 314, hop: 2 },
    ],
    edges: [
      [-1, 0],
      [-1, 1],
      [-1, 2],
      [-1, 3],
      [0, 4],
      [1, 4],
      [0, 6],
      [2, 6],
      [1, 5],
      [3, 5],
      [2, 7],
      [3, 7],
    ],
  },
};

export default function WikiCrawlFrame() {
  const [seed, setSeed] = useState<Seed>(SEED_TOPICS[0]);
  const [liveMounted, setLiveMounted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const iframeUrl = `https://wiki-crawl.vercel.app/?seed=${encodeURIComponent(seed)}&depth=2&nodes=150`;
  const preview = PREVIEWS[seed];

  useEffect(() => {
    if (!liveMounted) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLiveMounted(false);
        setLoaded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [liveMounted]);

  const chooseSeed = (next: Seed) => {
    if (next === seed) return;
    setLoaded(false);
    setSeed(next);
  };

  const toggleLive = () => {
    if (liveMounted) {
      setLiveMounted(false);
      setLoaded(false);
    } else {
      setLoaded(false);
      setLiveMounted(true);
    }
  };

  const statusText = !liveMounted
    ? 'Interactive preview'
    : loaded
      ? 'Live embed · Esc to close'
      : 'Loading live app…';

  return (
    <div className={`embed-frame${liveMounted ? ' is-live' : ''}`}>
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
            aria-pressed={liveMounted}
            onClick={toggleLive}
          >
            {liveMounted ? 'Back to preview' : 'Load live embed'}
          </button>
          {liveMounted && (
            <button
              type="button"
              className="embed-toggle"
              aria-pressed={expanded}
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? 'Shrink' : 'Expand'}
            </button>
          )}
          <a href={iframeUrl} target="_blank" rel="noreferrer">
            Open full site ↗
          </a>
        </div>
      </div>

      <div className="embed-seeds" role="group" aria-label="Choose a starting topic">
        <span className="embed-seeds__label">Seed:</span>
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

      <div className={`embed-viewport${liveMounted && expanded ? ' is-expanded' : ''}`}>
        {!liveMounted ? (
          <div className="wiki-preview">
            <svg
              viewBox="0 0 860 380"
              className="wiki-preview__svg wiki-preview__svg--desktop"
              role="img"
              aria-label={`Wikipedia knowledge graph preview starting from ${preview.center}`}
            >
              {/* Subtle depth rings */}
              <circle cx="430" cy="190" r="95" fill="none" stroke="var(--border)" strokeDasharray="4 6" />
              <circle cx="430" cy="190" r="168" fill="none" stroke="var(--border)" strokeOpacity="0.6" />

              {/* Edges */}
              {preview.edges.map(([aIdx, bIdx]) => {
                const ax = aIdx === -1 ? 430 : preview.nodes[aIdx].x;
                const ay = aIdx === -1 ? 190 : preview.nodes[aIdx].y;
                const bx = bIdx === -1 ? 430 : preview.nodes[bIdx].x;
                const by = bIdx === -1 ? 190 : preview.nodes[bIdx].y;
                const isRoot = aIdx === -1 || bIdx === -1;
                return (
                  <line
                    key={`${aIdx}-${bIdx}`}
                    x1={ax}
                    y1={ay}
                    x2={bx}
                    y2={by}
                    stroke={isRoot ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeOpacity={isRoot ? 0.55 : 0.75}
                    strokeWidth={isRoot ? 1.6 : 1.1}
                  />
                );
              })}

              {/* Secondary & hop-1 nodes */}
              {preview.nodes.map((node) => (
                <g key={node.label}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.hop === 1 ? 7 : 5}
                    fill={node.hop === 1 ? 'var(--bg-card)' : 'var(--bg-elevated)'}
                    stroke={node.hop === 1 ? 'var(--accent)' : 'var(--ink-3)'}
                    strokeWidth={node.hop === 1 ? 2 : 1.5}
                  />
                  <text
                    x={node.x}
                    y={node.y - 13}
                    textAnchor="middle"
                    fill={node.hop === 1 ? 'var(--ink)' : 'var(--ink-2)'}
                    fontSize={node.hop === 1 ? '12.5' : '11.5'}
                    fontWeight={node.hop === 1 ? '600' : '500'}
                    fontFamily="var(--font-sans), system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Center seed hub */}
              <circle cx="430" cy="190" r="22" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
              <circle cx="430" cy="190" r="10" fill="var(--accent)" />
              <rect
                x="336"
                y="214"
                width="188"
                height="26"
                rx="13"
                fill="var(--bg-card)"
                stroke="var(--accent-border)"
                strokeWidth="1.2"
              />
              <text
                x="430"
                y="231"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="var(--font-sans), system-ui, sans-serif"
              >
                {preview.center}
              </text>
            </svg>

            {/* Compact phone layout: narrower canvas, larger labels, second-hop nodes as dots */}
            <svg
              viewBox="0 0 360 340"
              className="wiki-preview__svg wiki-preview__svg--mobile"
              role="img"
              aria-label={`Wikipedia knowledge graph preview starting from ${preview.center}`}
            >
              <circle cx="180" cy="176" r="72" fill="none" stroke="var(--border)" strokeDasharray="4 6" />
              <circle cx="180" cy="176" r="140" fill="none" stroke="var(--border)" strokeOpacity="0.6" />

              {preview.edges.map(([aIdx, bIdx]) => {
                const mx = (x: number) => 180 + (x - 430) * 0.5;
                const my = (y: number) => 36 + (y - 66) * 1.13;
                const ax = aIdx === -1 ? 180 : mx(preview.nodes[aIdx].x);
                const ay = aIdx === -1 ? 176 : my(preview.nodes[aIdx].y);
                const bx = bIdx === -1 ? 180 : mx(preview.nodes[bIdx].x);
                const by = bIdx === -1 ? 176 : my(preview.nodes[bIdx].y);
                const isRoot = aIdx === -1 || bIdx === -1;
                return (
                  <line
                    key={`m-${aIdx}-${bIdx}`}
                    x1={ax}
                    y1={ay}
                    x2={bx}
                    y2={by}
                    stroke={isRoot ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeOpacity={isRoot ? 0.6 : 0.75}
                    strokeWidth={isRoot ? 1.8 : 1.2}
                  />
                );
              })}

              {preview.nodes.map((node) => {
                const x = 180 + (node.x - 430) * 0.5;
                const y = 36 + (node.y - 66) * 1.13;
                return (
                  <g key={`m-${node.label}`}>
                    <circle
                      cx={x}
                      cy={y}
                      r={node.hop === 1 ? 7.5 : 5}
                      fill={node.hop === 1 ? 'var(--bg-card)' : 'var(--bg-elevated)'}
                      stroke={node.hop === 1 ? 'var(--accent)' : 'var(--ink-3)'}
                      strokeWidth={node.hop === 1 ? 2.2 : 1.6}
                    />
                    {node.hop === 1 && (
                      <text
                        x={x}
                        y={node.y > 200 ? y + 22 : y - 14}
                        textAnchor="middle"
                        fill="var(--ink)"
                        fontSize="14"
                        fontWeight="600"
                        fontFamily="var(--font-sans), system-ui, sans-serif"
                      >
                        {node.label}
                      </text>
                    )}
                  </g>
                );
              })}

              <circle cx="180" cy="176" r="22" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.2" />
              <circle cx="180" cy="176" r="10" fill="var(--accent)" />
              <rect
                x="74"
                y="202"
                width="212"
                height="28"
                rx="14"
                fill="var(--bg-card)"
                stroke="var(--accent-border)"
                strokeWidth="1.2"
              />
              <text
                x="180"
                y="221"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="14"
                fontWeight="700"
                fontFamily="var(--font-sans), system-ui, sans-serif"
              >
                {preview.center}
              </text>
            </svg>

            <div className="wiki-preview__footer">
              <span className="wiki-preview__stats">{preview.stats}</span>
              <div className="wiki-preview__actions">
                <button type="button" className="neural-btn neural-btn--accent" onClick={toggleLive}>
                  Launch live embed
                </button>
                <a className="neural-btn" href={iframeUrl} target="_blank" rel="noreferrer">
                  Open full app ↗
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            <iframe
              key={seed}
              className="embed-iframe is-interactive"
              src={iframeUrl}
              title={`Interactive WikiCrawl graph starting from ${seed}`}
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => setLoaded(true)}
            />

            <div className={`embed-loading${loaded ? ' is-hidden' : ''}`} aria-hidden={loaded}>
              Crawling Wikipedia from &ldquo;{seed}&rdquo;…
            </div>
          </>
        )}
      </div>
    </div>
  );
}
