import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import NeuralCanvas from '@/components/NeuralCanvas';
import ExperienceTabs from '@/components/ExperienceTabs';
import ProjectsShowcase from '@/components/ProjectsShowcase';

const TECH_STACK = [
  'Python, SQL, TypeScript & Rust',
  'Agentic AI, RAG & LLM Eval',
  'PyTorch, OpenCV & YOLO',
  'GCP, Databricks & SQLGlot',
  'GA4, Looker Studio & PySpark',
  'EEG / BCI, ROS2 & SLAM',
];

const PROJECT_CARDS: {
  title: string;
  description: string;
  tags: string[];
  context?: string;
  liveUrl?: string;
  liveLabel?: string;
  codeUrl?: string;
}[] = [
  {
    title: 'InferX — LLM Inference Engine',
    description:
      'Zero-wrapper LLM inference engine built from scratch in Rust, C++20 SIMD (AVX2/F16C/AVX-VNNI), and CUDA with PagedAttention Copy-on-Write prefix caching, continuous batching, and lossless speculative decoding.',
    tags: ['Rust', 'C++20 SIMD', 'CUDA', 'PagedAttention', 'Speculative Decoding'],
    context: 'Open Source',
    codeUrl: 'https://github.com/Adityavardhanjain/InferX',
  },
  {
    title: 'Legolas — Edge Vision',
    description:
      'YOLOv11 pothole detection and geospatial GPS tagging system deployed on edge hardware across 50K+ road images, reaching 95% mAP.',
    tags: ['Python', 'YOLOv11', 'Edge IoT', 'ROS2', 'SLAM'],
    context: 'Codenscious',
  },
  {
    title: 'Deterministic NL2SQL',
    description:
      'Deterministic NL2SQL validation library using SQLGlot AST auditing and semantic checks integrated into conversational analytics and testing pipelines to improve accuracy and consistency in agentic SQL generation.',
    tags: ['Python', 'SQLGlot', 'AST Auditing', 'BigQuery', 'LLM Eval'],
    context: 'Google · Ads CX',
  },
  {
    title: 'Clinical Handwriting OCR',
    description:
      'Deep learning OCR and NLP ambiguity-handling pipeline built to decode complex handwritten doctor prescriptions and medical records.',
    tags: ['PyTorch', 'OpenCV', 'OCR', 'NLP'],
    context: 'ACM · Jun 2026',
    liveUrl: 'https://doi.org/10.1145/3793449.3793517',
    liveLabel: 'Read paper',
  },
];

