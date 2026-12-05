'use client';

import { useState } from 'react';
import type { KnowledgeMap } from '@/lib/data/knowledgeMaps';

export default function KnowledgeGraph({ map }: { map: KnowledgeMap }) {
  const [activeNode, setActiveNode] = useState(map.nodes[0].id);
  const active = map.nodes.find((node) => node.id === activeNode) ?? map.nodes[0];

  const neighborIds = new Set<string>();
  for (const [from, to] of map.links) {
    if (from === activeNode) neighborIds.add(to);
    if (to === activeNode) neighborIds.add(from);
  }

  return (
    <div className="knowledge-graph" role="group" aria-label={map.title}>
      <div className="knowledge-graph__topline">
        <span>{map.caption}</span>
        <span className="graph-live">
          <i aria-hidden="true" /> INTERACTIVE
        </span>
      </div>
      <div className="knowledge-graph__field">
        <svg className="knowledge-graph__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {map.links.map(([from, to]) => {
            const start = map.nodes.find((node) => node.id === from);
            const end = map.nodes.find((node) => node.id === to);
            if (!start || !end) return null;
            const highlighted = activeNode === from || activeNode === to;

            return (
              <line
                key={`${from}-${to}`}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                className={highlighted ? 'is-connected' : ''}
              />
            );
          })}
        </svg>
        {map.nodes.map((node) => {
          const isActive = activeNode === node.id;
          const isNeighbor = neighborIds.has(node.id);
          return (
            <button
              key={node.id}
              type="button"
              className={`knowledge-node${isActive ? ' is-active' : ''}${isNeighbor ? ' is-neighbor' : ''}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              aria-pressed={isActive}
              onFocus={() => setActiveNode(node.id)}
              onMouseEnter={() => setActiveNode(node.id)}
              onClick={() => setActiveNode(node.id)}
            >
              <span className="knowledge-node__dot" aria-hidden="true" />
              <span className="knowledge-node__label">{node.label}</span>
            </button>
          );
        })}
      </div>
      <div className="knowledge-graph__readout" aria-live="polite">
        <span className="knowledge-graph__readout-label">{active.label}</span>
        <p>{active.description}</p>
      </div>
    </div>
  );
}
