'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Role {
  id: string;
  tab: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  photos?: { src: string; alt: string; pos?: string }[];
}

const ROLES: Role[] = [
  {
    id: 'google',
    tab: 'Google',
    role: 'Data Analytics Apprentice',
    company: 'Google (gTech Ads CX, Apps)',
    location: 'Hyderabad',
    period: 'MAR 2026 – PRESENT',
    current: true,
    bullets: [
      'Achieved a 0.95 determinism score in agentic SQL generation by building a hybrid validation library (SQLGlot AST auditing, metamorphic fuzzing, dynamic schemas) integrated into conversational analytics.',
      'Built a productivity web app auto-collecting calendar, email, and task data, plus a proactive AI co-pilot demo that drew 1,000+ submissions.',
      'Resolved 50+ support cases and escalations across traffic, conversion tracking, attribution, and SKAdNetwork through root-cause analysis and configuration audits.',
      'Reduced initial response time and case reopen rates with automated troubleshooting prompts; earned 3 peer bonuses at Google.',
    ],
    photos: [
      { src: '/images/google-office.jpg', alt: 'Adityavardhan Jain at the Google office', pos: '50% 50%' },
      {
        src: '/images/google-session.jpg',
        alt: 'Presenting a session for Google India Apprenticeships',
        pos: '50% 72%',
      },
    ],
  },
  {
    id: 'tatvic',
    tab: 'Tatvic Analytics',
    role: 'Digital Analyst',
    company: 'Tatvic Analytics',
    location: 'Ahmedabad',
    period: 'DEC 2024 – MAR 2026',
    bullets: [
      'Lifted conversion rates 4–5% by analyzing multi-channel customer journeys in GA4, BigQuery, and SQL.',
      'Cut manual reporting effort 60% by automating analytics workflows with n8n and Google Agentspace.',
      'Reduced data discrepancies 80–90% and pipeline latency 12% through quality audits and pipeline optimization.',
      'Delivered 10+ attribution, cohort, and funnel studies across LeadGen, E-Commerce, and Publisher clients; earned a Spot Award.',
    ],
  },
  {
    id: 'codenscious',
    tab: 'Codenscious',
    role: 'Computer Vision & Data Engineer',
    company: 'Codenscious Technologies',
    location: 'Indore',
    period: 'JUL 2024 – DEC 2024',
    bullets: [
      'Achieved 95% mAP in pothole detection by developing Legolas, a YOLOv11 system with geospatial GPS tagging.',
      'Engineered a vision pipeline for 50K+ images combining deep learning, edge hardware, IoT telemetry, and analytics dashboards.',
      'Assessed localization accuracy and deep-learning deployment feasibility through SLAM research and ROS2 simulations.',
    ],
    photos: [
      {
        src: '/images/legolas-team.jpg',
        alt: 'With the team and the Legolas edge-vision hardware prototype',
        pos: '50% 0%',
      },
    ],
  },
  {
    id: 'care',
    tab: 'CARE · IIST',
    role: 'Data Science Research Intern',
    company: 'Center of Advanced Research & Engineering, IIST',
    location: 'Indore',
    period: 'JUL 2023 – JUL 2024',
    bullets: [
      'Studied the cognitive effects of voluntary actions by applying signal processing, deep learning, and statistics to EEG data.',
      'Co-authored EEG cognitive-inference research recognized with the Best Paper Award at ACET-25.',
    ],
  },
];

export default function ExperienceTabs() {
  const [activeId, setActiveId] = useState(ROLES[0].id);
  const current = ROLES.find((r) => r.id === activeId) ?? ROLES[0];

  return (
    <div className="exp-tabs">
      <div className="exp-tabs__list" role="tablist" aria-label="Work experience">
        {ROLES.map((item) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              className={`exp-tab${selected ? ' is-active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div
        className="exp-panel"
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
      >
        <div className="exp-panel__head">
          <h3>
            {current.role} <span className="accent">@ {current.company}</span>
          </h3>
          <p className="exp-panel__meta">
            <span>{current.period}</span>
            <span>·</span>
            <span>{current.location}</span>
            {current.current && <span className="status-tag">Current role</span>}
          </p>
        </div>

        <ul className="exp-bullets">
          {current.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        {current.photos && (
          <div className={`exp-photos${current.photos.length === 1 ? ' exp-photos--single' : ''}`}>
            {current.photos.map((photo) => (
              <div className="exp-photo" key={photo.src}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 780px) 100vw, 360px"
                  style={{ objectFit: 'cover', objectPosition: photo.pos ?? '50% 50%' }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
