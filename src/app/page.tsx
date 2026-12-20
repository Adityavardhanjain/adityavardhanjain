import Image from 'next/image';
import Navbar from '@/components/Navbar';
import NeuralCanvas from '@/components/NeuralCanvas';
import ExperienceTabs from '@/components/ExperienceTabs';
import ProjectsShowcase from '@/components/ProjectsShowcase';

const TECH_STACK = [
  'Python & SQL',
  'BigQuery & GA4',
  'PyTorch & YOLOv11',
  'Agentic AI & n8n',
  'Next.js & TypeScript',
  'OpenBCI & EEG',
];

const PROJECT_CARDS = [
  {
    title: 'Legolas — Edge Vision',
    description:
      'YOLOv11 pothole detection and geospatial GPS tagging system deployed on edge hardware across 50K+ road images, reaching 95% mAP.',
    tech: 'Python · YOLOv11 · Edge IoT · GPS Telemetry',
    context: 'Codenscious Technologies',
  },
  {
    title: 'WikiCrawl',
    description:
      'Interactive multi-hop Wikipedia knowledge-graph explorer with bounded traversal and built-in caching for smooth browser rendering.',
    tech: 'Next.js · TypeScript · Graph Traversal · Caching',
    liveUrl: 'https://wiki-crawl.vercel.app',
    codeUrl: 'https://github.com/Adityavardhanjain/WikiCrawl',
  },
  {
    title: 'LinkAdin',
    description:
      'Personal LinkedIn research and editorial desk pulling 29 primary sources through 9 n8n workflows, quote verification, and hash-bound human approval.',
    tech: 'Next.js · TypeScript · Agentic AI · n8n · Supabase',
    liveUrl: 'https://link-adin.vercel.app',
    codeUrl: 'https://github.com/Adityavardhanjain/LinkAdin',
  },
];

const MOMENTS = [
  {
    src: '/images/google-office.jpg',
    alt: 'Adityavardhan Jain at the Google office',
    caption: 'Google Hyderabad — gTech Ads CX, Apps',
    pos: '50% 50%',
  },
  {
    src: '/images/google-session.jpg',
    alt: 'Speaking at a Google India Apprenticeships session',
    caption: 'Speaking at Google India Apprenticeships',
    pos: '50% 72%',
  },
  {
    src: '/images/bci-gear.jpg',
    alt: 'Fitted with the OpenBCI UltraCortex EEG headset',
    caption: 'Calibrating the OpenBCI headset for NeuroTetris',
    pos: '50% 30%',
  },
  {
    src: '/images/sih-winner.jpg',
    alt: 'Holding the Smart India Hackathon 2023 trophy and prize cheque',
    caption: 'Smart India Hackathon 2023 — National Winner',
    pos: '50% 18%',
  },
  {
    src: '/images/legolas-team.jpg',
    alt: 'With the engineering team holding the Legolas edge-vision hardware',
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
              hi, <span className="accent">aditya</span> here.
              <span className="hero__cursor" aria-hidden="true">
                |
              </span>
            </h1>

            <p className="hero__subtitle">
              I build AI systems, analytics pipelines, and neural interfaces.
            </p>

            <p className="hero__bio">
              I&apos;m a Data Analytics Apprentice at Google (gTech Ads CX, Apps) in Hyderabad,
              working on automation and Generative AI. Previously I built computer vision hardware,
              EEG brain-computer interfaces, and large-scale analytics workflows.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="mailto:jainadityavardhan@gmail.com">
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Say hi!
              </a>
              <a
                className="btn btn--ghost"
                href="/Adityavardhan_Jain.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume (PDF) ↗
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
                I&apos;m currently a <strong>Data Analytics Apprentice</strong> at{' '}
                <strong className="accent">Google</strong>, where I work on agentic SQL validation,
                proactive AI tooling, and analytics troubleshooting across Ads CX. I hold a B.Tech
                in Computer Science &amp; Engineering from the Indore Institute of Science and
                Technology.
              </p>
              <p>
                Across industry and research, I like working where noisy real-world signals meet
                reliable software—from filtering live OpenBCI brainwaves for{' '}
                <strong>NeuroTetris</strong> to deploying YOLOv11 edge vision on roads and building
                multi-source editorial agents.
              </p>

              <p className="about-stack-label">Technologies I work with regularly:</p>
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
                  alt="Portrait of Adityavardhan Jain"
                  fill
                  priority
                  sizes="(max-width: 780px) 280px, 320px"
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

          <div className="project-cards" aria-label="Selected engineering builds">
            {PROJECT_CARDS.map((card) => (
              <article className="project-card" key={card.title}>
                <div className="project-card__top">
                  <svg
                    className="project-card__folder"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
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
                        aria-label={`${card.title} live demo`}
                        title="Live demo"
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
                    {card.context && <span className="project-card__tag">{card.context}</span>}
                  </div>
                </div>

                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="project-card__tech">{card.tech}</span>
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
                <span className="accent">ACM Digital Library</span>
                <span>Peer-reviewed paper</span>
              </div>
              <h3>Predicting Visual Stimuli and Cognitive Processes from EEG Data</h3>
              <p>
                Deep learning and signal-processing study decoding visual stimuli and cognitive
                states directly from non-invasive EEG recordings.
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
              <h3>Inferring Cognitive Processes through Deep Learning on EEG Signals</h3>
              <p>
                Investigated the cognitive signatures of voluntary actions using statistical
                analysis and deep neural architectures; awarded Best Paper at ACET-25.
              </p>
            </article>
          </div>

          <div className="credentials-grid">
            <div className="credential-box">
              <h3>Education</h3>
              <p className="credential-box__primary">
                B.Tech in Computer Science &amp; Engineering
              </p>
              <p className="credential-box__sub">
                Indore Institute of Science and Technology · 2021 – 2025
              </p>
            </div>

            <div className="credential-box">
              <h3>Honours &amp; Recognition</h3>
              <ul className="credential-list">
                <li>
                  <strong>Smart India Hackathon 2023 National Winner</strong> — ₹1,00,000 prize
                  (Team 818_Contagious Tech)
                </li>
                <li>
                  <strong>3 Peer Bonuses at Google</strong> — automation &amp; analytics impact
                </li>
                <li>
                  <strong>Spot Award at Tatvic Analytics</strong> — data quality &amp; workflow
                  automation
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
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 330px"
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
        <div className="site-footer__links">
          <a href="mailto:jainadityavardhan@gmail.com">Email</a>
          <a href="https://github.com/adityavardhanjain" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/adityavardhanjain" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="/Adityavardhan_Jain.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </footer>
    </>
  );
}
