export interface Experience {
  id: string;
  title: string;
  organization: string;
  location: string;
  period: string;
  startDate: string;
  description: string;
  highlights: string[];
  impactMetrics?: { value: string; label: string }[];
  type: "work" | "education" | "leadership";
}

export const experiences: Experience[] = [
  {
    id: "google",
    title: "Data Analytics Apprentice",
    organization: "Google (gTech Ads CX, Apps)",
    location: "Hyderabad, India",
    period: "March 2026 — Present",
    startDate: "2026-03",
    description:
      "Working as an Engineering Analyst in Google's gTech Ads Customer Experience (Apps) team on automation, Generative AI systems, and advertising performance—building deterministic agentic SQL validation, automated case-resolution workflows, and internal AI co-pilots.",
    impactMetrics: [
      { value: "0.95", label: "SQL Determinism Score" },
      { value: "50+", label: "Cases & Escalations Resolved" },
      { value: "1,000+", label: "AI Co-pilot Demo Submissions" },
      { value: "3×", label: "Google Peer Bonuses" },
    ],
    highlights: [
      "Achieved a 0.95 determinism score in agentic SQL generation by building a hybrid validation library (SQLGlot AST auditing, metamorphic fuzzing, dynamic schemas) and integrating it into conversational analytics.",
      "Resolved 50+ support cases and escalations (traffic, conversion tracking, attribution, SKAdNetwork) through root-cause analysis and configuration audits.",
      "Identified campaign optimizations in targeting, bidding strategies, account structure, and ROAS by analyzing ad metrics and user behavior.",
      "Reduced initial response time and case reopen rates by creating troubleshooting prompts that automate case resolution.",
      "Managed queue health for major advertiser segments by flagging capacity anomalies and handling unassigned aging cases.",
      "Built a productivity web app that auto-collects calendar, email, and task data, and a proactive AI co-pilot demo that drew 1,000+ submissions.",
    ],
    type: "work",
  },
  {
    id: "tatvic",
    title: "Digital Analyst",
    organization: "Tatvic Analytics",
    location: "Ahmedabad, India",
    period: "December 2024 — March 2026",
    startDate: "2024-12",
    description:
      "Delivered advanced analytics, experimentation, and automation solutions across critical LeadGen, E-Commerce, and Publisher clients using GA4, BigQuery, SQL, statistics, and agentic workflows; earned a Spot Award for client consulting.",
    impactMetrics: [
      { value: "4–5%", label: "CVR Lift" },
      { value: "60%", label: "Less Manual Reporting" },
      { value: "80–90%", label: "Fewer Data Discrepancies" },
      { value: "10+", label: "Studies Delivered" },
      { value: "12%", label: "Lower Pipeline Latency" },
    ],
    highlights: [
      "Lifted conversion rates 4–5% by analyzing multi-channel customer journeys in GA4, BigQuery, and SQL.",
      "Cut manual reporting effort 60% by automating analytics workflows with n8n and Google Agentspace.",
      "Reduced data discrepancies 80–90% and pipeline latency 12% through quality audits and pipeline optimization.",
      "Delivered 10+ studies in attribution, cohort, and funnel analysis across LeadGen, E-Commerce, and Publisher segments.",
      "Earned a Spot Award for consulting critical clients and translating complex digital data into measurable business outcomes.",
    ],
    type: "work",
  },
  {
    id: "codenscious",
    title: "Computer Vision & Data Engineer",
    organization: "Codenscious Technologies",
    location: "Indore, India",
    period: "July 2024 — December 2024",
    startDate: "2024-07",
    description:
      "Built computer-vision, IoT, and analytical systems for road-condition monitoring, combining a high-volume image pipeline with geospatial tagging, edge deployment, and robotics research.",
    impactMetrics: [
      { value: "95%", label: "YOLOv11 mAP" },
      { value: "50K+", label: "Images in Pipeline" },
    ],
    highlights: [
      "Achieved 95% mAP in pothole detection by developing Legolas, a YOLOv11 system with geospatial tagging.",
      "Engineered a vision pipeline for 50K+ images, combining deep learning, IoT data, edge computing, and analytics dashboards.",
      "Assessed localization accuracy and deep-learning applicability through SLAM research and ROS2 simulations.",
    ],
    type: "work",
  },
  {
    id: "care",
    title: "Data Science Research Intern",
    organization: "Center of Advanced Research and Engineering",
    location: "IIST, Indore, India",
    period: "July 2023 — July 2024",
    startDate: "2023-07",
    description:
      "Conducted brain–computer interface research examining the cognitive effects of voluntary actions through EEG signals.",
    highlights: [
      "Studied cognitive effects of voluntary actions by applying signal processing, deep learning, statistics, and visualization to EEG data.",
      "Contributed to research on neural signatures and cognitive inference, culminating in a Best Paper Award at ACET-25.",
    ],
    type: "work",
  },
];

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  type: "award" | "certification" | "leadership" | "milestone";
}

