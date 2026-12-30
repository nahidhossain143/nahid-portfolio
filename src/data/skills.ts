export interface SkillGroup {
  id: string;
  title: string;
  usage: string;
  /** Items used in shipped projects or published research. */
  core: string[];
  /** Items used in coursework, prototypes or supporting roles. */
  supporting: string[];
}

export const programmingLanguages = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Solidity",
  "C++",
  "C",
  "Java",
  "C#",
  "Dart",
  "Haskell",
  "Assembly",
];

export const skillGroups: SkillGroup[] = [
  {
    id: "blockchain",
    title: "Blockchain & Cryptography",
    usage: "TrustStream, CCRM, SentinelVeil, CPC",
    core: [
      "Hyperledger Fabric",
      "Hyperledger Besu",
      "Ethereum",
      "Go-Ethereum",
      "Smart Contracts",
      "C2PA",
      "Sparse Merkle Trees",
      "Threshold Signatures",
    ],
    supporting: ["IPFS", "zk-SNARKs", "Post-Quantum Cryptography"],
  },
  {
    id: "ai",
    title: "AI, ML & Retrieval",
    usage: "Bengali RAG, TRIAGE, document assistant",
    core: [
      "RAG",
      "LLM Agents",
      "Hugging Face Transformers",
      "Sentence-Transformers",
      "BM25",
      "Dense Retrieval",
      "RRF",
      "Cross-Encoder Reranking",
      "Fine-Tuning",
      "4-bit Quantization",
    ],
    supporting: ["Computer Vision", "PySpark", "Pandas", "NumPy", "SciPy", "Matplotlib", "spaCy", "NLTK"],
  },
  {
    id: "fullstack",
    title: "Full-Stack & Mobile",
    usage: "VintBD, TrackBangla, MS SUMA TRADERS",
    core: ["Next.js", "React", "Node.js", "Express.js", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth.js"],
    supporting: ["MongoDB", "Cloudinary", "Flutter", "Firebase"],
  },
  {
    id: "systems",
    title: "Systems & DevOps",
    usage: "Containers, version control and CS foundations",
    core: ["Docker", "Git", "GitHub", "GitLab"],
    supporting: ["Operating Systems", "Computer Networks", "Cloud Computing", "Data Structures & Algorithms"],
  },
];
