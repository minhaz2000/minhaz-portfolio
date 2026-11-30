/**
 * SINGLE SOURCE OF TRUTH for all site content.
 *
 * Edit this file to update the website — components only read from here.
 *
 * Missing values: write them as "TODO: ..." strings. Links/icons whose value
 * starts with "TODO" are hidden automatically. Images (profile photo, CV,
 * project covers, gallery) show a placeholder until the file exists in /public.
 */

import type {
  About,
  Award,
  Certification,
  Contact,
  Education,
  Experience,
  Footer,
  GalleryEvent,
  GalleryPhoto,
  Hero,
  Identity,
  LeadershipItem,
  NavItem,
  PaperUnderReview,
  Project,
  ProjectCategory,
  PublishedPaper,
  ResearchInProgressItem,
  ResearchInterest,
  SectionMeta,
  SkillGroup,
} from "./types";

/* ------------------------------------------------------------------ */
/* 4.1 Identity                                                        */
/* ------------------------------------------------------------------ */

export const identity: Identity = {
  name: "Md. Minhazur Rahman Mim",
  shortName: "Minhaz",
  monogram: "MRM",
  title: "AI & Medical Imaging Researcher · ML Engineer",
  location: "Dhaka, Bangladesh",
  email: "mminhazur639@gmail.com",
  socials: [
    { key: "email", label: "Email", href: "mailto:mminhazur639@gmail.com" },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/md-minhazur-rahman-mim-211738347/",
    },
    { key: "github", label: "GitHub", href: "https://github.com/minhaz2000" },
    { key: "scholar", label: "Google Scholar", href: "TODO: Google Scholar URL" },
    { key: "orcid", label: "ORCID", href: "TODO: ORCID URL" },
  ],
  // TODO: add public/images/profile.jpg
  photo: "/images/profile.jpg",
  // TODO: add public/cv/Md-Minhazur-Rahman-Mim-CV.pdf
  cv: "/cv/Md-Minhazur-Rahman-Mim-CV.pdf",
};

/* ------------------------------------------------------------------ */
/* Navigation (home-page section anchors)                              */
/* ------------------------------------------------------------------ */

