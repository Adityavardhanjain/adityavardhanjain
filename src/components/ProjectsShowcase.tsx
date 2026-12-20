'use client';

import { useState } from 'react';
import Image from 'next/image';
import WikiCrawlFrame from '@/components/WikiCrawlFrame';
import LinkAdinDiagram from '@/components/LinkAdinDiagram';

type SlideKey = 'neurotetris' | 'wikicrawl' | 'linkadin';

const SLIDES: {
  id: SlideKey;
  label: string;
  title: string;
  summary: string;
  decision: string;
  result: string;
  tech: string;
  liveUrl?: string;
  liveLabel?: string;
  codeUrl?: string;
}[] = [
  {
    id: 'neurotetris',
    label: '01 · NeuroTetris',
    title: 'NeuroTetris',
    summary:
      'A real-time brain-computer interface filtering live OpenBCI EEG signals, extracting features, and running an ML pipeline for Tetris control and win/loss prediction.',
    decision:
      'Working with noisy non-invasive BCI streams was the main bottleneck—I tuned signal filtering and feature extraction ahead of model complexity so live inference stayed reliable.',
    result: '80% win/loss accuracy with real-time game control.',
    tech: 'Python · OpenBCI · BrainFlow · EEG Signal Processing · ML',
    liveUrl: 'https://youtu.be/4zTdjzhOBEI',
    liveLabel: 'Watch demo',
  },
  {
    id: 'wikicrawl',
    label: '02 · WikiCrawl',
    title: 'WikiCrawl',
    summary:
      'A web crawler and interactive graph explorer mapping multi-hop Wikipedia links with caching and scalable rendering.',
    decision:
      'Built caching directly into the crawler and bounded depth/node expansion so repeated lookups stay fast and graph rendering stays smooth.',
    result: 'Live browser explorer mapping Wikipedia topic graphs on demand.',
    tech: 'Next.js · TypeScript · Web Crawling · Graph Traversal · Caching',
    liveUrl: 'https://wiki-crawl.vercel.app',
    liveLabel: 'Open live demo',
    codeUrl: 'https://github.com/Adityavardhanjain/WikiCrawl',
  },
  {
    id: 'linkadin',
    label: '03 · LinkAdin',
    title: 'LinkAdin',
    summary:
      'A personal LinkedIn research and publishing agent pulling daily updates from 29 primary sources into quote-verified dossiers and voice-matched drafts.',
    decision:
      'Designed to comfortably produce zero posts on a given day—enforcing mandatory quality gates, an 80-point threshold, and hash-bound human approval.',
    result: 'Live editorial desk running across 29 sources and 9 n8n workflows.',
    tech: 'Next.js · TypeScript · Agentic AI · n8n · Supabase · LLMs',
    liveUrl: 'https://link-adin.vercel.app',
    liveLabel: 'Open app',
    codeUrl: 'https://github.com/Adityavardhanjain/LinkAdin',
  },
];

export default function ProjectsShowcase() {
  const [index, setIndex] = useState(0);
  const active = SLIDES[index];

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <div className="spotlight">
      <div className="spotlight__bar">
        <div className="spotlight__tabs" role="tablist" aria-label="Featured project spotlight">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`spotlight__tab${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
            >
              {slide.label}
            </button>
          ))}
        </div>

        <div className="spotlight__arrows">
          <button type="button" onClick={prev} aria-label="Previous project">
            ←
          </button>
          <button type="button" onClick={next} aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div className="spotlight__stage">
        {active.id === 'neurotetris' && (
          <div className="spotlight__neuro">
            <div className="video-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/4zTdjzhOBEI?rel=0"
                title="NeuroTetris brain-computer interface gameplay recording"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="spotlight__bci-photo">
              <Image
                src="/images/bci-gear.jpg"
                alt="Adityavardhan Jain fitted with the OpenBCI UltraCortex EEG headset"
                fill
                sizes="(max-width: 780px) 100vw, 340px"
                style={{ objectFit: 'cover', objectPosition: '50% 15%' }}
              />
            </div>
          </div>
        )}

        {active.id === 'wikicrawl' && <WikiCrawlFrame />}
        {active.id === 'linkadin' && <LinkAdinDiagram />}
      </div>

      <div className="spotlight__info">
        <div className="spotlight__head">
          <h3>{active.title}</h3>
          <div className="spotlight__links">
            {active.liveUrl && (
              <a href={active.liveUrl} target="_blank" rel="noreferrer">
                {active.liveLabel} ↗
              </a>
            )}
            {active.codeUrl && (
              <a href={active.codeUrl} target="_blank" rel="noreferrer">
                Source code ↗
              </a>
            )}
          </div>
        </div>

        <p className="spotlight__summary">{active.summary}</p>

        <div className="spotlight__meta-grid">
          <div>
            <span className="spotlight__label">Hard decision</span>
            <p>{active.decision}</p>
          </div>
          <div>
            <span className="spotlight__label">Result</span>
            <p className="spotlight__result">{active.result}</p>
          </div>
        </div>

        <p className="spotlight__tech">{active.tech}</p>
      </div>
    </div>
  );
}
