export interface Project {
  id: string;
  missionId: string;
  title: string;
  objective: string;
  description: string;
  technologies: string[];
  researchThemes: string[];
  github?: string;
  demo?: string;
  youtube?: string;
  documentation?: string;
  featured: boolean;
  status: "completed" | "in-progress" | "archived";
  visualType: "eeg" | "document" | "road" | "protein" | "emotion" | "agent" | "default";
}

export const wikiCrawl = {
  id: "wikicrawl",
  slug: "wikicrawl",
  title: "WikiCrawl",
  period: "Sep 2026",
  category: "Knowledge Graph & Web Crawler",
  description:
    "An interactive Wikipedia crawler with caching and scalable rendering that maps article links into a live graph you can explore as it unfolds.",
  problem: "Search returns isolated pages; it rarely shows how ideas connect across knowledge domains.",
  approach:
    "Built a web crawler with caching and scalable graph rendering to traverse linked Wikipedia articles interactively.",
  technologies: [
    "Next.js",
    "TypeScript",
    "Web Crawling",
    "Graph Traversal",
    "Caching",
    "Scalable Rendering",
    "Vercel",
  ],
  live: "https://wiki-crawl.vercel.app/",
  github: "https://github.com/Adityavardhanjain/WikiCrawl",
  favicon: "https://wiki-crawl.vercel.app/icon?f94c37ae60e3f47d",
  featured: true,
  status: "live",
} as const;

export const projects: Project[] = [
  {
    id: "neuro-tetris",
    missionId: "MISSION-01",
    title: "NeuroTetris — BCI-Controlled Game",
    objective: "Real-time BCI system using EEG signals to predict and control Tetris gameplay",
    description:
      "Reached 80% win/loss accuracy by building an EEG filtering, feature-extraction, and ML pipeline with real-time game control using an OpenBCI UltraCortex headset.",
    technologies: [
      "Python",
      "OpenBCI",
      "BrainFlow",
      "EEG Filtering",
      "Feature Extraction",
      "FFT",
      "Machine Learning",
      "Real-time Game Control",
    ],
    researchThemes: [
      "Brain-computer interfaces",
      "Neural-signal analysis",
      "Human-computer interaction",
      "Real-time prediction",
    ],
    youtube: "https://youtu.be/4zTdjzhOBEI?si=_uQZmrVjmDlWOi1T",
    featured: true,
    status: "completed",
    visualType: "eeg",
  },
  {
    id: "linkadin",
    missionId: "MISSION-02",
    title: "LinkAdin — Agentic LinkedIn Research & Editorial Desk",
    objective: "End-to-end content intelligence, verified research dossier, and human-approved publishing agent",
    description:
      "Built a private LinkedIn intelligence and editorial platform that ingests 29 research sources (arXiv, DeepMind, OpenAI, NASA, HN, RSS), scores topics across 6 dimensions, verifies every quoted claim against source text, drafts in the author's voice with deterministic + LLM fact-checking, and orchestrates 9 n8n workflows with OAuth 2.0 human-approved publishing.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Agentic AI",
      "n8n",
      "Supabase",
      "LLMs",
      "Zod",
      "LinkedIn OAuth API",
    ],
    researchThemes: [
      "Agentic workflows",
      "Deterministic fact verification",
      "Editorial intelligence",
      "Human-in-the-loop publishing",
    ],
    github: "https://github.com/Adityavardhanjain/LinkAdin",
    demo: "https://link-adin.vercel.app",
    featured: true,
    status: "completed",
    visualType: "agent",
  },
  {
    id: "legal-tesseract",
    missionId: "MISSION-06",
    title: "AI-Powered Legal Document Summarization and Translation",
    objective: "End-to-end platform for legal document OCR, summarization, and multilingual translation",
    description:
      "Built an intelligent legal-document platform that extracts text using OCR, summarizes complex legal content using language models, and translates information into Indian languages to improve accessibility.",
    technologies: [
      "Python",
      "Flask",
      "Tesseract OCR",
      "Legal-BERT",
      "Gemini",
      "Natural Language Processing",
      "Translation",
      "Generative AI",
    ],
    researchThemes: ["Legal AI", "Document understanding", "Multilingual NLP", "Accessibility"],
    featured: false,
    status: "completed",
    visualType: "document",
  },
  {
    id: "pothole-detection",
    missionId: "MISSION-03",
    title: "Legolas — AI Pothole Detection & Road-Maintenance System",
    objective: "Computer-vision system for real-time road damage detection with geospatial tracking",
    description:
      "Built Legolas, a YOLOv11 computer-vision pipeline for pothole detection across 50,000+ images, combining edge hardware, geospatial tagging, IoT data, cameras, GPS, and analytical dashboards; achieved 95% mAP.",
    technologies: [
      "YOLOv11",
      "Python",
      "OpenCV",
      "Raspberry Pi",
      "Computer Vision",
      "GPS",
      "IoT",
      "Data Visualization",
    ],
    researchThemes: [
      "Real-time object detection",
      "Edge AI",
      "Geospatial mapping",
      "Smart infrastructure",
    ],
    featured: true,
    status: "completed",
    visualType: "road",
  },
  {
    id: "protein-structure",
    missionId: "MISSION-04",
    title: "Interactive 3D Protein Structure Prediction",
    objective: "Web application for protein structure prediction from amino acid sequences",
    description:
      "Created an interactive application that predicts protein structures from amino-acid sequences and visualizes the generated structures in three dimensions using ESMFold.",
    technologies: [
      "ESMFold",
      "Python",
      "Streamlit",
      "Deep Learning",
      "Bioinformatics",
      "3D Molecular Visualization",
    ],
    researchThemes: [
      "Protein structure prediction",
      "Structural biology",
      "Deep learning applications",
      "Molecular visualization",
    ],
    featured: true,
    status: "completed",
    visualType: "protein",
  },
  {
    id: "emotion-recognition",
    missionId: "MISSION-05",
    title: "Emotion Recognition Through Brain-Computer Interface",
    objective: "EEG-based emotion classification using signal processing and machine learning",
    description:
      "Explored emotion recognition using EEG signals, signal-processing methods, feature extraction, and machine-learning models to classify emotional states from neural activity patterns.",
    technologies: ["Python", "EEG", "Signal Processing", "Machine Learning", "Feature Extraction"],
    researchThemes: [
      "Affective computing",
      "Neural pattern recognition",
      "Emotion classification",
      "BCI applications",
    ],
    featured: false,
    status: "completed",
    visualType: "emotion",
  },
];

export const archivedProjects = [
  { id: "house-price", title: "House Price Prediction", tech: "Python, Scikit-learn, Pandas" },
  { id: "sales-forecasting", title: "Store-Sales Time-Series Forecasting", tech: "Python, Prophet, Pandas" },
  { id: "weapon-detection", title: "Weapon Detection Through CCTV", tech: "YOLO, OpenCV, Python" },
  { id: "data-analytics", title: "Data-Analytics Projects", tech: "SQL, Python, Tableau" },
];

export const featuredProjects = projects.filter((p) => p.featured);