export const achievements: Achievement[] = [
  {
    id: "sih-2023",
    title: "Winner — Smart India Hackathon 2023 (Software)",
    organization: "Ministry of Defence Problem Statement",
    year: "2023",
    description:
      "National-level hackathon winner for solving the Ministry of Defence human target detection problem.",
    type: "award",
  },
  {
    id: "best-paper",
    title: "Best Paper Award, ACET-25",
    organization: "ACET-25 · CARE IIST",
    year: "2025",
    description:
      "Awarded for \"Neural Signatures of Eye Blinking: EEG Analysis for Inferencing Complex Cognitive Processes.\"",
    type: "award",
  },
  {
    id: "google-peer-bonuses",
    title: "3× Peer Bonuses at Google",
    organization: "Google",
    year: "2026",
    description:
      "Recognized three times by peers at Google for engineering impact, tooling, and cross-team collaboration.",
    type: "award",
  },
  {
    id: "spot-award",
    title: "Spot Award for Exceptional Performance",
    organization: "Tatvic Analytics",
    year: "2025",
    description:
      "Recognized for consulting critical clients across LeadGen, E-Commerce, and Publisher segments.",
    type: "award",
  },
  {
    id: "codechef-lead",
    title: "CodeChef IIST Chapter Lead",
    organization: "CodeChef · IIST",
    year: "2024–25",
    description:
      "Led competitive programming initiatives, coding contests, and algorithmic problem-solving sessions.",
    type: "leadership",
  },
  {
    id: "gdsc-lead",
    title: "Google Developer Student Clubs Lead",
    organization: "GDSC",
    year: "2023–24",
    description:
      "Led technical community building, organized workshops, study jams, and developer events.",
    type: "leadership",
  },
  {
    id: "anthropic-ccar",
    title: "Claude Certified Architect – Foundations (CCAR-F)",
    organization: "Anthropic",
    year: "2026",
    description:
      "Certification in designing and architecting reliable AI applications and agentic workflows with Claude.",
    type: "certification",
  },
  {
    id: "google-data",
    title: "Google Advanced Data Analytics Professional",
    organization: "Google",
    year: "2024",
    description:
      "Professional certification in advanced data analytics, statistical modeling, and machine learning workflows.",
    type: "certification",
  },
  {
    id: "harvard-python",
    title: "Python for Data Science",
    organization: "Harvard University (edX)",
    year: "2023",
    description:
      "Verified certification in Python programming for data science applications.",
    type: "certification",
  },
  {
    id: "harvard-inference",
    title: "Data Science: Inference and Modeling",
    organization: "Harvard University (edX)",
    year: "2023",
    description:
      "Verified certification in statistical inference, confidence intervals, and predictive modeling.",
    type: "certification",
  },
  {
    id: "cisco-ccna",
    title: "CCNA Certified",
    organization: "Cisco Networking Academy",
    year: "2023",
    description:
      "Completed certifications in Introduction to Networks, Switching, Routing, and Wireless Essentials, and Enterprise Networking Security and Automation.",
    type: "certification",
  },
  {
    id: "munsoc",
    title: "High Commendation",
    organization: "IIT Indore Model United Nations",
    year: "2022",
    description: "Recognized for diplomatic skills and research preparation.",
    type: "milestone",
  },
];

export const certifications = achievements.filter((a) => a.type === "certification");
export const awards = achievements.filter((a) => a.type === "award");
export const leadership = achievements.filter((a) => a.type === "leadership");
export const milestones = achievements.filter((a) => a.type === "milestone");
