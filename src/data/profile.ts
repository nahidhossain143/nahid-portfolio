/**
 * Identity, contact and positioning. Single source of truth for the UI,
 * metadata and the chatbot knowledge base.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://md-nahid-hossain.netlify.app").replace(/\/+$/, "");

export const profile = {
  siteUrl,
  name: "Md Nahid Hossain",
  shortName: "Nahid",
  monogram: "NH.",
  tagline: "Computer Science & Engineering Researcher, Full-Stack & Blockchain Developer",
  location: "Dhaka, Bangladesh",
  email: "nahidhoss143@gmail.com",
  phone: "(+880) 1970392161",
  phoneHref: "tel:+8801970392161",
  github: "https://github.com/nahidhossain143",
  githubUser: "nahidhossain143",
  linkedin: "https://linkedin.com/in/nahid-hossain143",
  availability: "Open to Software Engineering, Blockchain, and AI/ML opportunities & research collaborations",
  description:
    "Md Nahid Hossain is a CSE researcher at AUST, Dhaka, building verifiable systems: blockchain media provenance, cross-chain credential revocation, Bengali RAG and full-stack products. First author on three IEEE ICCIT 2026 papers.",
  languages: [
    { name: "Bengali", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
    { name: "Hindi", level: "Conversational" },
  ],
  photo: { src: "/images/profile.webp", alt: "Portrait of Md Nahid Hossain" },
} as const;

export const education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "Ahsanullah University of Science and Technology (AUST)",
  schoolShort: "AUST",
  city: "Dhaka",
  period: "Nov 2022 to Jan 2027 (expected)",
  cgpa: "3.256",
  cgpaScale: "4.00",
  cgpaNote: "through 7th semester",
  thesis: {
    name: "TrustStream",
    title: "Consortium-Endorsed Provenance and Segment Integrity for C2PA-Aligned Live News Streaming",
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
    title: "HSC (Science)",
    school: "Abdul Kadir Mulla City College, Narsingdi",
    period: "2019 to 2021",
    gpa: "5.00/5.00",
  },
} as const;

export interface Achievement {
  title: string;
  context: string;
  kind: "award" | "role" | "esports" | "activity";
}

export const achievements: Achievement[] = [
  { title: "1st Runner-up, Project Showcase", context: "AUST CSE Carnival", kind: "award" },
  { title: "Executive Member", context: "AUST Programming Club", kind: "role" },
  { title: "Champion, PUBG Mobile", context: "AUST CSE Carnival", kind: "esports" },
  { title: "2nd Runner-up, eFootball Mobile", context: "AUST CSE Carnival", kind: "esports" },
  {
    title: "Competitive Programming, Hackathons, Math Olympiad & Quizzes",
    context: "Active participant",
    kind: "activity",
  },
];

export interface ResumeLink {
  label: string;
  file: string;
  focus: string;
}

export const resumes: ResumeLink[] = [
  { label: "General CV", file: "Md_Nahid_Hossain_General.pdf", focus: "Complete academic & engineering CV" },
  { label: "Blockchain CV", file: "Blockchain.pdf", focus: "Hyperledger Fabric, Besu & provenance" },
  { label: "Full-Stack CV", file: "FullStack.pdf", focus: "Next.js, TypeScript, Node & PostgreSQL" },
  { label: "ML & AI CV", file: "ML_AI.pdf", focus: "RAG, LLM agents & retrieval systems" },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
] as const;
