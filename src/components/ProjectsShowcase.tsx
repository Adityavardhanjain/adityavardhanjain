'use client';

import { useState } from 'react';
import Image from 'next/image';
import WikiCrawlFrame from '@/components/WikiCrawlFrame';
import LinkAdinDiagram from '@/components/LinkAdinDiagram';

type SlideKey = 'wikicrawl' | 'neurotetris' | 'linkadin';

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
    id: 'wikicrawl',
    label: '01 · WikiCrawl',
    title: 'WikiCrawl',
    summary:
      'A web crawler and interactive knowledge-graph explorer mapping multi-hop Wikipedia pages with caching and scalable browser rendering.',
    decision:
      'Built caching directly into the crawler and bounded depth/node expansion so repeated topic lookups stay fast and large graphs render smoothly without freezing the browser.',
    result: '30+ stars on GitHub and a live browser explorer mapping Wikipedia topic graphs on demand.',
    tech: 'Next.js · TypeScript · Web Crawling · Graph Traversal · Caching',
    liveUrl: 'https://wiki-crawl.vercel.app',
    liveLabel: 'Open live demo',
    codeUrl: 'https://github.com/Adityavardhanjain/WikiCrawl',
  },
  {
    id: 'neurotetris',
    label: '02 · NeuroTetris',
    title: 'NeuroTetris',
    summary:
      'A BCI-controlled Tetris game in Python that filters live OpenBCI EEG signals, extracts neural features, and runs an ML pipeline for real-time gameplay and win/loss prediction.',
    decision:
      'Non-invasive BCI streams are inherently noisy—I prioritized clean bandpass signal filtering and robust feature extraction ahead of model complexity so live inference stayed responsive.',
    result: '80% win/loss prediction accuracy with real-time EEG game control.',
    tech: 'Python · OpenBCI · EEG Signal Processing · Feature Extraction · ML',
    liveUrl: 'https://youtu.be/4zTdjzhOBEI',
    liveLabel: 'Watch demo',
  },
  {
    id: 'linkadin',
    label: '03 · LinkAdin',
    title: 'LinkAdin',
    summary:
      'A personal LinkedIn research and editorial agent pulling daily updates from 29 primary sources into quote-verified dossiers and voice-matched drafts.',
    decision:
      'Designed to comfortably produce zero posts on a given day—enforcing mandatory quality gates, an 80-point threshold, and content-hash-bound human approval.',
    result: 'Live public showcase running across 29 research sources and 9 n8n workflows.',
    tech: 'Next.js · TypeScript · Agentic AI · n8n · Supabase · LLMs',
    liveUrl: 'https://link-adin.vercel.app/showcase',
    liveLabel: 'Open showcase',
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
              <span className="spotlight__tab-num">{String(i + 1).padStart(2, '0')} · </span>
              {slide.title}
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
        {active.id === 'wikicrawl' && <WikiCrawlFrame />}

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

        {active.id === 'linkadin' && <LinkAdinDiagram />}
      </div>

      {SLIDES.map((slide, i) => (
        <div key={slide.id} className="spotlight__info" hidden={i !== index}>
          <div className="spotlight__head">
            <h3>{slide.title}</h3>
            <div className="spotlight__links">
              {slide.liveUrl && (
                <a href={slide.liveUrl} target="_blank" rel="noreferrer">
                  {slide.liveLabel} ↗
                </a>
              )}
              {slide.codeUrl && (
                <a href={slide.codeUrl} target="_blank" rel="noreferrer">
                  Source code ↗
                </a>
              )}
            </div>
          </div>

          <p className="spotlight__summary">{slide.summary}</p>

          <div className="spotlight__meta-grid">
            <div>
              <span className="spotlight__label">Hard decision</span>
              <p>{slide.decision}</p>
            </div>
            <div>
              <span className="spotlight__label">Result</span>
              <p className="spotlight__result">{slide.result}</p>
            </div>
          </div>

          <p className="spotlight__tech">{slide.tech}</p>
        </div>
      ))}
    </div>
  );
}
