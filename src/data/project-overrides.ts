import type { ProjectOverride } from "@/types";

/**
 * Curation layer on top of live GitHub data. Keys match repository names
 * case-insensitively. Entries whose repository is not public are still shown,
 * badged by `curatedKind`, and switch to live data automatically once a
 * matching public repository appears.
 */
export const projectOverrides: ProjectOverride[] = [
  {
    repo: "TrustStream",
    title: "TrustStream",
    headline: "Tamper-evident live news streaming with consortium-endorsed provenance",
    summary:
      "SHA-256 chain hashing of HLS video segments for real-time tamper detection, with a C2PA-aligned manifest per segment, a multi-organisation Hyperledger Fabric consortium and public verification on Ethereum Sepolia.",
    domain: "blockchain",
    metrics: ["IEEE ICCIT 2026 · Accepted", "Per-segment SHA-256 chain", "Fabric + Sepolia"],
    highlights: [
      "Each HLS segment is hashed and linked to the previous one, so a single altered segment breaks the chain during playback.",
      "C2PA-aligned manifests are produced per segment, keeping provenance aligned with the industry standard.",
      "A multi-org Hyperledger Fabric consortium endorses records; Ethereum Sepolia anchors a public verification path.",
      "Neon PostgreSQL stores stream and segment metadata for fast lookups.",
    ],
    stack: ["Hyperledger Fabric", "Ethereum Sepolia", "C2PA", "HLS", "Node.js", "Neon PostgreSQL"],
    featuredRank: 1,
    role: "Undergraduate thesis, first author",
  },
  {
    repo: "CCRM",
    title: "CCRM",
    headline: "Staleness-bounded gossip for cross-chain credential revocation",
    summary:
      "A Hyperledger Besu and Go-Ethereum gossip protocol that replaces pairwise chain bridging. Sparse Merkle Tree revocation accumulators and m-of-k threshold-signed checkpoints keep revocation state consistent across chains.",
    domain: "blockchain",
    metrics: ["74.9% less overhead at 50 chains", "Sparse Merkle Trees", "m-of-k threshold checkpoints"],
    highlights: [
      "Gossip propagation removes the need for a bridge between every pair of chains.",
      "Revocation state is held in Sparse Merkle Tree accumulators with compact membership proofs.",
      "Checkpoints are signed by an m-of-k threshold of signers, so no single relayer is trusted.",
      "Cut message overhead by 74.9% at 50 chains compared with pairwise bridging.",
    ],
    stack: ["Hyperledger Besu", "Go-Ethereum", "Sparse Merkle Trees", "Threshold Signatures"],
    featuredRank: 2,
    curatedKind: "research",
    role: "Sole author",
  },
  {
    repo: "bengali-rag",
    title: "Bengali RAG with Citation Auditing",
    headline: "Hybrid cross-lingual retrieval and an honest audit of citation support",
    summary:
      "Combines BM25, two dense retrievers, Reciprocal-Rank Fusion and cross-encoder reranking across 33,961 chunks for Bengali question answering, then audits every generated sentence against its cited source with an NLI model.",
    domain: "ai-ml",
    metrics: ["Recall@20 0.20 → 0.62", "33,961 chunks", "XLM-R 0.60 F1 (gold)", "98% tagged, 19% supported"],
    highlights: [
      "Raised Recall@20 from 0.20 to 0.62 on 113 Bengali TyDi QA questions.",
      "Fine-tuned XLM-RoBERTa reached 0.60 F1 on gold passages and 0.18 end-to-end.",
      "An mDeBERTa NLI audit showed 98% of sentences carried source tags while only 19% were actually supported.",
      "Retrieval stack: BM25, two dense retrievers (E5 among them), RRF and cross-encoder reranking.",
    ],
    stack: ["BM25", "E5", "RRF", "Cross-Encoder", "XLM-RoBERTa", "mDeBERTa"],
    featuredRank: 3,
    curatedKind: "research",
    role: "First author, IEEE ICCIT 2026",
  },
  {
    repo: "TRIAGE",
    title: "TRIAGE",
    headline: "Evaluating clinical LLM agents on the path, not just the answer",
    summary:
      "Trajectory-level evaluation of Qwen2.5-7B and Phi-4-mini across 240 logged trajectories on 30 paired AgentClinic cases, comparing direct prompting, CoT, ReAct and multi-agent setups.",
    domain: "ai-ml",
    metrics: ["240 trajectories", "Up to 44x token cost gap", "Format failures 59% → 0%"],
    highlights: [
      "Found up to a 44x token cost difference between strategies with no statistically significant accuracy gap.",
      "Grammar-constrained decoding cut action-format failures from 59% to 0%.",
      "Covers direct prompting, chain-of-thought, ReAct and multi-agent configurations on paired cases.",
    ],
    stack: ["Qwen2.5-7B", "Phi-4-mini", "AgentClinic", "ReAct", "Grammar-Constrained Decoding"],
    featuredRank: 4,
    curatedKind: "research",
    role: "Sole author, under review",
  },
  {
    repo: "SentinelVeil",
    title: "SentinelVeil",
    headline: "Decentralised, post-quantum secure urban surveillance",
    summary:
      "A four-tier pipeline with multi-camera edge ingest, post-quantum cryptography, zk-SNARK rollup metadata batching and on-chain anchoring, with no central operator.",
    domain: "blockchain",
    metrics: ["4-tier pipeline", "Post-quantum sealing", "zk-SNARK rollups"],
    highlights: [
      "Multi-camera edge ingest feeds alerts into the pipeline without a central server.",
      "Alerts are sealed with post-quantum primitives to resist future quantum attacks.",
      "Metadata is batched in a zk-SNARK rollup and anchored on-chain.",
    ],
    stack: ["Python", "Post-Quantum Cryptography", "zk-SNARKs", "Solidity", "Node.js"],
    featuredRank: 5,
    role: "Sole author, under review",
  },
  {
    repo: "CPC",
    title: "Causal Provenance Chain",
    headline: "Proof-of-cause for media, anchored to Hyperledger Fabric",
    summary:
      "Binds PRNU camera sensor fingerprints and gyroscopic telemetry through Dempster-Shafer trust fusion, then anchors the result on Hyperledger Fabric.",
    domain: "blockchain",
    metrics: ["~3,247 TPS", "PRNU fingerprints", "Dempster-Shafer fusion"],
    highlights: [
      "PRNU sensor noise ties a capture to a physical camera.",
      "Gyroscopic telemetry adds an independent signal about how the capture happened.",
      "Dempster-Shafer theory fuses the evidence into a single trust score before anchoring.",
      "Hyperledger Fabric anchoring sustained about 3,247 TPS.",
    ],
    stack: ["Hyperledger Fabric", "PRNU", "Sensor Fusion", "Dempster-Shafer"],
    featuredRank: 6,
    curatedKind: "research",
    role: "Sole author, under review",
  },
  {
    repo: "VintBD",
    title: "VintBD",
    headline: "Full-stack clothing e-commerce for the Bangladeshi market",
    summary:
      "Built with Next.js 16, TypeScript, PostgreSQL, Prisma, NextAuth.js and Cloudinary. Variant-level inventory, multi-step checkout, location-based shipping, order tracking and an admin sales dashboard.",
    domain: "fullstack",
    metrics: ["Next.js 16 + Prisma", "Variant-level inventory", "Admin sales dashboard"],
    highlights: [
      "Inventory is tracked per size and colour variant.",
      "Multi-step checkout with location-based shipping rates.",
      "Google and email/password sign-in through NextAuth.js.",
      "Order tracking for customers and a sales dashboard for admins.",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Cloudinary"],
    featuredRank: 7,
    curatedKind: "private",
  },
  {
    repo: "trackbangla",
    owner: "alaminXpro",
    title: "TrackBangla",
    headline: "Cross-platform travel companion for Bangladesh",
    summary:
      "A Flutter and Firebase app for discovering destinations, with hotel and restaurant directions, bookmarks, reviews, Google and email login, and an admin panel with push notifications.",
    domain: "fullstack",
    metrics: ["Flutter + Firebase", "Admin push notifications", "Team project"],
    highlights: [
      "Destination discovery with directions to nearby hotels and restaurants.",
      "Bookmarks and reviews tied to Google or email accounts.",
      "Admin panel for content management and push notifications.",
      "State managed with Provider and GetX.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Provider", "GetX"],
    demoUrl: "https://youtu.be/yKI1Rc_FCF0",
    demoLabel: "Watch demo",
    featuredRank: 8,
    role: "Contributor",
  },
  {
    repo: "document-aware-chatbot",
    title: "InsightDocs AI",
    headline: "Document-grounded Q&A that runs on local models",
    summary:
      "Answers questions about an uploaded PDF, slide deck or Word file using only that document, cites the pages it used, and runs entirely on local models.",
    domain: "ai-ml",
    metrics: ["Local LLM", "Page-level citations"],
    highlights: [
      "Answers are restricted to the uploaded document and cite the pages used.",
      "Embeddings, vector search and generation all run locally.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama", "React", "TypeScript"],
  },
  {
    repo: "SecureEther",
    title: "SecureEther",
    headline: "Explainable Ethereum fraud detection",
    summary:
      "Flags likely fraudulent Ethereum accounts from transaction features and shows which features drove each prediction.",
    domain: "ai-ml",
    metrics: ["Soft-voting ensemble", "SHAP explanations"],
    highlights: [
      "Ensemble classifier over engineered transaction features.",
      "SHAP values explain each individual prediction in the interface.",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "SHAP", "FastAPI", "React"],
    demoUrl: "https://secure-ether.vercel.app",
  },
  {
    repo: "MS-SUMA-TRADERS",
    title: "MS SUMA TRADERS",
    headline: "Storefront and admin for a rice wholesaler",
    summary:
      "Gives a rice wholesaler in Brahmanbaria an online catalogue, an order flow with local payment options, and an admin panel to run stock and deliveries.",
    domain: "fullstack",
    metrics: ["Live client project", "PostgreSQL + Prisma"],
    highlights: [
      "Order status modelled as a pipeline from placement to delivery.",
      "Admin panel for stock, products and deliveries.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Clerk"],
    demoUrl: "https://ms-suma-traders.vercel.app",
  },
  {
    repo: "MS-SUMA-TRADERS-Andriod-app",
    title: "MS SUMA TRADERS for Android",
    headline: "Flutter companion app for the storefront",
    summary: "Flutter companion app for the MS SUMA TRADERS storefront, with a separate admin build.",
    domain: "fullstack",
    metrics: ["Flutter"],
    highlights: ["Customer and admin builds from one Flutter codebase."],
    stack: ["Flutter", "Dart"],
  },
  {
    repo: "Interactive-3D-Wardrobe",
    title: "Interactive 3D Wardrobe",
    headline: "Real-time WebGL room scene with hand-written shaders",
    summary:
      "A real-time WebGL room scene with hand-written GLSL shaders, built to show the whole graphics pipeline in one explainable piece.",
    domain: "fullstack",
    metrics: ["Custom GLSL shaders", "Raycast picking"],
    highlights: ["Hand-written vertex and fragment shaders.", "Objects are picked with a raycaster and animated with easing."],
    stack: ["Three.js", "WebGL", "GLSL", "JavaScript"],
    demoUrl: "https://nahidhossain143.github.io/Interactive-3D-Wardrobe/",
  },
  {
    repo: "manifest-breach",
    title: "manifest-breach",
    headline: "Stress-testing C2PA manifests",
    summary:
      "Research code that tests whether C2PA manifests can be stripped, replayed or chain-broken, and whether forensic checks catch it. Attack and analysis scripts are in place; no results are published yet.",
    domain: "blockchain",
    metrics: ["C2PA attack scripts"],
    highlights: ["Strip, replay and chain-break attacks against C2PA manifests.", "Forensic checks to detect each attack."],
    stack: ["Python", "Node.js", "c2pa-node", "OpenCV"],
  },
  {
    repo: "crypto-pathao",
    title: "Crypto Pathao",
    headline: "Send test-network ETH through a Solidity contract",
    summary:
      "A small decentralised app for sending test-network ETH through a Solidity contract with MetaMask, with a transaction history view.",
    domain: "blockchain",
    metrics: ["Solidity + MetaMask"],
    highlights: ["Transfers routed through a Solidity contract.", "Transaction history view in the browser."],
    stack: ["Solidity", "Hardhat", "React", "ethers.js"],
    demoUrl: "https://cryptopathao.netlify.app/",
  },
];

/** Repositories that are not projects (profile README, site verification). */
export const hiddenRepos = ["nahidhossain143", "googlecc8fc3a44839ddf6"];

/** Collaborative repositories outside the owner's account. */
export const EXTERNAL_REPOS = ["alaminXpro/trackbangla"];
