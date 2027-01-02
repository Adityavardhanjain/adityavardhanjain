'use client';

import { useState } from 'react';

interface Role {
  id: string;
  tab: string;
  shortTab: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

const ROLES: Role[] = [
  {
    id: 'google',
    tab: 'Google',
    shortTab: 'Google',
    role: 'Data Analytics Apprentice',
    company: 'Google (gTech Ads Customer Experience, Apps)',
    location: 'Hyderabad',
    period: 'MAR 2026 – PRESENT',
    current: true,
    bullets: [
      'Diagnosed and resolved technical escalations across Smart Bidding, Measurement, Conversion Tracking, Attribution, Performance fluctuations, and SKAdNetwork through root-cause analysis and configuration audits.',
      'Built customer support automations that streamlined troubleshooting workflows, reducing response times and ticket reopen rates while improving advertiser sentiment.',
      'Developed a deterministic NL2SQL validation library (SQLGlot AST auditing and semantic checks) integrated into conversational analytics and testing pipelines to improve accuracy and consistency in agentic SQL generation.',
      'Monitored support queue health and capacity trends across advertiser segments to surface anomalies and address unassigned aging cases.',
      'Designed benchmarks, evaluators, and a semantic validation layer for multi-agent AI workflows.',
    ],
  },
  {
    id: 'tatvic',
    tab: 'Tatvic Analytics',
    shortTab: 'Tatvic',
    role: 'Digital Analyst',
    company: 'Tatvic Analytics',
    location: 'Ahmedabad',
    period: 'DEC 2024 – MAR 2026',
    bullets: [
      'Lifted conversion rates 4–5% by analyzing multi-channel customer journeys in GA4, Looker Studio, and BigQuery (GCP).',
      'Cut manual cross-data-lake reporting and analytics effort 60% by automating advanced workflows on Azure Databricks and Google Cloud.',
      'Reduced data discrepancies 30% and pipeline latency 12% through systematic quality audits and pipeline optimization.',
      'Delivered 10+ attribution, cohort, and funnel studies across LeadGen, E-Commerce, and Publisher clients; earned a Spot Award for consulting critical accounts.',
    ],
  },
  {
    id: 'codenscious',
    tab: 'Codenscious',
    shortTab: 'Codenscious',
    role: 'Computer Vision & Data Engineer',
    company: 'Codenscious Technologies',
    location: 'Indore',
    period: 'JUL 2024 – DEC 2024',
    bullets: [
      'Achieved 95% mAP in pothole detection by developing Legolas, a YOLOv11 system with geospatial GPS tagging.',
      'Engineered a vision pipeline for 50K+ images combining deep learning, IoT telemetry data, and analytics dashboards.',
      'Assessed localization accuracy and deep-learning deployment feasibility through SLAM research and ROS2 simulations.',
    ],
  },
  {
    id: 'care',
    tab: 'CARE · IIST',
    shortTab: 'CARE',
    role: 'Data Science Research Intern',
    company: 'Center of Advanced Research & Engineering, IIST',
    location: 'Indore',
    period: 'JUL 2023 – JUL 2024',
    bullets: [
      'Studied the cognitive effects of voluntary actions by applying signal processing, deep learning, and statistical modeling to EEG data.',
      'Co-authored "Neural Signatures of Eye Blinking: EEG Analysis for Inferencing Complex Cognitive Processes," recognized with the Best Paper Award at ACET-25.',
    ],
  },
];

export default function ExperienceTabs() {
  const [activeId, setActiveId] = useState(ROLES[0].id);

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
              <span className="exp-tab__full">{item.tab}</span>
              <span className="exp-tab__short">{item.shortTab}</span>
            </button>
          );
        })}
      </div>

      {ROLES.map((item) => (
        <div
          key={item.id}
          className="exp-panel"
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={item.id !== activeId}
        >
          <div className="exp-panel__head">
            <h3>
              <span className="exp-panel__role">{item.role}</span>{' '}
              <span className="exp-panel__company accent">@ {item.company}</span>
            </h3>
            <p className="exp-panel__meta">
              <span>{item.period}</span>
              <span>·</span>
              <span>{item.location}</span>
              {item.current && <span className="status-tag">Current role</span>}
            </p>
          </div>

          <ul className="exp-bullets">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
