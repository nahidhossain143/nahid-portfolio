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
  roleBadge: "Software Engineer & Computer Science Researcher",
  heroHeadline: "I build systems that make digital media and AI answers verifiable.",
  heroDescription:
    "Software engineer and Computer Science researcher building production web applications, cryptographic media provenance protocols, decentralized infrastructure, and grounded retrieval-augmented AI systems.",
  tagline: "Software Engineer & CS Researcher · Full-Stack, Applied AI & Distributed Systems",
  location: "Dhaka, Bangladesh",
  affiliation: "Department of CSE, Ahsanullah University of Science and Technology (AUST)",
  affiliationShort: "AUST · Dept. of CSE",
  email: "nahidhoss143@gmail.com",
  phone: "(+880) 1970392161",
  phoneHref: "tel:+8801970392161",
  github: "https://github.com/nahidhossain143",
  githubUser: "nahidhossain143",
  linkedin: "https://linkedin.com/in/nahid-hossain143",
  availability: "Open to software engineering, AI/ML & blockchain roles, MSc research supervision, and collaborations",
  availabilityShort: "Available for Engineering Roles, MSc Supervision & Research Collaboration",
  researchInterests: [
    "Verifiable digital media provenance (C2PA & cryptographic hash chains)",
    "Distributed systems & cross-chain trust infrastructure",
    "Post-quantum & zero-knowledge secure architectures",
    "Retrieval-augmented generation for low-resource languages",
    "Trajectory-level evaluation of agentic & clinical LLM systems",
  ],
  description:
    "Md Nahid Hossain is a software engineer and Computer Science researcher in Dhaka building full-stack web applications, cryptographic provenance systems, cross-chain protocols, and retrieval-augmented AI platforms.",
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
    { name: "Hindi", level: "Conversational" },
  ],
  cutout: {
    src: "/images/profile-cutout.webp",
    width: 719,
    height: 1345,
    alt: "Portrait of Md Nahid Hossain, Software Engineer and Computer Science Researcher",
  },
  photo: {
    src: "/images/profile.webp",
    alt: "Headshot portrait of Md Nahid Hossain",
  },
} as const;

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "Ahsanullah University of Science and Technology (AUST)",
  schoolShort: "AUST",
  city: "Dhaka, Bangladesh",
  period: "Nov 2022 – Jan 2027 (expected)",
  statusNote: "Final-semester undergraduate",
  cgpa: "3.256",
  cgpaScale: "4.00",
  cgpaNote: "verified through 7th semester",
  thesis: {
    name: "TrustStream",
    title: "Consortium-Endorsed Provenance and Segment Integrity for C2PA-Aligned Live News Streaming",
    venueNote: "Peer-Reviewed Conference Paper · Accepted",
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
    period: "2025 – 2026",
    title: "First-Author Research in Distributed Trust, Media Provenance & Applied AI",
    organization: "Department of Computer Science & Engineering, AUST",
    detail:
      "Authored peer-reviewed conference papers and active manuscripts spanning C2PA live-stream provenance (TrustStream), cross-chain credential revocation (CCRM), cross-lingual Bengali RAG citation auditing, clinical LLM agent evaluation (TRIAGE), and post-quantum surveillance (SentinelVeil).",
    category: "research",
  },
  {
    period: "2024 – 2026",
    title: "Full-Stack, Mobile & Applied AI Engineering",
    organization: "Commercial & Open-Source Software Systems",
    detail:
      "Architected and delivered typed e-commerce and wholesale platforms (VintBD, MS SUMA TRADERS), local document-grounded RAG tools (InsightDocs AI), explainable ML dashboards (SecureEther), and cross-platform Flutter apps (TrackBangla).",
    category: "engineering",
  },
  {
    period: "2024 – 2025",
    title: "Club Executive Leadership & Project Showcase Honors",
    organization: "AUST Programming Club & AUST CSE Carnival",
    detail:
      "Earned 1st Runner-up in the AUST CSE Carnival Project Showcase and served as an Executive Member of the AUST Programming Club organizing technical initiatives and contests.",
    category: "leadership",
  },
  {
    period: "Nov 2022 – Jan 2027 (expected)",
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
      "Completed higher secondary education with maximum distinction (5.00/5.00) in the Science stream.",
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
    title: "1st Runner-up, Project Showcase",
    context: "AUST CSE Carnival",
    kind: "award",
  },
  {
    title: "First Author · Peer-Reviewed Systems & AI Papers",
    context: "Media Provenance, Cross-Chain Protocols & Grounded Retrieval",
    kind: "research",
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
    id: "general-swe",
    label: "General Software Engineering CV",
    shortLabel: "General SWE CV",
    file: "FullStack.pdf",
    focus: "Next.js, TypeScript, Node.js, PostgreSQL, Prisma & system delivery",
    audience: "For software & full-stack engineering roles",
    highlights: ["VintBD & client platforms", "TrackBangla Flutter app", "PostgreSQL & Prisma"],
  },
  {
    id: "academic",
    label: "Academic Research CV",
    shortLabel: "Academic CV",
    file: "Md_Nahid_Hossain_General.pdf",
    focus: "Publications, manuscripts, thesis, coursework & research methodology",
    audience: "For MSc supervisors, labs & scholarship committees",
    highlights: ["Peer-reviewed papers", "Undergraduate thesis", "AUST academic record"],
  },
  {
    id: "blockchain",
    label: "Blockchain & Distributed Systems CV",
    shortLabel: "Blockchain CV",
    file: "Blockchain.pdf",
    focus: "Hyperledger Fabric, Besu, Go-Ethereum, C2PA, PQC & zk-SNARKs",
    audience: "For protocol, Web3 & security engineering teams",
    highlights: ["TrustStream provenance", "CCRM 50-chain gossip", "SentinelVeil & CPC"],
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning CV",
    shortLabel: "AI & ML CV",
    file: "ML_AI.pdf",
    focus: "Hybrid RAG, cross-lingual retrieval, NLI citation audits & LLM agents",
    audience: "For applied AI, NLP & ML engineering roles",
    highlights: ["Bengali RAG (0.62 R@20)", "TRIAGE 240 trajectories", "XLM-RoBERTa fine-tuning"],
  },
];

export const navLinks = [
  { label: "Projects", href: "/#work" },
  { label: "Research", href: "/#research" },
  { label: "Architecture Map", href: "/#research-map" },
  { label: "Skills", href: "/#stack" },
  { label: "Academic & CVs", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
