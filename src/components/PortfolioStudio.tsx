import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import CareerTimeline from '@/components/CareerTimeline';
import CommandPalette from '@/components/CommandPalette';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import ResumeModal, { ResumeTriggerButton } from '@/components/ResumeModal';
import WikiCrawlLauncher from '@/components/WikiCrawlLauncher';
import WikiCrawlPreview from '@/components/WikiCrawlPreview';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import { interestsMap } from '@/lib/data/knowledgeMaps';
import {
  awards,
  certifications,
  experiences,
  leadership,
  milestones,
} from '@/lib/data/experience';
import { projects, wikiCrawl } from '@/lib/data/projects';
import { currentResearchTransmission, publications, researchDirections } from '@/lib/data/research';
import { skills } from '@/lib/data/skills';

const storyProjects = [
  {
    id: 'linkadin',
    number: '02',
    category: 'AGENTIC AI · EDITORIAL INTELLIGENCE · LIVE APP',
    name: 'LinkAdin',
    title: 'Verified research & editorial intelligence agent.',
    problem: 'Generic AI post tools churn out unverified hype, while tracking primary research across papers, labs, and repos takes hours.',
    built: 'Built an agentic editorial desk ingesting 29 sources (arXiv, DeepMind, OpenAI, NASA, HN) with 6D topic gating, quote-verified dossiers, deterministic + LLM fact-checking, 9 n8n workflows, and hash-bound human-approved LinkedIn OAuth publishing.',
    stack: ['Next.js', 'TypeScript', 'Agentic AI', 'n8n (9 Workflows)', 'Supabase', 'Zod', 'LLMs', 'LinkedIn OAuth API'],
    href: projects.find((project) => project.id === 'linkadin')?.demo,
    github: projects.find((project) => project.id === 'linkadin')?.github,
    ctaLabel: 'Open LinkAdin',
    external: true,
    visual: 'agent',
  },
  {
    id: 'neuro-tetris',
    number: '03',
    category: 'BRAIN-COMPUTER INTERFACE · AUG 2023 – JUN 2024',
    name: 'NeuroTetris',
    title: 'Real-time game control from neural signals.',
    problem: 'Raw EEG streams are noisy and non-stationary—making real-time intent prediction during live gameplay difficult.',
    built: 'Engineered an end-to-end EEG filtering, FFT feature-extraction, and ML classification pipeline with real-time Tetris control, reaching 80% win/loss accuracy.',
    stack: ['Python', 'OpenBCI', 'BrainFlow', 'EEG Signal Processing', 'Machine Learning', '80% Win/Loss Accuracy'],
    href: projects.find((project) => project.id === 'neuro-tetris')?.youtube,
    ctaLabel: 'Watch project demo',
    external: true,
    visual: 'eeg',
  },
  {
    id: 'pothole-detection',
    number: '04',
    category: 'COMPUTER VISION · EDGE SYSTEMS · CODENSCIOUS',
    name: 'Legolas — Road Perception',
    title: 'Geospatial road-damage detection at 95% mAP.',
    problem: 'Infrastructure teams need automated visual inspections linked directly to exact GPS coordinates across tens of thousands of frames.',
    built: 'Developed Legolas, a YOLOv11 vision pipeline over 50K+ images integrating edge cameras, IoT sensors, GPS tagging, and analytics dashboards.',
    stack: ['YOLOv11', '95% mAP', '50K+ Images', 'OpenCV', 'Raspberry Pi', 'GPS & IoT', 'Dashboards'],
    href: '#experience',
    ctaLabel: 'Built at Codenscious · View role',
    external: false,
    visual: 'road',
  },
];

const additionalProjects = projects.filter((project) =>
  ['protein-structure', 'emotion-recognition'].includes(project.id),
);

const coreSkillHighlights = new Set([
  'Python',
  'SQL (BigQuery, SQLite)',
  'Next.js',
  'TypeScript',
  'Data Structures & Algorithms',
  'AI System Design',
  'PyTorch',
  'TensorFlow',
  'OpenCV',
  'YOLO',
  'LLMs',
  'Agentic AI',
  'RAG',
  'Prompt Engineering',
  'LLM Evaluation',
  'Pandas',
  'PySpark',
  'Statistical Modeling',
  'Attribution',
  'Cohort & Funnel Analysis',
  'GA4',
  'BigQuery',
  'Looker Studio',
  'System Design',
  'FastAPI',
  'SQLGlot',
  'AST Auditing',
  'Docker',
  'GCP',
  'Azure Databricks',
  'n8n',
  'Google AGY',
  'EEG Signal Processing',
  'Brain-Computer Interfaces',
  'ROS2',
  'SLAM',
  'SKAdNetwork Measurement',
]);

