export default function LinkAdinDiagram() {
  return (
    <>
    <ol className="linkadin-steps" aria-label="LinkAdin editorial desk pipeline">
      {LINKADIN_STEPS.map((step) => (
        <li key={step.num} className={step.final ? 'is-final' : undefined}>
          <span className="linkadin-steps__num">{step.num}</span>
          <div>
            <strong>{step.title}</strong>
            <p>{step.detail}</p>
            <code>{step.note}</code>
          </div>
        </li>
      ))}
      <li className="linkadin-steps__aside">Below gate → 0 posts today · Human edits → style learning</li>
    </ol>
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
            <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--ink-2)" />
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
          fill="var(--ink-2)"
          fontSize="12"
          fontFamily="var(--font-mono), monospace"
        >
          9 n8n workflows · Zero auto-publishing
        </text>

        {/* Stage 1: Ingest */}
        <g>
          <rect x="24" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="36" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            01. Ingest
          </text>
          <text x="36" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            29 primary sources
          </text>
          <text x="36" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            arXiv, DeepMind,
          </text>
          <text x="36" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            OpenAI, NASA, HN,
          </text>
          <text x="36" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            GitHub &amp; RSS feeds
          </text>
          <text x="36" y="200" fill="var(--ink-2)" fontSize="10.2" fontFamily="var(--font-mono), monospace">
            Canonical URL + dedup
          </text>
        </g>

        <line x1="166" y1="148" x2="188" y2="148" stroke="var(--ink-2)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 2: Score & Gate */}
        <g>
          <rect x="190" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="202" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            02. Score &amp; Gate
          </text>
          <text x="202" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            6 weighted criteria
          </text>
          <text x="202" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Novelty, depth,
          </text>
          <text x="202" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            research quality &amp;
          </text>
          <text x="202" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            non-repetition
          </text>
          <text x="202" y="200" fill="var(--ink-2)" fontSize="10.2" fontFamily="var(--font-mono), monospace">
            Threshold ≥ 80 + gates
          </text>
        </g>

        <line x1="332" y1="148" x2="354" y2="148" stroke="var(--ink-2)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 3: Verify Dossier */}
        <g>
          <rect x="356" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="368" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            03. Verify Dossier
          </text>
          <text x="368" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Source grounding
          </text>
          <text x="368" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Fetches primary
          </text>
          <text x="368" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            papers, repos &amp;
          </text>
          <text x="368" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            verifies quotes
          </text>
          <text x="368" y="200" fill="var(--ink-2)" fontSize="10.2" fontFamily="var(--font-mono), monospace">
            Exact text match check
          </text>
        </g>

        <line x1="498" y1="148" x2="520" y2="148" stroke="var(--ink-2)" strokeWidth="1.2" markerEnd="url(#arrow-slate)" />

        {/* Stage 4: Draft & QA */}
        <g>
          <rect x="522" y="80" width="142" height="136" rx="6" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
          <text x="534" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            04. Draft &amp; QA
          </text>
          <text x="534" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Voice + fact-check
          </text>
          <text x="534" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Personal style rules,
          </text>
          <text x="534" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            deterministic checks
          </text>
          <text x="534" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            &amp; independent LLM
          </text>
          <text x="534" y="200" fill="var(--ink-2)" fontSize="10.2" fontFamily="var(--font-mono), monospace">
            Holds failing drafts
          </text>
        </g>

        <line x1="664" y1="148" x2="686" y2="148" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#arrow-amber)" />

        {/* Stage 5: Human Approval & Publish (wider box so bottom mono label has comfortable right padding) */}
        <g>
          <rect x="688" y="80" width="148" height="136" rx="6" fill="var(--bg-card-hover)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="700" y="102" fill="var(--accent)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-mono), monospace">
            05. Publish
          </text>
          <text x="700" y="124" fill="var(--ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans), system-ui, sans-serif">
            Human approval
          </text>
          <text x="700" y="144" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            Approval bound to
          </text>
          <text x="700" y="160" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            content hash;
          </text>
          <text x="700" y="176" fill="var(--ink-2)" fontSize="11.5" fontFamily="var(--font-sans), system-ui, sans-serif">
            LinkedIn OAuth
          </text>
          <text x="700" y="200" fill="var(--accent)" fontSize="10.2" fontFamily="var(--font-mono), monospace">
            AES-256-GCM tokens
          </text>
        </g>

        {/* Branch below Score & Gate: Zero-post day */}
        <path
          d="M 261 216 L 261 262 L 314 262"
          fill="none"
          stroke="var(--ink-2)"
          strokeWidth="1.1"
          strokeDasharray="4 3"
        />
        <rect x="314" y="246" width="194" height="32" rx="5" fill="var(--bg-card)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="411" y="266" textAnchor="middle" fill="var(--ink-2)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Below gate → 0 posts today
        </text>

        {/* Feedback loop from Human Review back to Draft & QA */}
        <path
          d="M 762 216 L 762 296 L 593 296 L 593 224"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-amber)"
        />
        <rect x="584" y="282" width="186" height="26" fill="var(--diagram-bg)" />
        <text x="677" y="299" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Human edits → style learning
        </text>
      </svg>
    </div>
    </>
  );
}

const LINKADIN_STEPS = [
  {
    num: '01',
    title: 'Ingest · 29 primary sources',
    detail: 'arXiv, DeepMind, OpenAI, NASA, HN, GitHub & RSS feeds.',
    note: 'Canonical URL + dedup',
  },
  {
    num: '02',
    title: 'Score & Gate · 6 weighted criteria',
    detail: 'Novelty, depth, research quality & non-repetition.',
    note: 'Threshold ≥ 80 + gates',
  },
  {
    num: '03',
    title: 'Verify Dossier · Source grounding',
    detail: 'Fetches primary papers and repos, then verifies quotes.',
    note: 'Exact text match check',
  },
  {
    num: '04',
    title: 'Draft & QA · Voice + fact-check',
    detail: 'Personal style rules, deterministic checks & an independent LLM.',
    note: 'Holds failing drafts',
  },
  {
    num: '05',
    title: 'Publish · Human approval',
    detail: 'Approval bound to the content hash; LinkedIn OAuth.',
    note: 'AES-256-GCM tokens',
    final: true,
  },
];