export const nav: NavItem[] = [
  { id: "about", label: "About" },
  { id: "research", label: "Research", includes: ["publications", "research-in-progress"] },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "awards", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education", includes: ["leadership", "gallery"] },
  { id: "contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* Section headings. The ORDER here sets the numbers ("01 / About").   */
/* ------------------------------------------------------------------ */

export const sections = {
  about: { label: "About", title: "Who I am" },
  research: { label: "Research", title: "Research interests" },
  publications: { label: "Publications", title: "Publications" },
  "research-in-progress": { label: "In progress", title: "Research in progress" },
  experience: { label: "Experience", title: "Experience" },
  projects: { label: "Projects", title: "Selected projects" },
  awards: { label: "Awards", title: "Awards & hackathons" },
  skills: { label: "Skills", title: "Skills" },
  education: { label: "Education", title: "Education & certifications" },
  leadership: { label: "Leadership", title: "Leadership & volunteering" },
  gallery: { label: "Gallery", title: "Moments" },
  contact: { label: "Contact", title: "Get in touch" },
} satisfies Record<string, SectionMeta>;

export type SectionId = keyof typeof sections;

/* ------------------------------------------------------------------ */
/* 4.2 Hero                                                            */
/* ------------------------------------------------------------------ */

export const hero: Hero = {
  tagline: "Turning AI research into real-world systems.",
  oneLiner:
    "CSE undergraduate at Daffodil International University, building deep learning models for medical imaging that know when they are uncertain and can explain their decisions.",
  buttons: [
    { label: "View Research", target: "#research", variant: "primary" },
    { label: "Download CV", target: "cv", variant: "secondary" },
    { label: "Contact Me", target: "#contact", variant: "secondary" },
  ],
  stats: [
    { value: "1", label: "Journal Publication" },
    { value: "1", label: "Paper Under Review" },
    { value: "4", label: "Hackathon Finals" },
    { value: "3.55", label: "CGPA" },
  ],
  seeking:
    "Open to Research Assistant roles, AI/ML internships and MSc opportunities (Sept 2027 intake)",
};

/* ------------------------------------------------------------------ */
/* 4.3 About (first person, ~140 words)                                */
/* ------------------------------------------------------------------ */

export const about: About = {
  heading: "About",
  paragraphs: [
    "I am a Computer Science and Engineering undergraduate at Daffodil International University (2023–2026). My research focuses on deep learning for medical image analysis: classification, segmentation, uncertainty estimation and explainability.",
    "One question drives most of my work: when can a clinician trust what a model says? In places like Bangladesh, where specialists are scarce, an AI system that reports how uncertain it is and shows why it made a decision is far more useful than one that only reports a high accuracy score.",
    "Outside research, I enjoy turning ideas into working systems. I have led teams in national AI hackathons, taking projects from an idea to a working prototype under time pressure.",
    "My next goal is a master's degree in AI for healthcare, and a career building medical AI that clinicians can trust.",
  ],
};

/* ------------------------------------------------------------------ */
/* 4.4 Research interests                                              */
/* ------------------------------------------------------------------ */

export const researchInterests: ResearchInterest[] = [
  {
    title: "Medical Image Analysis",
    description: "Classification and segmentation of medical images with deep learning.",
  },
  {
    title: "Uncertainty Estimation & Calibration",
    description: "Models that report how confident they are, and whose confidence can be trusted.",
  },
  {
    title: "Explainable AI",
    description: "Showing which image regions drive a model's decision, e.g. with Grad-CAM.",
  },
  {
    title: "Few-Shot & Zero-Shot Learning",
    description: "Learning new classes from very few or no labelled examples.",
  },
  {
    title: "Federated & Parameter-Efficient Learning",
    description: "Adapting large models across institutions without sharing raw data.",
  },
  {
    title: "Conformal Prediction under Distribution Shift",
    description: "Prediction sets with coverage guarantees when test data differs from training data.",
  },
];

/* ------------------------------------------------------------------ */
/* 4.5 Publications                                                    */
/* ------------------------------------------------------------------ */

export const publications: PublishedPaper[] = [
  {
    id: "josh2026hsanet",
    title:
      "A hybrid scale attention network for uncertainty aware brain tumor MRI classification",
    authors: [
      { name: "Tareque Jamil Josh", equal: true },
      { name: "Md. Minhazur Rahman Mim", equal: true, isMe: true },
      { name: "Md. Aminur Rahman Joy" },
      { name: "Md Assaduzzaman" },
      { name: "Md Mahmudul Hasan Moon" },
      { name: "Sheak Rashed Haider Noori" },
      { name: "Nafiz Fahad" },
      { name: "Tze Hui Liew" },
    ],
    journal: "Discover Artificial Intelligence",
    publisher: "Springer Nature",
    volume: "6",
    article: "1493",
    date: "2026-10-14",
    openAccess: true,
    badge: "Q1 · Computer Vision & Pattern Recognition (SJR 2025)",
    summary:
      "HSANet, an EfficientNet-B3-based network with multi-scale and dual attention modules, plus Evidential Deep Learning for prediction uncertainty and calibrated confidence; FairCELoss for class imbalance; Grad-CAM for explainability.",
    results: [
      { value: "99.10 ± 0.22%", label: "Accuracy on BRISC 2025" },
      { value: "96.35 ± 0.91%", label: "Accuracy on PMRAM-BD" },
    ],
    note: "Undergraduate thesis work.",
    links: {
      paper: "https://link.springer.com/article/10.1007/s44163-026-02386-7",
      // bare DOI; the DOI button links to https://doi.org/<doi>
      doi: "10.1007/s44163-026-02386-7",
      code: "TODO: code URL (button hidden until added)",
    },
  },
];

export const papersUnderReview: PaperUnderReview[] = [
  {
    title:
      "FedProtoLoRA: Prototype-guided product-space low-rank adaptation of vision foundation models across heterogeneous medical imaging datasets",
    venue: "International Journal of Retina and Vitreous (Springer Nature)",
    submitted: "Nov 2026",
    status: "Under review",
  },
];

/* ------------------------------------------------------------------ */
/* 4.6 Research in progress                                            */
/* ------------------------------------------------------------------ */

export const researchInProgress: ResearchInProgressItem[] = [
  { title: "Few-shot skin-lesion (mpox) classification with vision-language foundation models" },
  { title: "Zero-shot and few-shot plant disease recognition" },
  { title: "Conformal prediction for medical image classification under distribution shift" },
  { title: "Lung nodule segmentation on LIDC-IDRI" },
];

/* ------------------------------------------------------------------ */
/* 4.7 Experience                                                      */
/* ------------------------------------------------------------------ */

export const experience: Experience[] = [
  {
    role: "Undergraduate Researcher",
    organization: "Daffodil International University",
    period: "Feb 2026 – Present",
    location: "Dhaka (hybrid)",
    points: [
      "Research in deep learning for medical image analysis: classification, uncertainty estimation and explainability.",
      "Co-first author of a journal paper (Discover Artificial Intelligence, Springer Nature, 2026).",
      "Submitted a federated, parameter-efficient adaptation method for medical imaging (under review).",
      "Full research cycle: experiment design, result validation, manuscript writing, peer-review response.",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 4.8 Projects                                                        */
/* ------------------------------------------------------------------ */

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI Systems",
  "Research",
  "Computer Vision",
  "Course Projects",
];

// TODO: add cover images at public/images/projects/<slug>.jpg (placeholder shown until then)
export const projects: Project[] = [
  {
    slug: "ghostgpu",
    title: "GhostGPU",
    role: "ML Lead, Team NeuroAccel",
    badge: "Top 10, DIU AI Innovation Hackathon 2026",
    category: "AI Systems",
    summary:
      "Live AI system that detects silently failed GPU training jobs from cluster telemetry.",
    description: [
      "Live AI system that detects silently failed GPU training jobs from cluster telemetry.",
      "Isolation Forest + XGBoost with Platt calibration on 13 rolling-window features, served via FastAPI with a live cluster simulator and an operator dashboard.",
      "Built with backend and frontend teammates.",
    ],
    tags: ["Python", "XGBoost", "scikit-learn", "FastAPI", "Anomaly Detection"],
    links: { repo: "https://github.com/Remon-771/ghost_gpu" },
    cover: "/images/projects/ghostgpu.jpg",
    gallery: [
      { src: "/gallery/ai-hackathon-2026/presenting.jpg", alt: "Presenting GhostGPU to the judges" },
      { src: "/gallery/ai-hackathon-2026/team.jpg", alt: "Team NeuroAccel at the Final Round" },
    ],
  },
  {
    slug: "nirapod",
    title: "Nirapod",
    role: "Team Lead, team of 6",
    badge: "Finalist, International AI Builders Congress 2026",
    category: "AI Systems",
    summary:
      "Bangladesh-focused health AI app: predicts disease from images or symptoms with an uncertainty score, and flags suspicious medicines against prescriptions.",
    description: [
      "Bangladesh-focused health AI app. Predicts disease from images or symptoms with an uncertainty score, flags suspicious medicines against prescriptions, supports diabetes care and emergency help.",
      "I led product design and AI planning.",
    ],
    tags: ["Computer Vision", "Healthcare AI", "Product Design"],
    links: { demo: "https://nirapod-five.vercel.app" },
    cover: "/images/projects/nirapod.jpg",
    gallery: [],
  },
  {
    slug: "jomigraph",
    title: "JomiGraph",
    badge: "Finalist, DIU LandTech Innovation Hackathon 2026",
    category: "AI Systems",
    summary:
      "Temporal land-ownership graph with deterministic contradiction rules and a Counterfactual Transaction Lab for verifying land records.",
    description: [
      "Temporal land-ownership graph with deterministic contradiction rules and a Counterfactual Transaction Lab for verifying land records.",
    ],
    // TODO: confirm tags / tech stack for JomiGraph
    tags: ["Temporal Graph", "Land Records"],
    links: {},
    cover: "/images/projects/jomigraph.jpg",
    gallery: [],
  },
  {
    slug: "face-verification-liveness",
    title: "Face Verification with Liveness Detection",
    badge: "In progress",
    inProgress: true,
    category: "Computer Vision",
    summary:
      "Face verification that also detects presentation attacks (photos, screens). CSE437 Computer Vision course.",
    description: [
      "Face verification that also detects presentation attacks (photos, screens); models trained and evaluated on Kaggle.",
      "CSE437 Computer Vision course project.",
    ],
    tags: ["Computer Vision", "Face Verification", "Liveness Detection", "Kaggle"],
    links: {},
    cover: "/images/projects/face-verification-liveness.jpg",
    gallery: [],
  },
  {
    slug: "mixed-traffic-analytics",
    title: "Mixed-Traffic Analytics",
    role: "Solo",
    badge: "In progress",
    inProgress: true,
    category: "Computer Vision",
    summary:
      "Vehicle detection, counting and speed estimation pipeline on Dhaka-AI, UA-DETRAC and VS13.",
    description: [
      "Vehicle detection, counting and speed estimation pipeline on Dhaka-AI, UA-DETRAC and VS13.",
    ],
    tags: ["Object Detection", "Dhaka-AI", "UA-DETRAC", "VS13"],
    links: {},
    cover: "/images/projects/mixed-traffic-analytics.jpg",
    gallery: [],
  },
  {
    slug: "comparative-modeling",
    title: "Comparative Modeling",
    category: "Research",
    summary:
      "ResNet-18 on CIFAR-100 vs LightGBM on Duolingo forgetting data, comparing deep learning and gradient boosting.",
    description: [
      "ResNet-18 on CIFAR-100 vs LightGBM on Duolingo forgetting data, comparing deep learning and gradient boosting.",
    ],
    tags: ["ResNet-18", "LightGBM", "CIFAR-100"],
    links: {},
    cover: "/images/projects/comparative-modeling.jpg",
    gallery: [],
  },
  {
    slug: "gesture-controlled-hologram",
    title: "Vision: Gesture-Controlled Hologram",
    category: "Computer Vision",
    summary:
      "Clap, voice and hand-gesture controlled particle hologram built with Three.js and MediaPipe.",
    description: [
      "Clap, voice and hand-gesture controlled particle hologram built with Three.js and MediaPipe.",
    ],
    tags: ["Three.js", "MediaPipe"],
    links: {},
    cover: "/images/projects/gesture-controlled-hologram.jpg",
    gallery: [],
  },
  {
    slug: "banglascript-compiler",
    title: "BanglaScript Compiler",
    category: "Course Projects",
    summary: "A Bangla-language compiler (Python, 7th semester).",
    description: ["A Bangla-language compiler written in Python (7th semester)."],
    tags: ["Python", "Compiler Design"],
    links: {},
    cover: "/images/projects/banglascript-compiler.jpg",
    gallery: [],
  },
  {
    slug: "pdas",
    title: "PDAS: Plagiarism Detector & Alert System",
    category: "Course Projects",
    summary:
      "Bash tool for Ubuntu/Debian that extracts text from PDF/DOCX, computes pairwise Jaccard similarity and emails alerts above a threshold.",
    description: [
      "Bash tool for Ubuntu/Debian: extracts text from PDF/DOCX, computes pairwise Jaccard similarity, emails alerts above a threshold.",
      "CSE324 Operating Systems Lab.",
    ],
    tags: ["Bash", "Linux"],
    links: {}, // no repo link
    cover: "/images/projects/pdas.jpg",
    gallery: [],
  },
  {
    slug: "hireease",
    title: "HireEase",
    badge: "1st Runner-Up",
    category: "Course Projects",
    summary:
      "Job platform. 4th-semester Object-Oriented Programming project, team Mighty Mavericks.",
    description: [
      "Job platform built as the 4th-semester Object-Oriented Programming project, team Mighty Mavericks.",
    ],
    tags: ["Object-Oriented Programming"],
    links: {},
    cover: "/images/projects/hireease.jpg",
    gallery: [],
  },
  {
    slug: "vocabsmart",
    title: "VocabSmart",
    badge: "1st Runner-Up",
    category: "Course Projects",
    summary:
      "Data Structures & Algorithms project, 2nd semester, team Mighty Mavericks.",
    description: [
      "Data Structures & Algorithms project, 2nd semester, team Mighty Mavericks.",
    ],
    tags: ["Data Structures & Algorithms"],
    links: {},
    cover: "/images/projects/vocabsmart.jpg",
    gallery: [],
  },
];

/* ------------------------------------------------------------------ */
/* 4.9 Awards & hackathons (newest first)                              */
/* ------------------------------------------------------------------ */

export const awards: Award[] = [
  {
    date: "2026",
    // Update this single field after the final round (e.g. "Winner", "Finalist").
    result: "Finalist",
    event: "International AI Builders Congress 2026",
    detail: "Nirapod, Team Lead",
    project: "nirapod",
    note: "Final round on 26 Dec 2026",
  },
  {
    date: "2026",
    result: "Finalist",
    event: "DIU LandTech Innovation Hackathon 2026",
    detail: "JomiGraph",
    project: "jomigraph",
  },
  {
    date: "Jul 2026",
    result: "Top 10 of 108 teams",
    event: "DIU AI Innovation Hackathon 2026",
    detail: "GhostGPU, ML Lead",
    project: "ghostgpu",
  },
  {
    date: "Dec 2024",
    result: "1st Runner-Up",
    event: "HireEase, OOP project",
    detail: "FIST, DIU",
    project: "hireease",
  },
  {
    date: "Dec 2023",
    result: "1st Runner-Up",
    event: "VocabSmart, DSA project",
    detail: "FIST, DIU",
    project: "vocabsmart",
  },
];

/* ------------------------------------------------------------------ */
/* 4.10 Skills (no percentages)                                        */
/* ------------------------------------------------------------------ */

export const skills: SkillGroup[] = [
  {
    title: "ML / AI",
    items: [
      "PyTorch",
      "scikit-learn",
      "XGBoost",
      "LightGBM",
      "CNNs",
      "Vision Transformers",
      "Few-shot Learning",
      "Explainable AI (Grad-CAM)",
      "Uncertainty Estimation",
      "Anomaly Detection",
      "Object Detection",
    ],
  },
  { title: "Languages", items: ["Python", "C", "C++", "Bash"] },
  {
    title: "Backend & Tools",
    items: ["FastAPI", "Git & GitHub", "Kaggle/GPU notebooks", "Linux", "Three.js", "MediaPipe"],
  },
  {
    title: "Research",
    items: ["Experiment design", "Scientific writing", "Peer-review response"],
  },
  {
    title: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "Operating Systems", "Compiler Design"],
  },
  { title: "Spoken Languages", items: ["English", "Bengali", "Hindi"] },
];

/* ------------------------------------------------------------------ */
/* 4.11 Education                                                      */
/* ------------------------------------------------------------------ */

export const education: Education[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Daffodil International University",
    period: "Jan 2023 – Dec 2026",
    score: "CGPA 3.55",
  },
  {
    degree: "HSC",
    institution: "Govt. Azizul Haque College, Bogura",
    period: "2020",
    score: "GPA 5.00",
  },
  {
    degree: "SSC",
    institution: "Bogura YMCA Public School",
    period: "2018",
    score: "GPA 5.00",
  },
];

/* ------------------------------------------------------------------ */
/* 4.12 Certifications                                                 */
/* ------------------------------------------------------------------ */

export const certifications: Certification[] = [
  {
    title: "AWS Academy Graduate, AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "May 2025",
  },
  {
    title: "Complete Research Training: From Zero to Publication",
    issuer: "Bangladesh Advanced Research Training Center (BARTC)",
    date: "Aug 2025",
  },
  {
    title: "Future Ready with Digital Skills",
    issuer: "Passport to Earning",
    date: "Nov 2026",
  },
];

/* ------------------------------------------------------------------ */
/* 4.13 Leadership & volunteering                                      */
/* ------------------------------------------------------------------ */

export const leadership: LeadershipItem[] = [
  {
    role: "Team Lead",
    context: "Team NeuroAccel (6 members), International AI Builders Congress 2026",
  },
  { role: "ML Lead", context: "GhostGPU, DIU AI Innovation Hackathon 2026" },
  {
    role: "Event Organizer",
    context: "ICPC Asia Dhaka Regional 2024",
    detail: "300+ teams, 148 institutions",
  },
  { role: "Volunteer", context: "Unlock The Algorithm, Fall 2023" },
  {
    role: "Contests",
    context: "Take-Off Contest (Computer Programming Club, DIU); ICPC Preliminary Dhaka Site 2023",
  },
];

/* ------------------------------------------------------------------ */
/* 4.14 Gallery                                                        */
/* ------------------------------------------------------------------ */

export const galleryEvents: GalleryEvent[] = [
  { slug: "ai-hackathon-2026", name: "DIU AI Innovation Hackathon 2026" },
];

// TODO: add the image files under public/gallery/<event-slug>/ (placeholders shown until then)
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/gallery/ai-hackathon-2026/presenting.jpg",
    alt: "Presenting GhostGPU to the judges",
    caption: "Presenting GhostGPU to the judges",
    event: "ai-hackathon-2026",
    featured: true,
  },
  {
    src: "/gallery/ai-hackathon-2026/team.jpg",
    alt: "Team NeuroAccel at the Final Round",
    caption: "Team NeuroAccel at the Final Round",
    event: "ai-hackathon-2026",
    featured: true,
  },
  {
    src: "/gallery/ai-hackathon-2026/certificate.jpg",
    alt: "Final Round certificate",
    caption: "Final Round certificate",
    event: "ai-hackathon-2026",
    featured: true,
  },
];

/* ------------------------------------------------------------------ */
/* 4.15 Contact                                                        */
/* ------------------------------------------------------------------ */

export const contact: Contact = {
  heading: "Contact",
  intro:
    "Interested in research collaboration, an internship, or just want to talk about medical AI? Send me a message.",
  subjects: ["Research collaboration", "Internship or job", "Other"],
};

/* ------------------------------------------------------------------ */
/* 4.16 Footer                                                         */
/* ------------------------------------------------------------------ */

export const footer: Footer = {
  builtWith: "Built with Next.js, deployed on Vercel",
};