const MOMENTS = [
  {
    src: '/images/google-office.jpg',
    alt: 'Adityavardhan Jain at the Google Hyderabad office',
    caption: 'Google Hyderabad — gTech Ads CX, Apps',
    pos: '50% 50%',
  },
  {
    src: '/images/google-session.jpg',
    alt: 'Adityavardhan Jain speaking at a Google India Apprenticeships session',
    caption: 'Speaking at Google India Apprenticeships',
    pos: '50% 72%',
  },
  {
    src: '/images/bci-gear.jpg',
    alt: 'Adityavardhan Jain fitted with the OpenBCI UltraCortex EEG headset',
    caption: 'Calibrating the OpenBCI headset for NeuroTetris',
    pos: '50% 30%',
  },
  {
    src: '/images/sih-winner.jpg',
    alt: 'Adityavardhan Jain holding the Smart India Hackathon 2023 trophy',
    caption: 'Smart India Hackathon 2023 — National Winner (MoD)',
    pos: '50% 18%',
  },
  {
    src: '/images/legolas-team.jpg',
    alt: 'Adityavardhan Jain with the engineering team holding the Legolas hardware',
    caption: 'Team & hardware prototype for Legolas',
    pos: '50% 0%',
  },
  {
    src: '/images/tiecon-summit.jpg',
    alt: 'Adityavardhan Jain at TiECON 2024 Madhya Pradesh',
    caption: 'TiECON 2024 Entrepreneurship Summit',
    pos: '50% 16%',
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="site-main">
        {/* Hero */}
        <section id="intro" className="hero" aria-label="Introduction">
          <div className="hero__canvas">
            <NeuralCanvas />
          </div>

          <div className="hero__content">
            <h1 className="hero__title">
              <span className="hero__kicker">Adityavardhan Jain · Google Ads CX</span>{' '}
              <span className="hero__greeting">
                Hi, <span className="accent">adi</span> here
                <span className="hero__cursor" aria-hidden="true">
                  |
                </span>
              </span>
            </h1>

            <p className="hero__subtitle">
              I build Agentic AI systems, CX automations, and applied ML pipelines.
            </p>

            <p className="hero__bio">
              Working at Google as a Data Analytics Apprentice in gTech Ads CX, contributing to
              engineering, analytics, Adtech troubleshooting, CX automation, and Agentic AI.
              ACM-published author, Smart India Hackathon Winner, Anthropic Certified AI Architect,
              and Google Certified Advanced Data Analyst.
            </p>

            <div className="hero__actions">
              <Link className="btn btn--primary" href="/resume">
                Resume →
              </Link>
              <a className="btn btn--ghost" href="#projects">
                View projects ↓
              </a>
            </div>
          </div>
        </section>

        {/* / about me */}
        <section id="about" className="section">
          <div className="section__header">
            <h2>
              <span className="accent">/</span> about me
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I&apos;m <strong>Adityavardhan Jain</strong>, a{' '}
                <strong>Data Analytics Apprentice</strong> on{' '}
                <strong className="accent">Google&apos;s</strong> Customer Experience team (gTech
                Ads CX, Apps) in Hyderabad, where I work on engineering and analytics
                projects—building deterministic NL2SQL validation libraries, agentic evaluation
                benchmarks, and customer support automations alongside Adtech root-cause analysis.
              </p>
              <p>
                I graduated with a <strong>B.Tech. in AI &amp; Machine Learning</strong>{' '}
                (CGPA 8.03/10) from Indore Institute of Science and Technology, with prior
                experience across digital analytics on Azure Databricks &amp; GCP (Tatvic), edge
                YOLOv11 computer vision (Codenscious), and EEG cognitive research (CARE · IIST).
              </p>

              <p className="about-stack-label">Core stack &amp; domains:</p>
              <ul className="tech-grid">
                {TECH_STACK.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="about-portrait">
              <div className="portrait-frame">
                <Image
                  src="/images/portrait.jpg"
                  alt="Adityavardhan Jain — Data Analytics Apprentice at Google"
                  fill
                  priority
                  sizes="(max-width: 640px) 112px, 320px"
                  style={{ objectFit: 'cover', objectPosition: '50% 18%' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* / experience */}
        <section id="experience" className="section">
          <div className="section__header">
            <h2>
              <span className="accent">/</span> experience
            </h2>
          </div>

          <ExperienceTabs />
        </section>

        {/* / projects */}
        <section id="projects" className="section">
          <div className="section__header">
            <h2>
              <span className="accent">/</span> projects
            </h2>
          </div>

          <ProjectsShowcase />

          <div className="project-cards" aria-label="More engineering builds">
            {PROJECT_CARDS.map((card) => (
              <article className="project-card" key={card.title}>
                <div className="project-card__top">
                  <svg
                    className="project-card__folder"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>

                  <div className="project-card__links">
                    {card.context && <span className="project-card__tag">{card.context}</span>}
                    {card.codeUrl && (
                      <a
                        href={card.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${card.title} GitHub repository`}
                        title="Source code"
                      >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.71 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                        </svg>
                      </a>
                    )}
                    {card.liveUrl && (
                      <a
                        href={card.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${card.title} external link`}
                        title={card.liveLabel ?? 'Open link'}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="project-card__tags" aria-label="Technologies">
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* / research & awards */}
        <section id="research" className="section">
          <div className="section__header">
            <h2>
              <span className="accent">/</span> research &amp; awards
            </h2>
          </div>

          <div className="research-grid">
            <article className="research-card">
              <div className="research-card__meta">
                <span className="accent">ACM Digital Library · Jun 2026</span>
                <span>Peer-reviewed paper</span>
              </div>
              <h3>
                A Method for Doctor&apos;s Handwritten Text Recognition by Utilizing Deep Learning
                and Ambiguity Handling
              </h3>
              <p>
                Co-authored and presented research applying computer vision, OCR, and NLP ambiguity
                handling to decode complex handwritten clinical prescriptions and medical records.
              </p>
              <a
                className="research-card__link"
                href="https://doi.org/10.1145/3793449.3793517"
                target="_blank"
                rel="noreferrer"
              >
                Read paper · DOI 10.1145/3793449.3793517 ↗
              </a>
            </article>

            <article className="research-card">
              <div className="research-card__meta">
                <span className="accent">ACET-25 · Best Paper Award</span>
                <span>CARE, IIST</span>
              </div>
              <h3>
                Neural Signatures of Eye Blinking: EEG Analysis for Inferencing Complex Cognitive
                Processes
              </h3>
              <p>
                Applied signal processing, statistical modeling, and deep learning to non-invasive
                EEG recordings to infer cognitive load and voluntary action patterns.
              </p>
              <span className="research-card__venue">
                Best Paper · ACET-25 Conference Proceedings
              </span>
            </article>
          </div>

          <div className="credentials-grid">
            <div className="credential-box">
              <h3>Education &amp; Certifications</h3>
              <p className="credential-box__primary">
                B.Tech., AI &amp; Machine Learning (CGPA 8.03/10)
              </p>
              <p className="credential-box__sub">
                Indore Institute of Science and Technology, Indore · May 2025
              </p>
              <ul className="credential-list" style={{ marginTop: '14px' }}>
                <li>
                  <strong>Anthropic Claude Certified Architect – Foundations (CCAR-F)</strong>
                </li>
                <li>
                  <strong>Google Advanced Data Analytics Professional</strong>
                </li>
                <li>
                  <strong>Google AI Professional</strong>
                </li>
              </ul>
            </div>

            <div className="credential-box">
              <h3>Awards &amp; Leadership</h3>
              <ul className="credential-list">
                <li>
                  <strong>Winner, Smart India Hackathon 2023 (Software)</strong> — Ministry of
                  Defence&apos;s Human Target Detection, Tracking &amp; Pose Estimation problem
                  statement
                </li>
                <li>
                  <strong>Spot Award at Tatvic Analytics</strong>
                </li>
                <li>
                  <strong>Google Developer Student Clubs (GDSC) Lead</strong> (2023–24) ·{' '}
                  <strong>CodeChef IIST Chapter Lead</strong> (2024–25)
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* / moments */}
        <section id="moments" className="section">
          <div className="section__header">
            <h2>
              <span className="accent">/</span> moments
            </h2>
          </div>

          <div className="moments-grid">
            {MOMENTS.map((item) => (
              <figure className="moment-card" key={item.src}>
                <div className="moment-card__img">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 960px) 50vw, 330px"
                    style={{ objectFit: 'cover', objectPosition: item.pos }}
                  />
                </div>
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Built by Adityavardhan Jain · Hyderabad, India</p>
        <p>Views and opinions expressed on this site are my own and not those of my employer.</p>
        <div className="site-footer__links">
          <a href="mailto:jainadityavardhan@gmail.com">Email</a>
          <a href="https://github.com/adityavardhanjain" target="_blank" rel="me noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/adityavardhanjain" target="_blank" rel="me noreferrer">
            LinkedIn
          </a>
          <Link href="/resume">Resume</Link>
        </div>
      </footer>
    </>
  );
}
