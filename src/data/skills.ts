export interface ProgrammingSkill {
  name: string;
  context: string;
  tier: "primary" | "working";
}

export interface SkillGroup {
  id: string;
  title: string;
  evidence: string;
  /** Technologies actively used in peer-reviewed research or shipped systems. */
  core: string[];
  /** Supporting libraries, protocols, and foundational CS competencies. */
  supporting: string[];
}

export const programmingSkills: ProgrammingSkill[] = [
  { name: "Python", context: "RAG, ML, LLM agents & PQC pipelines", tier: "primary" },
  { name: "TypeScript", context: "Next.js full-stack & typed APIs", tier: "primary" },
  { name: "JavaScript", context: "Node.js, React & WebGL / Three.js", tier: "primary" },
  { name: "Solidity", context: "Ethereum, Besu & Sepolia contracts", tier: "primary" },
  { name: "Dart", context: "Flutter cross-platform mobile apps", tier: "working" },
  { name: "C++", context: "Algorithms & competitive programming", tier: "working" },
  { name: "C", context: "Systems & low-level foundations", tier: "working" },
  { name: "Java", context: "Object-oriented software systems", tier: "working" },
  { name: "C#", context: ".NET web application coursework", tier: "working" },
];

/** Flat array preserved for prompt/knowledge-base consumers. */
export const programmingLanguages = programmingSkills.map((s) => s.name);

export const skillGroups: SkillGroup[] = [
  {
    id: "blockchain",
    title: "Blockchain & Cryptographic Protocols",
    evidence: "TrustStream-Fabric, CCRM, SentinelVeil, CPC, Crypto Pathao",
    core: [
      "Hyperledger Fabric",
      "Hyperledger Besu",
      "Ethereum & Go-Ethereum",
      "Smart Contracts (Solidity)",
      "C2PA Media Provenance",
      "Cryptographic Protocols",
      "Sparse Merkle Trees",
      "Threshold Signatures",
    ],
    supporting: ["IPFS", "zk-SNARKs", "Post-Quantum Cryptography", "Hardhat", "ethers.js"],
  },
  {
    id: "ai",
    title: "AI, Machine Learning & Retrieval",
    evidence: "Bengali RAG, TRIAGE, InsightDocs AI, SecureEther",
    core: [
      "Retrieval-Augmented Generation (RAG)",
      "LLMs & Agent Evaluation",
      "NLP",
      "Transformers (Hugging Face)",
      "Sentence-Transformers",
      "BM25",
      "Reciprocal-Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "Machine Learning (XGBoost, scikit-learn)",
    ],
    supporting: [
      "SHAP Explainability",
      "Grammar-Constrained Decoding",
      "4-bit Quantization",
      "ChromaDB & Ollama",
      "Computer Vision",
      "Pandas, NumPy & SciPy",
    ],
  },
  {
    id: "fullstack",
    title: "Full-Stack, Mobile & Graphics",
    evidence: "VintBD, MS SUMA TRADERS, TrackBangla, 3D Wardrobe",
    core: [
      "React",
      "Next.js (App Router)",
      "Node.js",
      "Express",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ],
    supporting: ["NextAuth.js", "Flutter", "Firebase", "Cloudinary", "Three.js & WebGL (GLSL)"],
  },
  {
    id: "systems",
    title: "Systems, APIs & DevOps",
    evidence: "Research harnesses, containerized ledgers & cloud deployments",
    core: [
      "Docker",
      "Git & GitHub",
      "REST APIs",
      "FastAPI",
      "Cloud Computing",
    ],
    supporting: ["GitLab", "LaTeX (Academic Publishing)", "Operating Systems", "Computer Networks"],
  },
];
