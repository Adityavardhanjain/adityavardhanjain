export default function LinkAdinDiagram() {
  return (
    <div
      className="figure-plate"
      role="img"
      aria-label="Architectural diagram of LinkAdin showing 29 research sources flowing through 6-dimension scoring and mandatory gates, quote-verified dossier retrieval, voice drafting with deterministic and LLM fact-checking, and content-hash-bound human approval before LinkedIn API publishing, with an edit feedback loop into style learning."
    >
      <svg
        viewBox="0 0 860 340"
        className="diagram-svg"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <marker
            id="arrow-slate"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--ink-3)" />
          </marker>
          <marker
            id="arrow-amber"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Adaptive plate background */}
        <rect x="0" y="0" width="860" height="340" fill="var(--diagram-bg)" />
        <line x1="28" y1="50" x2="832" y2="50" stroke="var(--border)" strokeWidth="1" />

        {/* Header bar */}
        <text
          x="28"
          y="33"
          fill="var(--ink)"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="var(--font-sans), system-ui, sans-serif"
        >
          LinkAdin — Editorial Desk Pipeline
        </text>
        <text
          x="832"
          y="33"
          textAnchor="end"
          fill="var(--ink-3)"
          fontSize="12"
          fontFamily="var(--font-mono), monospace"
        >
          9 n8n workflows · Zero auto-publishing
        </text>

        {/* Stage 1: Ingest */}
        <g>
          <rect x="28" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="40" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            01. Ingest
          </text>
          <text x="40" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            29 primary sources
          </text>
          <text x="40" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            arXiv, DeepMind,
          </text>
          <text x="40" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            OpenAI, NASA, HN,
          </text>
          <text x="40" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            GitHub &amp; RSS feeds
          </text>
          <text x="40" y="200" fill="var(--ink-3)" fontSize="10.8" fontFamily="var(--font-mono), monospace">
            Canonical URL + dedup
          </text>
        </g>

        <line x1="170" y1="148" x2="194" y2="148" stroke="var(--ink-3)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 2: Score & Gate */}
        <g>
          <rect x="196" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="208" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            02. Score &amp; Gate
          </text>
          <text x="208" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            6 weighted criteria
          </text>
          <text x="208" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Novelty, depth,
          </text>
          <text x="208" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            research quality &amp;
          </text>
          <text x="208" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            non-repetition
          </text>
          <text x="208" y="200" fill="var(--ink-3)" fontSize="10.8" fontFamily="var(--font-mono), monospace">
            Threshold ≥ 80 + gates
          </text>
        </g>

        <line x1="338" y1="148" x2="362" y2="148" stroke="var(--ink-3)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 3: Verify Dossier */}
        <g>
          <rect x="364" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="376" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            03. Verify Dossier
          </text>
          <text x="376" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Source grounding
          </text>
          <text x="376" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Fetches primary
          </text>
          <text x="376" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            papers, repos &amp;
          </text>
          <text x="376" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            verifies quotes
          </text>
          <text x="376" y="200" fill="var(--ink-3)" fontSize="10.8" fontFamily="var(--font-mono), monospace">
            Exact text match check
          </text>
        </g>

        <line x1="506" y1="148" x2="530" y2="148" stroke="var(--ink-3)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 4: Draft & QA */}
        <g>
          <rect x="532" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="544" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            04. Draft &amp; QA
          </text>
          <text x="544" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Voice + fact-check
          </text>
          <text x="544" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Personal style rules,
          </text>
          <text x="544" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            deterministic checks
          </text>
          <text x="544" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            &amp; independent LLM
          </text>
          <text x="544" y="200" fill="var(--ink-3)" fontSize="10.8" fontFamily="var(--font-mono), monospace">
            Holds failing drafts
          </text>
        </g>

        <line x1="674" y1="148" x2="698" y2="148" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arrow-amber)" />

        {/* Stage 5: Human Approval & Publish */}
        <g>
          <rect x="700" y="80" width="132" height="136" rx="6" fill="var(--bg-card-hover)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="712" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            05. Publish
          </text>
          <text x="712" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Human approval
          </text>
          <text x="712" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Approval bound to
          </text>
          <text x="712" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            content hash;
          </text>
          <text x="712" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            LinkedIn OAuth
          </text>
          <text x="712" y="200" fill="var(--accent)" fontSize="10.8" fontFamily="var(--font-mono), monospace">
            AES-256-GCM tokens
          </text>
        </g>

        {/* Branch below Score & Gate: Zero-post day */}
        <path
          d="M 267 216 L 267 262 L 320 262"
          fill="none"
          stroke="var(--ink-3)"
          strokeWidth="1.1"
          strokeDasharray="4 3"
        />
        <rect x="320" y="246" width="194" height="32" rx="5" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="417" y="266" textAnchor="middle" fill="var(--ink-2)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Below gate → 0 posts today
        </text>

        {/* Feedback loop from Human Review back to Draft & QA */}
        <path
          d="M 766 216 L 766 296 L 603 296 L 603 224"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-amber)"
        />
        <rect x="592" y="282" width="186" height="26" fill="var(--diagram-bg)" />
        <text x="685" y="299" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Human edits → style learning
        </text>
      </svg>
    </div>
  );
}
