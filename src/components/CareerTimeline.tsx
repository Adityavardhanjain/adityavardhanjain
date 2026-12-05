'use client';

import { useState } from 'react';
import { ChevronsDownUp, ChevronsUpDown, FileText } from 'lucide-react';
import type { Experience } from '@/lib/data/experience';
import { triggerResumeModal } from '@/components/ResumeModal';

export default function CareerTimeline({ items }: { items: Experience[] }) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ google: true });

  const allExpanded = items.every((item) => Boolean(openIds[item.id]));

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({ google: true });
    } else {
      const next: Record<string, boolean> = {};
      for (const item of items) next[item.id] = true;
      setOpenIds(next);
    }
  };

  return (
    <div className="career-timeline-block">
      <div className="career-toolbar">
        <span className="career-toolbar__meta">{items.length} ROLES · 2023 — PRESENT</span>
        <div className="career-toolbar__actions">
          <button type="button" className="career-toolbar__btn" onClick={toggleAll}>
            {allExpanded ? (
              <>
                <ChevronsDownUp size={13} aria-hidden="true" /> Collapse roles
              </>
            ) : (
              <>
                <ChevronsUpDown size={13} aria-hidden="true" /> Expand all roles
              </>
            )}
          </button>
          <button
            type="button"
            className="career-toolbar__btn career-toolbar__btn--accent"
            onClick={triggerResumeModal}
          >
            <FileText size={13} aria-hidden="true" /> Embedded résumé
          </button>
        </div>
      </div>

      <div className="career-timeline">
        {items.map((experience) => {
          const isOpen = Boolean(openIds[experience.id]);
          return (
            <article
              className={`career-entry${experience.id === 'google' ? ' career-entry--current' : ''}`}
              key={experience.id}
            >
              <div className="career-entry__rail">
                <span className="career-entry__year">{experience.startDate.slice(0, 4)}</span>
                <span className="career-entry__marker" aria-hidden="true" />
              </div>
              <details
                className="career-card"
                open={isOpen}
                onToggle={(event) => {
                  const target = event.currentTarget;
                  setOpenIds((prev) => ({ ...prev, [experience.id]: target.open }));
                }}
              >
                <summary>
                  <span className="career-card__identity">
                    <span className="career-card__eyebrow">
                      {experience.organization} · {experience.location}
                    </span>
                    <span className="career-company">{experience.title}</span>
                  </span>
                  <span className="career-period">{experience.period}</span>
                  <span className="career-toggle" aria-hidden="true">+</span>
                </summary>
                <div className="career-card__body">
                  <p className="career-description">{experience.description}</p>
                  {experience.impactMetrics && (
                    <div className="career-metrics">
                      {experience.impactMetrics.map((metric) => (
                        <div key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </div>
  );
}
