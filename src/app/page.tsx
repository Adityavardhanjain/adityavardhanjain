import Image from 'next/image';
import LinkAdinDiagram from '@/components/LinkAdinDiagram';
import WikiCrawlFrame from '@/components/WikiCrawlFrame';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="page-shell">
        <nav className="top-nav" aria-label="Page sections">
          <a className="brand-stamp" href="#main-content" aria-label="Adityavardhan Jain">
            AJ
          </a>
          <div className="top-nav__links">
            <a href="#projects">Projects</a>
            <a href="#publications">Publications</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education &amp; Awards</a>
          </div>
          <a
            className="top-nav__resume"
            href="/Adityavardhan_Jain.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume (PDF)
          </a>
        </nav>

        <main id="main-content">
          {/* 1. Intro Spread */}
          <header className="intro-spread">
            <div className="intro-copy">
              <h1>Adityavardhan Jain</h1>
              <div className="intro-rule" aria-hidden="true" />
              <p className="intro-bio">
                I am a Data Analytics Apprentice at Google, working as an Engineering Analyst in the
                Customer Experience team on automation and Generative AI projects. Previously I
                worked in digital analytics, computer vision, and EEG research; I am an
                ACM-published author and Smart India Hackathon winner.
              </p>
              <ul className="intro-links" aria-label="Primary links">
                <li>
                  <a
                    className="resume-cta"
                    href="/Adityavardhan_Jain.pdf"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Resume (PDF)
                  </a>
                </li>
                <li>
                  <a href="https://github.com/adityavardhanjain" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/adityavardhanjain" target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:jainadityavardhan@gmail.com">jainadityavardhan@gmail.com</a>
                </li>
              </ul>
            </div>

            <aside className="intro-aside">
              <div className="intro-portrait">
                <div className="intro-portrait__inner">
                  <Image
                    src="/images/portrait.jpg"
                    alt="Portrait of Adityavardhan Jain"
                    fill
                    sizes="(max-width: 900px) 180px, 260px"
                    priority
                    className="portrait-img"
                  />
                </div>
              </div>
              <dl className="intro-facts">
                <div>
                  <dt>Role</dt>
                  <dd>Data Analytics Apprentice, Google</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Hyderabad, India</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Automation, GenAI, Analytics &amp; BCI</dd>
                </div>
              </dl>
            </aside>
          </header>

          {/* 2. Projects */}
          <section className="section-block" id="projects" aria-labelledby="projects-heading">
            <div className="section-header">
              <span className="section-num">01</span>
              <h2 id="projects-heading">Projects</h2>
            </div>

            <article className="project-spread" aria-labelledby="neurotetris-title">
              <div className="project-head">
                <h3 id="neurotetris-title">NeuroTetris</h3>
                <div className="project-links">
                  <a href="https://youtu.be/4zTdjzhOBEI" target="_blank" rel="noreferrer">
                    Demo recording
                  </a>
                </div>
              </div>

              <div className="project-media-row">
                <figure className="project-figure">
                  <div className="neuro-media">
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
                    <div className="photo-matte photo-matte--stretch">
                      <div className="photo-frame photo-frame--bci">
                        <Image
                          src="/images/bci-gear.jpg"
                          alt="Adityavardhan Jain fitted with the OpenBCI UltraCortex EEG headset in the lab"
                          fill
                          sizes="(max-width: 900px) 100vw, 380px"
                          className="photo-img photo-img--bci"
                        />
                      </div>
                    </div>
                  </div>
                  <figcaption>
                    Figure 1 — Live EEG gameplay recording alongside fitting the OpenBCI headset in
                    the lab.
                  </figcaption>
                </figure>
              </div>

              <div className="project-text-grid">
                <p className="project-summary">
                  A brain-computer interface that filters live OpenBCI EEG signals, extracts
                  features, and runs an ML pipeline for real-time Tetris control and outcome
                  prediction.
                </p>
                <dl className="project-notes">
                  <div>
                    <dt>Hard decision</dt>
                    <dd>
                      Working with non-invasive BCI hardware and noisy live EEG streams was the main
                      bottleneck—I prioritized strict signal filtering and feature extraction ahead
                      of model complexity so real-time classification stayed reliable.
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      <mark>80% win/loss accuracy</mark> with real-time game control.
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <article className="project-spread" aria-labelledby="wikicrawl-title">
              <div className="project-head">
                <h3 id="wikicrawl-title">WikiCrawl</h3>
                <div className="project-links">
                  <a href="https://wiki-crawl.vercel.app" target="_blank" rel="noreferrer">
                    Live demo
                  </a>
                  <a
                    href="https://github.com/Adityavardhanjain/WikiCrawl"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code
                  </a>
                </div>
              </div>

              <figure className="project-figure">
                <WikiCrawlFrame />
                <figcaption>Figure 2 — Live WikiCrawl graph explorer.</figcaption>
              </figure>

              <div className="project-text-grid">
                <p className="project-summary">
                  A web crawler and interactive graph explorer mapping Wikipedia links with caching
                  and scalable rendering.
                </p>
                <dl className="project-notes">
                  <div>
                    <dt>Hard decision</dt>
                    <dd>
                      I built caching directly into the crawler and bounded crawl depth and node
                      expansion so repeated link lookups stay fast and graph rendering stays
                      responsive as neighborhoods fan out.
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      Deployed live as an interactive browser explorer that maps multi-hop Wikipedia
                      topic graphs on demand.
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <article className="project-spread" aria-labelledby="linkadin-title">
              <div className="project-head">
                <h3 id="linkadin-title">LinkAdin</h3>
                <div className="project-links">
                  <a href="https://link-adin.vercel.app" target="_blank" rel="noreferrer">
                    Live app
                  </a>
                  <a
                    href="https://github.com/Adityavardhanjain/LinkAdin"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code
                  </a>
                </div>
              </div>

              <figure className="project-figure">
                <LinkAdinDiagram />
                <figcaption>
                  Figure 3 — LinkAdin: daily ingestion, quote verification, and human-gated
                  publishing.
                </figcaption>
              </figure>

              <div className="project-text-grid">
                <div>
                  <p className="project-summary">
                    A personal LinkedIn research and publishing agent pulling daily updates from 29
                    sources (arXiv, DeepMind, OpenAI, NASA, HN, GitHub, RSS) into quote-verified
                    dossiers, voice-matched drafts, and nine <code>n8n</code> workflows.
                  </p>
                  <blockquote className="pull-quote">
                    <p>&ldquo;Two excellent posts a week beat seven mediocre ones.&rdquo;</p>
                    <footer>— from the LinkAdin README</footer>
                  </blockquote>
                </div>
                <dl className="project-notes">
                  <div>
                    <dt>Hard decision</dt>
                    <dd>
                      I designed it to comfortably produce zero posts on a given day—using mandatory
                      quality gates, an 80-point threshold, and hash-bound human approval so nothing
                      auto-publishes.
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      Runs live across <mark>29 research sources</mark> and nine workflows, verifying quotes
                      against retrieved source text and holding failing drafts automatically before
                      human review.
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          </section>

          {/* 3. Publications */}
          <section
            className="section-split"
            id="publications"
            aria-labelledby="publications-heading"
          >
            <div className="section-rail">
              <span className="section-num">02</span>
              <h2 id="publications-heading">Publications</h2>
            </div>

            <ul className="ledger-list">
              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>Jun 2026</span>
                  <span>ACM Digital Library</span>
                  <a
                    href="https://doi.org/10.1145/3793449.3793517"
                    target="_blank"
                    rel="noreferrer"
                  >
                    DOI
                  </a>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">
                    A Method for Doctor&apos;s Handwritten Text Recognition by Utilizing Deep
                    Learning and Ambiguity Handling
                  </h3>
                  <p className="entry-desc">
                    Co-authored and presented a computer vision, OCR, and NLP approach for reading
                    handwritten medical records.
                  </p>
                </div>
              </li>

              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>2025</span>
                  <span>ACET-25</span>
                  <span className="ledger-badge">Best Paper Award</span>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">
                    Neural Signatures of Eye Blinking: EEG Analysis for Inferencing Complex
                    Cognitive Processes
                  </h3>
                  <p className="entry-desc">
                    Applied signal processing and EEG analysis to infer complex cognitive processes
                    during voluntary actions.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* 4. Experience */}
          <section className="section-split" id="experience" aria-labelledby="experience-heading">
            <div className="section-rail">
              <span className="section-num">03</span>
              <h2 id="experience-heading">Experience</h2>
            </div>

            <ul className="ledger-list">
              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>Mar 2026 – Present</span>
                  <span>Hyderabad</span>
                  <span className="ledger-badge">Current role</span>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">
                    Data Analytics Apprentice, Google (gTech Ads CX, Apps)
                  </h3>
                  <p className="entry-desc">
                    Built a hybrid SQL validation library (<code>SQLGlot</code> AST auditing,
                    metamorphic fuzzing, dynamic schemas) reaching a{' '}
                    <mark>0.95 determinism score</mark> and a proactive AI
                    co-pilot demo with 1,000+ submissions. Resolved 50+ ad-measurement escalations
                    (traffic, attribution, SKAdNetwork) and automated troubleshooting prompts.
                  </p>
                  <figure className="inline-figure">
                    <div className="photo-pair">
                      <div className="photo-matte">
                        <div className="photo-frame photo-frame--landscape">
                          <Image
                            src="/images/google-office.jpg"
                            alt="Adityavardhan Jain at the Google office"
                            fill
                            sizes="(max-width: 900px) 100vw, 340px"
                            className="photo-img"
                          />
                        </div>
                      </div>
                      <div className="photo-matte">
                        <div className="photo-frame photo-frame--landscape">
                          <Image
                            src="/images/google-session.jpg"
                            alt="Adityavardhan Jain presenting a session at the Google office for India Apprenticeships"
                            fill
                            sizes="(max-width: 900px) 100vw, 340px"
                            className="photo-img photo-img--session"
                          />
                        </div>
                      </div>
                    </div>
                    <figcaption>
                      At the Google office and presenting a session for Google India
                      Apprenticeships.
                    </figcaption>
                  </figure>
                </div>
              </li>

              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>Dec 2024 – Mar 2026</span>
                  <span>Ahmedabad</span>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">Digital Analyst, Tatvic Analytics</h3>
                  <p className="entry-desc">
                    Lifted conversion rates <mark>4–5%</mark> through multi-channel GA4, BigQuery, and
                    SQL analysis, cut manual reporting effort <mark>60%</mark> with <code>n8n</code> and
                    Google Agentspace, and
                    reduced data discrepancies 80–90% and pipeline latency 12%.
                  </p>
                </div>
              </li>

              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>Jul 2024 – Dec 2024</span>
                  <span>Indore</span>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">
                    Computer Vision and Data Engineer, Codenscious Technologies
                  </h3>
                  <p className="entry-desc">
                    Developed Legolas, a <code>YOLOv11</code> pothole-detection system with geospatial
                    tagging achieving <mark>95% mAP</mark> across a 50K+ image pipeline with IoT
                    dashboards, and
                    evaluated localization via SLAM and ROS2 simulations.
                  </p>
                  <figure className="inline-figure inline-figure--single">
                    <div className="photo-matte">
                      <div className="photo-frame photo-frame--legolas">
                        <Image
                          src="/images/legolas-team.jpg"
                          alt="Adityavardhan Jain and his team holding the Legolas edge-vision device"
                          fill
                          sizes="(max-width: 900px) 100vw, 560px"
                          className="photo-img photo-img--legolas"
                        />
                      </div>
                    </div>
                    <figcaption>
                      With my team and the Legolas edge-vision hardware prototype.
                    </figcaption>
                  </figure>
                </div>
              </li>

              <li className="ledger-item">
                <div className="ledger-meta">
                  <span>Jul 2023 – Jul 2024</span>
                  <span>Indore</span>
                </div>
                <div className="ledger-content">
                  <h3 className="entry-title">
                    Data Science Research Intern, Center of Advanced Research and Engineering (IIST)
                  </h3>
                  <p className="entry-desc">
                    Studied the cognitive effects of voluntary actions by applying signal
                    processing, deep learning, and statistics to EEG data.
                  </p>
                </div>
              </li>
            </ul>
          </section>

          {/* 5. Education & Awards */}
          <section className="section-split" id="education" aria-labelledby="education-heading">
            <div className="section-rail">
              <span className="section-num">04</span>
              <h2 id="education-heading">Education &amp; Awards</h2>
            </div>

            <div className="education-content">
              <p className="education-line">
                <strong>B.Tech. in AI &amp; Machine Learning (CGPA 8.03/10)</strong>, Indore
                Institute of Science and Technology, Indore <span>— May 2025</span>.
              </p>

              <ul className="awards-list">
                <li>
                  Winner, Smart India Hackathon 2023 (Software) — Ministry of Defence human target
                  detection problem.
                </li>
                <li>
                  Best Paper Award, ACET-25 — EEG analysis of eye blinking and cognitive processes.
                </li>
                <li>3 peer bonuses at Google; Spot Award at Tatvic Analytics.</li>
                <li>
                  Google Developer Student Clubs Lead (2023–24); CodeChef IIST Chapter Lead
                  (2024–25).
                </li>
                <li>
                  Certifications: Google Advanced Data Analytics Professional; Harvard/edX Python
                  for Data Science &amp; Inference and Modeling; Anthropic Claude Certified
                  Architect – Foundations (CCAR-F).
                </li>
              </ul>

              <figure className="inline-figure inline-figure--awards">
                <div className="photo-pair">
                  <div className="photo-matte">
                    <div className="photo-frame photo-frame--tall">
                      <Image
                        src="/images/sih-winner.jpg"
                        alt="Adityavardhan Jain holding the Smart India Hackathon 2023 winner trophy and prize cheque"
                        fill
                        sizes="(max-width: 900px) 100vw, 380px"
                        className="photo-img photo-img--sih"
                      />
                    </div>
                  </div>
                  <div className="photo-matte">
                    <div className="photo-frame photo-frame--tall">
                      <Image
                        src="/images/tiecon-summit.jpg"
                        alt="Adityavardhan Jain at the TiECON 2024 Madhya Pradesh summit"
                        fill
                        sizes="(max-width: 900px) 100vw, 380px"
                        className="photo-img photo-img--tiecon"
                      />
                    </div>
                  </div>
                </div>
                <figcaption>
                  Smart India Hackathon 2023 (Software Edition) Grand Finale winner and at the
                  TiECON 2024 summit.
                </figcaption>
              </figure>
            </div>
          </section>
        </main>

        <footer className="notebook-footer">
          <span>Adityavardhan Jain · Hyderabad, India</span>
          <a href="/Adityavardhan_Jain.pdf" target="_blank" rel="noreferrer">
            Download resume (PDF)
          </a>
        </footer>
      </div>
    </>
  );
}
