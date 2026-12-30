/**
 * Identity, academic credentials, CVs, and positioning.
 * Single source of truth for UI sections, metadata, and the grounded AI assistant.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://md-nahid-hossain.netlify.app").replace(/\/+$/, "");

export const profile = {
  siteUrl,
  name: "Md Nahid Hossain",
  shortName: "Nahid",
  monogram: "NH.",
  roleBadge: "Computer Science Researcher & Systems Engineer",
  heroHeadline: "Building Verifiable Systems at the Intersection of Blockchain, AI & Distributed Computing.",
  heroDescription:
    "Computer Science researcher and software engineer exploring trustworthy digital media, decentralized systems, retrieval-augmented generation, and intelligent applications.",
  tagline: "Computer Science & Engineering Researcher · Blockchain, AI & Full-Stack Systems",
  location: "Dhaka, Bangladesh",
  affiliation: "Department of CSE, Ahsanullah University of Science and Technology (AUST)",
  affiliationShort: "AUST · Dept. of CSE",
  email: "nahidhoss143@gmail.com",
  phone: "(+880) 1970392161",
  phoneHref: "tel:+8801970392161",
  github: "https://github.com/nahidhossain143",
  githubUser: "nahidhossain143",
  linkedin: "https://linkedin.com/in/nahid-hossain143",
  availability: "Open to MSc research supervision, academic collaborations & software/AI/blockchain engineering roles",
  availabilityShort: "Available for Research Collaboration, MSc Supervision & Engineering Roles",
  researchInterests: [
    "Verifiable digital media provenance (C2PA & cryptographic hash chains)",
    "Blockchain & cross-chain trust infrastructure",
    "Post-quantum & zero-knowledge secure decentralized systems",
    "Retrieval-augmented generation for low-resource languages",
    "Trajectory-level evaluation of agentic & clinical LLM systems",
  ],
  description:
    "Md Nahid Hossain is a Computer Science & Engineering researcher at AUST, Dhaka, building verifiable systems across blockchain media provenance, cross-chain credential revocation, Bengali RAG, and full-stack software. First author on three IEEE ICCIT 2026 papers.",
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
    { name: "Hindi", level: "Conversational" },
  ],
  photo: {
    src: "/images/profile.webp",
    alt: "Portrait of Md Nahid Hossain, Computer Science researcher and software engineer at AUST",
  },
} as const;

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "Ahsanullah University of Science and Technology (AUST)",
  schoolShort: "AUST",
  city: "Dhaka, Bangladesh",
  period: "Nov 2022 – Present",
  statusNote: "Final-semester undergraduate researcher",
  cgpa: "3.256",
  cgpaScale: "4.00",
  cgpaNote: "verified through 7th semester",
  thesis: {
    name: "TrustStream",
    title: "Consortium-Endorsed Provenance and Segment Integrity for C2PA-Aligned Live News Streaming",
    venueNote: "Accepted at IEEE ICCIT 2026 (First Author)",
  },
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Computer Networks",
    "Machine Learning & Pattern Recognition",
    "Blockchain",
    "Cloud Computing",
    "Digital Image Processing",
    "Computer Graphics (WebGL)",
  ],
  hsc: {
    title: "Higher Secondary Certificate (HSC), Science",
    school: "Abdul Kadir Mulla City College, Narsingdi",
    period: "2019 – 2021",
    gpa: "5.00 / 5.00",
  },
} as const;

export interface AcademicTimelineItem {
  period: string;
  title: string;
  organization: string;
  detail: string;
  category: "research" | "education" | "leadership" | "engineering";
}

export const academicTimeline: AcademicTimelineItem[] = [
  {
    period: "2026",
    title: "First Author on Three IEEE ICCIT 2026 Papers & Three Active Manuscripts",
    organization: "IEEE International Conference on Computer and Information Technology (ICCIT)",
    detail:
      "Authored peer-reviewed research on C2PA live-stream provenance (TrustStream-Fabric), cross-chain credential revocation gossip (CCRM), and citation-audited Bengali RAG, alongside active submissions on clinical LLM agent evaluation (TRIAGE), post-quantum surveillance (SentinelVeil), and sensor-fused provenance (CPC).",
    category: "research",
  },
  {
    period: "2025 – 2026",
    title: "Undergraduate Thesis Lead — TrustStream Media Provenance",
    organization: "Department of CSE, AUST",
    detail:
      "Led a three-member thesis team architecting real-time SHA-256 HLS segment chaining, C2PA-aligned manifests, multi-organization Hyperledger Fabric endorsement, and Ethereum Sepolia public verification.",
    category: "research",
  },
  {
    period: "2024 – 2026",
    title: "Executive Leadership, Project Showcase Honors & Full-Stack Systems",
    organization: "AUST Programming Club & AUST CSE Carnival",
    detail:
      "Earned 1st Runner-up in the AUST CSE Carnival Project Showcase, served as Executive Member of the AUST Programming Club, and engineered production web/mobile applications (VintBD, MS SUMA TRADERS, TrackBangla).",
    category: "leadership",
  },
  {
    period: "Nov 2022 – Present",
    title: "B.Sc. in Computer Science and Engineering",
    organization: "Ahsanullah University of Science and Technology (AUST), Dhaka",
    detail:
      "CGPA 3.256 / 4.00 (through 7th semester). Active participant in competitive programming, Math Olympiad, and university hackathons.",
    category: "education",
  },
  {
    period: "2019 – 2021",
    title: "Higher Secondary Certificate (HSC) in Science — GPA 5.00 / 5.00",
    organization: "Abdul Kadir Mulla City College, Narsingdi",
    detail:
      "Graduated with maximum distinction (5.00/5.00) in the Science concentration prior to matriculating into Computer Science & Engineering at AUST.",
    category: "education",
  },
];

export interface Achievement {
  title: string;
  context: string;
  kind: "award" | "research" | "role" | "activity";
}

export const achievements: Achievement[] = [
  {
    title: "First Author · 3 IEEE ICCIT 2026 Conference Papers",
    context: "Verifiable Media Provenance, Cross-Chain Revocation & Bengali RAG",
    kind: "research",
  },
  {
    title: "1st Runner-up, Project Showcase",
    context: "AUST CSE Carnival",
    kind: "award",
  },
  {
    title: "Executive Member",
    context: "AUST Programming Club",
    kind: "role",
  },
  {
    title: "Competitive Programming, Math Olympiad & Hackathons",
    context: "Regular university-level participant at AUST",
    kind: "activity",
  },
  {
    title: "Champion & Podium Finisher, University Esports Tournaments",
    context: "AUST CSE Carnival (Team leadership & strategy)",
    kind: "activity",
  },
];

export interface ResumeLink {
  id: string;
  label: string;
  shortLabel: string;
  file: string;
  focus: string;
  audience: string;
  highlights: string[];
}

export const resumes: ResumeLink[] = [
  {
    id: "academic",
    label: "Academic Research CV",
    shortLabel: "Academic CV",
    file: "Md_Nahid_Hossain_General.pdf",
    focus: "Publications, manuscripts, thesis, CGPA & research methodology",
    audience: "For MSc supervisors, labs & scholarship committees",
    highlights: ["IEEE ICCIT 2026 papers", "Research summary", "AUST coursework & thesis"],
  },
  {
    id: "general-swe",
    label: "General Software Engineering CV",
    shortLabel: "General SWE CV",
    file: "FullStack.pdf",
    focus: "Next.js, TypeScript, Node.js, PostgreSQL, Prisma & system delivery",
    audience: "For full-stack & software engineering recruiters",
    highlights: ["VintBD & client storefronts", "Cross-platform Flutter", "REST APIs & databases"],
  },
  {
    id: "blockchain",
    label: "Blockchain & Distributed Systems CV",
    shortLabel: "Blockchain CV",
    file: "Blockchain.pdf",
    focus: "Hyperledger Fabric, Besu, Go-Ethereum, C2PA, PQC & zk-SNARKs",
    audience: "For protocol, Web3 & security engineering teams",
    highlights: ["TrustStream-Fabric", "CCRM 50-chain gossip", "SentinelVeil & CPC"],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning CV",
    shortLabel: "AI & ML CV",
    file: "ML_AI.pdf",
    focus: "Hybrid RAG, cross-lingual retrieval, NLI citation audits & LLM agents",
    audience: "For applied AI, NLP & ML engineering roles",
    highlights: ["Bengali RAG (0.62 R@20)", "TRIAGE 240 trajectories", "InsightDocs & SecureEther"],
  },
];

export const navLinks = [
  { label: "Research", href: "#research" },
  { label: "Research Map", href: "#research-map" },
  { label: "Projects", href: "#work" },
  { label: "Skills", href: "#stack" },
  { label: "Academic & CVs", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