const capabilityGroups = [
  { id: 'programming', title: 'Languages & Foundations' },
  { id: 'ai-ml', title: 'ML & GenAI' },
  { id: 'data', title: 'Data & Analytics' },
  { id: 'infrastructure', title: 'Engineering & Cloud' },
  { id: 'research', title: 'Specialized & Research' },
];

const researchStatus: Record<string, string> = {
  active: 'IN FOCUS',
  exploring: 'EXPLORING',
  planned: 'ON THE HORIZON',
};

function ProjectVisual({ visual }: { visual: string }) {
  if (visual === 'eeg') {
    return (
      <div className="project-art project-art--eeg">
        <iframe
          src="https://www.youtube-nocookie.com/embed/4zTdjzhOBEI?rel=0"
          title="NeuroTetris EEG brain-computer interface project video"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  if (visual === 'road') {
    return (
      <div
        className="project-art project-art--schematic"
        role="img"
        aria-label="Legolas YOLOv11 road perception telemetry schematic showing 95% mAP detection and GPS tagging"
      >
        <svg viewBox="0 0 560 315" className="schematic-svg" aria-hidden="true">
          <defs>
            <linearGradient id="roadGridGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(102,216,255,0.06)" />
              <stop offset="100%" stopColor="rgba(102,216,255,0.22)" />
            </linearGradient>
          </defs>
          {/* Telemetry frame */}
          <rect x="16" y="16" width="528" height="283" fill="rgba(7,13,31,0.72)" stroke="rgba(130,170,226,0.28)" />
          <line x1="16" y1="48" x2="544" y2="48" stroke="rgba(130,170,226,0.2)" />
          <circle cx="34" cy="32" r="4" fill="#66d8ff" />
          <text x="46" y="36" fill="#9fc4ec" fontSize="10" fontFamily="monospace">LEGOLAS · YOLOv11-EDGE · STREAM 50K+ FRAMES</text>
          <text x="430" y="36" fill="#66d8ff" fontSize="10" fontFamily="monospace">mAP@50: 0.95</text>

          {/* Horizon & road perspective */}
          <line x1="28" y1="126" x2="532" y2="126" stroke="rgba(130,170,226,0.24)" strokeDasharray="3 4" />
          <polygon points="225,126 335,126 470,286 90,286" fill="url(#roadGridGrad)" stroke="rgba(102,216,255,0.34)" />
          <line x1="280" y1="132" x2="280" y2="284" stroke="rgba(226,238,255,0.45)" strokeWidth="2" strokeDasharray="12 10" />

          {/* Primary detection bounding box */}
          <rect x="184" y="176" width="132" height="68" fill="rgba(102,216,255,0.1)" stroke="#66d8ff" strokeWidth="1.6" />
          <rect x="184" y="159" width="118" height="17" fill="#66d8ff" />
          <text x="190" y="171" fill="#07111f" fontSize="9.5" fontWeight="700" fontFamily="monospace">POTHOLE · 0.96</text>

          {/* Secondary detection bounding box */}
          <rect x="332" y="150" width="84" height="40" fill="rgba(177,154,255,0.09)" stroke="#b19aff" strokeWidth="1.3" />
          <rect x="332" y="135" width="78" height="15" fill="#b19aff" />
          <text x="337" y="146" fill="#081024" fontSize="8.5" fontWeight="700" fontFamily="monospace">CRACK · 0.91</text>

          {/* Geospatial & IoT readout */}
          <rect x="32" y="252" width="224" height="32" fill="rgba(11,20,45,0.9)" stroke="rgba(130,170,226,0.28)" />
          <text x="42" y="272" fill="#cfe2ff" fontSize="9.5" fontFamily="monospace">GPS 22.7196°N, 75.8577°E · SYNC</text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className="project-art project-art--schematic"
      role="img"
      aria-label="LinkAdin agentic research and editorial pipeline showing 29 research sources, 6D topic scoring and quote verification, deterministic plus LLM fact-checking, and human-approved LinkedIn OAuth publishing"
    >
      <svg viewBox="0 0 560 315" className="schematic-svg" aria-hidden="true">
        <rect x="16" y="16" width="528" height="283" fill="rgba(7,13,31,0.78)" stroke="rgba(130,170,226,0.28)" />
        <line x1="16" y1="48" x2="544" y2="48" stroke="rgba(130,170,226,0.2)" />
        <circle cx="34" cy="32" r="4" fill="#66d8ff" />
        <text x="46" y="36" fill="#9fc4ec" fontSize="9.8" fontFamily="monospace">LINKADIN · EDITORIAL DESK · 9 n8n WORKFLOWS</text>
        <text x="418" y="36" fill="#66d8ff" fontSize="9.8" fontFamily="monospace">SCORE GATE ≥ 80</text>

        {/* Stage 1: 29 Sources */}
        <rect x="30" y="72" width="112" height="162" fill="rgba(16,29,60,0.88)" stroke="rgba(130,170,226,0.34)" />
        <text x="40" y="93" fill="#66d8ff" fontSize="9" fontFamily="monospace">01 / INGEST (29)</text>
        <rect x="38" y="106" width="96" height="24" fill="rgba(102,216,255,0.1)" stroke="rgba(102,216,255,0.32)" />
        <text x="86" y="121" textAnchor="middle" fill="#dcebff" fontSize="7.9" fontFamily="monospace">arXiv · DeepMind</text>
        <rect x="38" y="138" width="96" height="24" fill="rgba(102,216,255,0.1)" stroke="rgba(102,216,255,0.32)" />
        <text x="86" y="153" textAnchor="middle" fill="#dcebff" fontSize="7.9" fontFamily="monospace">OpenAI · HN · RSS</text>
        <text x="40" y="186" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">Canonical URL</text>
        <text x="40" y="200" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">&amp; shingle dedup</text>

        <line x1="142" y1="153" x2="158" y2="153" stroke="#66d8ff" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points="158,149 165,153 158,157" fill="#66d8ff" />

        {/* Stage 2: 6D Rank + Verified Dossier */}
        <rect x="165" y="72" width="116" height="162" fill="rgba(20,34,72,0.92)" stroke="rgba(177,154,255,0.44)" />
        <text x="175" y="93" fill="#b19aff" fontSize="9" fontFamily="monospace">02 / DOSSIER</text>
        <rect x="175" y="106" width="96" height="28" fill="rgba(177,154,255,0.14)" stroke="rgba(177,154,255,0.38)" />
        <text x="223" y="123" textAnchor="middle" fill="#ece6ff" fontSize="8.4" fontFamily="monospace">6D Topic Score</text>
        <rect x="175" y="142" width="96" height="28" fill="rgba(102,216,255,0.12)" stroke="rgba(102,216,255,0.38)" />
        <text x="223" y="159" textAnchor="middle" fill="#d9f5ff" fontSize="8.4" fontFamily="monospace">Quote Verified</text>
        <text x="175" y="192" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">Exact source-text</text>
        <text x="175" y="206" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">grounding check</text>

        <line x1="281" y1="153" x2="297" y2="153" stroke="#66d8ff" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points="297,149 304,153 297,157" fill="#66d8ff" />

        {/* Stage 3: Voice Engine + QA */}
        <rect x="304" y="72" width="112" height="162" fill="rgba(20,34,72,0.92)" stroke="rgba(102,216,255,0.42)" />
        <text x="314" y="93" fill="#66d8ff" fontSize="9" fontFamily="monospace">03 / VOICE &amp; QA</text>
        <rect x="314" y="106" width="92" height="28" fill="rgba(102,216,255,0.12)" stroke="rgba(102,216,255,0.36)" />
        <text x="360" y="123" textAnchor="middle" fill="#e2f6ff" fontSize="8.4" fontFamily="monospace">Style Profile</text>
        <rect x="314" y="142" width="92" height="28" fill="rgba(177,154,255,0.14)" stroke="rgba(177,154,255,0.38)" />
        <text x="360" y="159" textAnchor="middle" fill="#ece6ff" fontSize="8.4" fontFamily="monospace">LLM Fact-Check</text>
        <text x="314" y="192" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">Rule guardrails</text>
        <text x="314" y="206" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">&amp; PII / URL audit</text>

        <line x1="416" y1="153" x2="432" y2="153" stroke="#66d8ff" strokeWidth="1.4" strokeDasharray="3 2" />
        <polygon points="432,149 439,153 432,157" fill="#66d8ff" />

        {/* Stage 4: Human Approval & Publish */}
        <rect x="439" y="72" width="91" height="162" fill="rgba(16,29,60,0.9)" stroke="#66d8ff" strokeWidth="1.3" />
        <text x="448" y="93" fill="#66d8ff" fontSize="9" fontFamily="monospace">04 / PUBLISH</text>
        <rect x="448" y="108" width="73" height="24" fill="#66d8ff" />
        <text x="484.5" y="123" textAnchor="middle" fill="#07111f" fontSize="8.4" fontWeight="700" fontFamily="monospace">APPROVED</text>
        <text x="448" y="154" fill="#dcebff" fontSize="8.6" fontFamily="monospace">SHA Hash</text>
        <text x="448" y="168" fill="#dcebff" fontSize="8.6" fontFamily="monospace">AES-256</text>
        <text x="448" y="196" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">LinkedIn API</text>
        <text x="448" y="210" fill="#95b0d8" fontSize="8.3" fontFamily="monospace">&amp; Analytics</text>

        {/* Style-learning feedback loop */}
        <rect x="30" y="252" width="500" height="30" fill="rgba(11,20,45,0.9)" stroke="rgba(130,170,226,0.24)" />
        <text x="44" y="271" fill="#b9ceef" fontSize="9.2" fontFamily="monospace">FEEDBACK LOOP: HUMAN EDITS ──▶ STYLE LEARNING ──▶ NEXT DRAFT</text>
      </svg>
    </div>
  );
}

export default function PortfolioStudio() {
  const workExperience = experiences.filter((experience) => experience.type === 'work');
  const allHonors = [...awards, ...milestones];

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Adityavardhan Jain, home">
          AJ<span>.</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#papers">Papers</a>
          <a href="#research">Research</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
        </nav>
        <div className="header-actions">
          <CommandPalette />
          <WikiCrawlLauncher
            liveUrl={wikiCrawl.live}
            githubUrl={wikiCrawl.github}
          />
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="live-mark" /> GOOGLE (gTECH ADS CX) <b>·</b> AI / ML <b>·</b> RESEARCH
            </p>
            <h1 id="hero-title">
              Adityavardhan <em>Jain</em>
            </h1>
            <p className="hero-role">
              Data Analytics Apprentice at Google <span>·</span> AI/ML Engineer <span>·</span> Researcher
            </p>
            <p className="hero-statement">
              Working as an Engineering Analyst in Google&apos;s Customer Experience Team on automation and Generative AI projects — building reliable systems across digital analytics, computer vision, and EEG research.
            </p>
            <ul className="hero-badges" aria-label="Key credentials">
              <li>Google · gTech Ads CX</li>
              <li>ACM Digital Library Author</li>
              <li>Smart India Hackathon Winner</li>
              <li>ACET-25 Best Paper</li>
            </ul>
            <div className="hero-links">
              <a className="button button--dark" href="#work">
                Explore selected work <ArrowDownRight size={16} />
              </a>
              <ResumeTriggerButton
                label="View embedded résumé"
                className="button button--light resume-hero-btn"
              />
              <a className="text-link" href="/Adityavardhan_Jain.pdf" download="Adityavardhan_Jain_Resume.pdf">
                Download PDF <ArrowDownRight size={14} />
              </a>
              <a className="text-link" href="#experience">
                Experience &amp; impact <ArrowRight size={15} />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social and contact links">
              <a href="https://github.com/adityavardhanjain" target="_blank" rel="noreferrer">
                <GithubIcon width={15} height={15} /> GitHub
              </a>
              <a href="https://linkedin.com/in/adityavardhanjain" target="_blank" rel="noreferrer">
                <LinkedinIcon width={15} height={15} /> LinkedIn
              </a>
              <a href="mailto:jainadityavardhan@gmail.com">
                <Mail size={15} /> jainadityavardhan@gmail.com
              </a>
              <span>Hyderabad, India</span>
            </div>
          </div>
          <div className="hero-map">
            <KnowledgeGraph map={interestsMap} />
          </div>
        </section>

        <section className="now-section section-wrap" aria-labelledby="now-title">
          <div className="now-heading">
            <span className="eyebrow">AT A GLANCE · IMPACT &amp; FOCUS</span>
            <h2 id="now-title">Where I operate</h2>
          </div>
          <div className="now-grid">
            <article>
              <span>01 / GOOGLE · AUTOMATION &amp; GENAI</span>
              <h3>Reliable AI workflows</h3>
              <p>Agentic SQL validation (0.95 determinism), automated troubleshooting prompts, and an AI co-pilot demo with 1,000+ submissions.</p>
            </article>
            <article>
              <span>02 / DIGITAL ANALYTICS</span>
              <h3>Decision systems</h3>
              <p>Multi-channel attribution, funnel modeling (4–5% CVR lift), and automated reporting pipelines (60% less manual effort).</p>
            </article>
            <article>
              <span>03 / COMPUTER VISION</span>
              <h3>Edge perception</h3>
              <p>Legolas YOLOv11 road-damage detection achieving 95% mAP across 50K+ images with GPS and IoT dashboards.</p>
            </article>
            <article>
              <span>04 / RESEARCH &amp; BCI</span>
              <h3>Published inquiry</h3>
              <p>ACM-published medical handwriting recognition and real-time EEG neural decoding with 80% gameplay accuracy.</p>
            </article>
          </div>
          <div className="build-research-think">
            <span>BUILD <i>automation, AI systems, applications</i></span>
            <span>VALIDATE <i>AST auditing, fuzzing, measurement</i></span>
            <span>RESEARCH <i>vision, neural signals, world models</i></span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-intro">
            <div>
              <span className="eyebrow">SELECTED WORK / 2023—26</span>
              <h2 id="work-title">
                From question<br />to <em>working thing.</em>
              </h2>
            </div>
            <p>
              Interactive products, neural interfaces, and perception pipelines built to make hidden structure visible and actionable.
            </p>
          </div>

          <article className="wikicrawl-feature" aria-labelledby="wikicrawl-title">
            <div className="wikicrawl-copy">
              <div className="project-kicker">
                <span>01</span>
                <span>FLAGSHIP · {wikiCrawl.period}</span>
                <span className="status-dot">LIVE PRODUCT</span>
              </div>
              <h3 id="wikicrawl-title">WikiCrawl</h3>
              <p className="wikicrawl-subtitle">Explore knowledge as a graph.</p>
              <p className="project-lede">{wikiCrawl.description}</p>
              <div className="project-links">
                <a className="button button--light" href={wikiCrawl.live} target="_blank" rel="noreferrer">
                  Launch WikiCrawl <ArrowUpRight size={15} />
                </a>
                <a className="text-link" href={wikiCrawl.github} target="_blank" rel="noreferrer">
                  View source <GithubIcon width={15} height={15} />
                </a>
              </div>
              <div className="project-facts">
                <div>
                  <span>THE PROBLEM</span>
                  <p>{wikiCrawl.problem}</p>
                </div>
                <div>
                  <span>THE BUILD</span>
                  <p>{wikiCrawl.approach}</p>
                </div>
              </div>
              <div className="tech-line">
                <span>UNDER THE HOOD</span>
                <p>{wikiCrawl.technologies.join(' · ')}</p>
              </div>
            </div>
            <WikiCrawlPreview liveUrl={wikiCrawl.live} />
          </article>

          <div className="project-stories">
            {storyProjects.map((project) => (
              <article className={`project-story project-story--${project.visual}`} key={project.id}>
                <ProjectVisual visual={project.visual} />
                <div className="project-story__copy">
                  <div className="project-kicker">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <h4>{project.title}</h4>
                  <div className="story-points">
                    <div>
                      <span>THE PROBLEM</span>
                      <p>{project.problem}</p>
                    </div>
                    <div>
                      <span>THE BUILD</span>
                      <p>{project.built}</p>
                    </div>
                  </div>
                  <p className="story-stack">{project.stack.join(' · ')}</p>
                  {(project.href || project.github) && (
                    <div className="story-actions">
                      {project.href && (
                        <a
                          className="text-link"
                          href={project.href}
                          target={project.external ? '_blank' : undefined}
                          rel={project.external ? 'noreferrer' : undefined}
                        >
                          {project.ctaLabel}{' '}
                          {project.external ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        </a>
                      )}
                      {project.github && project.github !== project.href && (
                        <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
                          GitHub source <GithubIcon width={14} height={14} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {additionalProjects.length > 0 && (
            <div className="more-projects" aria-label="Additional projects">
              <span className="more-projects__label">ADDITIONAL RESEARCH PROTOTYPES</span>
              <div className="more-projects__grid">
                {additionalProjects.map((project) => (
                  <article className="more-project-card" key={project.id}>
                    <div className="more-project-card__head">
                      <h3>{project.title}</h3>
                    </div>
                    <p>{project.description}</p>
                    <span>{project.technologies.slice(0, 5).join(' · ')}</span>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="experience-section section-wrap" id="experience" aria-labelledby="experience-title">
          <div className="section-intro">
            <div>
              <span className="eyebrow">CAREER / FIELD LOG</span>
              <h2 id="experience-title">
                A path through<br /><em>real systems.</em>
              </h2>
            </div>
            <p>
              From EEG signal research and edge computer vision to digital analytics and Generative AI automation at Google.
            </p>
          </div>

          <CareerTimeline items={workExperience} />

          <div className="career-education">
            <span>EDUCATION · MAY 2025</span>
            <strong>Indore Institute of Science and Technology, Indore</strong>
            <span>B.Tech., AI &amp; Machine Learning · CGPA 8.03 / 10</span>
          </div>

          <div className="credentials-grid" aria-label="Awards, leadership, and certifications">
            <div className="credentials-column">
              <span className="credentials-column__label">AWARDS &amp; HONORS</span>
              <div className="credentials-list">
                {allHonors.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div className="credential-item__meta">
                      <span>{item.year}</span>
                      <span>{item.organization}</span>
                    </div>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </article>
                ))}
              </div>
            </div>

            <div className="credentials-column">
              <span className="credentials-column__label">LEADERSHIP &amp; COMMUNITY</span>
              <div className="credentials-list">
                {leadership.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div className="credential-item__meta">
                      <span>{item.year}</span>
                      <span>{item.organization}</span>
                    </div>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </article>
                ))}
              </div>

              <span className="credentials-column__label credentials-column__label--spaced">
                CERTIFICATIONS
              </span>
              <div className="credentials-list">
                {certifications.map((item) => (
                  <article className="credential-item" key={item.id}>
                    <div className="credential-item__meta">
                      <span>{item.year}</span>
                      <span>{item.organization}</span>
                    </div>
                    <strong>{item.title}</strong>
                    <small>{item.description}</small>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="papers-section section-wrap" id="papers" aria-labelledby="papers-title">
          <div className="section-intro section-intro--light">
            <div>
              <span className="eyebrow">SELECTED PUBLICATIONS</span>
              <h2 id="papers-title">
                Research made<br /><em>public.</em>
              </h2>
            </div>
            <p>
              Peer-reviewed work in medical-document intelligence (ACM Digital Library) and neural signals, including an award-winning EEG study.
            </p>
          </div>
          <div className="publication-list">
            {publications.map((publication) => (
              <article className="publication" key={publication.id}>
                {publication.id === 'neural-signatures' && (
                  <span className="publication-award">BEST PAPER AWARD · ACET-25</span>
                )}
                {publication.id === 'eeg-doctors' && (
                  <span className="publication-award publication-award--acm">ACM DIGITAL LIBRARY</span>
                )}
                <div>
                  <h3>{publication.title}</h3>
                  <p>{publication.description}</p>
                </div>
                <div className="publication-meta">
                  <span>{publication.venue}</span>
                  <span>{publication.year}</span>
                </div>
                {publication.id === 'eeg-doctors' && publication.link && (
                  <a href={publication.link} target="_blank" rel="noreferrer" aria-label="Open ACM publication DOI">
                    Read DOI <ArrowUpRight size={14} />
                  </a>
                )}
                {publication.id === 'neural-signatures' && publication.link && (
                  <a href={publication.link} target="_blank" rel="noreferrer" aria-label="View credential on LinkedIn">
                    Credential <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="research-section section-wrap" id="research" aria-labelledby="research-title">
          <div className="section-intro section-intro--light">
            <div>
              <span className="eyebrow">RESEARCH LAB / OPEN QUESTIONS</span>
              <h2 id="research-title">
                A laboratory<br />without <em>walls.</em>
              </h2>
            </div>
            <p>
              Directions I actively investigate alongside applied engineering — spanning world models, deterministic verification, and neural interfaces.
            </p>
          </div>
          <div className="research-layout">
            <div className="research-agenda">
              <div className="research-agenda__heading">
                <span>THE RESEARCH MAP</span>
                <span>{String(researchDirections.length).padStart(2, '0')} DIRECTIONS</span>
              </div>
              {researchDirections.map((direction, index) => (
                <details
                  className="research-item"
                  key={direction.id}
                  open={direction.id === 'llm-verification'}
                >
                  <summary>
                    <span className="research-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="research-name">{direction.title}</span>
                    <span className="research-state">{researchStatus[direction.status]}</span>
                    <span className="research-plus" aria-hidden="true">+</span>
                  </summary>
                  <p>{direction.description}</p>
                </details>
              ))}
            </div>
            <article className="research-question">
              <span className="eyebrow">
                CURRENT RESEARCH QUESTION <i>·</i> CONCEPT
              </span>
              <h3>Can a language model help a simulated world stay coherent?</h3>
              <p className="question-main">{currentResearchTransmission.summary}</p>
              <div className="question-grid">
                <div>
                  <span>HYPOTHESIS</span>
                  <p>An external model may help reason over events and flag conflicts with explicit world rules.</p>
                </div>
                <div>
                  <span>SYSTEM CONCEPT</span>
                  <p>A deterministic simulation produces events; a language model reviews them against stated constraints.</p>
                </div>
                <div>
                  <span>OPEN QUESTIONS</span>
                  <p>How should verification be measured? Where does model uncertainty belong in the loop?</p>
                </div>
              </div>
              <span className="concept-note">A question to investigate, not a result.</span>
            </article>
          </div>
        </section>

        <section className="capabilities-section section-wrap" id="skills" aria-labelledby="capabilities-title">
          <div className="capabilities-heading">
            <span className="eyebrow">PRACTICE / TECHNICAL SKILLS</span>
            <h2 id="capabilities-title">A working toolkit.</h2>
            <p>
              Organized across the five domains I build in daily — highlighted pills mark primary resume stack.
            </p>
          </div>
          <div className="capability-grid">
            {capabilityGroups.map((group) => {
              const source = skills.find((category) => category.id === group.id);
              if (!source) return null;
              return (
                <article className="capability-group" key={group.id}>
                  <span>{group.title}</span>
                  <ul className="capability-tags">
                    {source.skills.map((skill) => (
                      <li
                        key={skill}
                        className={coreSkillHighlights.has(skill) ? 'is-core' : undefined}
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
          <span className="eyebrow">A NOTE ON APPROACH</span>
          <div className="about-layout">
            <h2 id="about-title">
              Curiosity is only useful when you <em>build with it.</em>
            </h2>
            <div>
              <p>
                I move between analysis, engineering, and research because useful systems rarely stay inside one discipline. I like taking a question from a paper, a dataset, or a real environment and making something people can inspect and rely on.
              </p>
              <p>
                The through-line is how machines interpret the world: through structured data, vision, language, or signals from the brain.
              </p>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
          <span className="eyebrow">OPEN CHANNEL</span>
          <h2 id="contact-title">
            Building something<br /><em>interesting?</em>
          </h2>
          <p>Automation &amp; Generative AI. Analytics systems. Computer vision. Research collaborations.</p>
          <a className="contact-cta" href="mailto:jainadityavardhan@gmail.com">
            Start a conversation <ArrowUpRight size={18} />
          </a>
          <div className="contact-socials">
            <a href="mailto:jainadityavardhan@gmail.com">
              <Mail size={15} /> jainadityavardhan@gmail.com
            </a>
            <a href="tel:+918319963737">
              <Phone size={15} /> +91 83199 63737
            </a>
            <a href="https://linkedin.com/in/adityavardhanjain" target="_blank" rel="noreferrer">
              <LinkedinIcon width={15} height={15} /> LinkedIn
            </a>
            <a href="https://github.com/adityavardhanjain" target="_blank" rel="noreferrer">
              <GithubIcon width={15} height={15} /> GitHub
            </a>
            <ResumeTriggerButton label="Embedded résumé" className="contact-resume-btn" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#home">
          AJ<span>.</span>
        </a>
        <span>GOOGLE (gTECH ADS CX) · AI / ML · RESEARCH · HYDERABAD, INDIA</span>
        <span>© {new Date().getFullYear()} Adityavardhan Jain</span>
      </footer>

      <ResumeModal />
    </>
  );
}
