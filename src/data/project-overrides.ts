import type { ProjectOverride } from "@/types";

/**
 * Curation layer on top of live GitHub data. Keys match repository names
 * case-insensitively. Entries whose repository is not public remain visible,
 * badged honestly by `curatedKind` and `maturity`, and switch to live GitHub
 * metadata automatically whenever a public repository is available.
 */
export const projectOverrides: ProjectOverride[] = [
  {
    repo: "TrustStream",
    title: "TrustStream",
    categoryLabel: "Media Provenance · Blockchain",
    maturity: "Research System",
    headline: "Tamper-evident live news streaming with consortium-endorsed C2PA provenance",
    summary:
      "Addresses live broadcast manipulation by chaining HLS video segments with SHA-256 digests, binding per-segment C2PA-aligned manifests, endorsing provenance records across a multi-organization Hyperledger Fabric consortium, and anchoring public verification on Ethereum Sepolia.",
    problem:
      "Viewers watching live HLS news streams cannot detect mid-broadcast frame splicing, segment omission, or metadata stripping without trusting a centralized broadcaster.",
    architecture:
      "Live HLS segmenter -> sequential SHA-256 hash chain + C2PA manifest builder -> multi-org Hyperledger Fabric endorsement -> Neon PostgreSQL metadata index + Ethereum Sepolia public verification anchor.",
    contribution:
      "Lead architect & first author. Designed the segment hash-chaining protocol, C2PA manifest pipeline, Fabric chaincode workflow, and Sepolia verification anchor.",
    challenges: [
      "Maintaining real-time HLS playback latency while computing chained SHA-256 digests and C2PA manifests on every segment.",
      "Coordinating permissioned multi-organization Fabric endorsement alongside public Ethereum Sepolia checkpoint verification.",
    ],
    blueprintNodes: ["HLS + SHA-256", "C2PA Manifest", "Fabric + Sepolia"],
    domain: "blockchain",
    metrics: ["Per-segment SHA-256 chain", "C2PA manifests", "Fabric + Sepolia"],
    highlights: [
      "Each HLS segment is hashed and linked to the previous one, so a single altered or dropped segment breaks verification during playback.",
      "C2PA-aligned manifests are generated per segment, keeping stream provenance aligned with open media authenticity standards.",
      "A multi-org Hyperledger Fabric consortium endorses provenance state while Ethereum Sepolia provides public verification.",
      "Neon PostgreSQL indexes stream and segment metadata for low-latency audit queries.",
    ],
    stack: ["Hyperledger Fabric", "Ethereum Sepolia", "C2PA", "HLS", "Node.js", "Neon PostgreSQL"],
    featuredRank: 1,
    slug: "truststream",
    publicationId: "truststream-fabric",
    limitations: [
      "Public anchoring runs on the Ethereum Sepolia testnet, not on mainnet.",
      "This page does not report playback latency or throughput figures.",
    ],
    role: "First Author & Thesis Lead",
  },
  {
    repo: "CCRM",
    title: "CCRM",
    categoryLabel: "Cross-Chain Protocols · Distributed Systems",
    maturity: "Research System",
    headline: "Staleness-bounded gossip protocol for cross-chain verifiable credential revocation",
    summary:
      "Eliminates quadratic pairwise chain bridges for Verifiable Credential revocation using an epidemic gossip layer across Hyperledger Besu and Go-Ethereum, backed by Sparse Merkle Tree accumulators and m-of-k threshold-signed checkpoints.",
    problem:
      "Cross-chain credential verification across N independent ledgers requires O(N²) bilateral bridges or centralized oracle relayers with unbounded revocation staleness.",
    architecture:
      "Origin revocation contract -> Sparse Merkle Tree (SMT) accumulator -> m-of-k threshold-signed checkpoint -> O(N log_f N) bounded-fanout gossip mesh across Hyperledger Besu & Go-Ethereum.",
    contribution:
      "Protocol designer & sole author. Formulated the staleness-bounded gossip protocol, implemented SMT accumulators and threshold checkpointing, and ran 50-chain simulations.",
    challenges: [
      "Bounding maximum revocation view staleness across asynchronous chains without introducing a single trusted relayer.",
      "Keeping membership and non-revocation proofs compact under frequent credential updates across 50 EVM networks.",
    ],
    blueprintNodes: ["SMT Accumulator", "m-of-k Quorum", "50-Chain Gossip"],
    domain: "blockchain",
    metrics: ["74.9% less overhead at 50 chains", "Sparse Merkle Trees", "m-of-k checkpoints"],
    highlights: [
      "Replaces O(N²) pairwise chain bridging with O(N log_f N) gossip dissemination.",
      "Revocation state is compressed in Sparse Merkle Tree accumulators with compact inclusion/exclusion proofs.",
      "Checkpoints are attested by an m-of-k threshold of signers so no single relayer is trusted.",
      "Reduced cross-chain message overhead by 74.9% at 50 chains compared with bilateral bridging.",
    ],
    stack: ["Hyperledger Besu", "Go-Ethereum", "Solidity", "Sparse Merkle Trees", "Threshold Signatures"],
    featuredRank: 2,
    slug: "ccrm",
    publicationId: "ccrm",
    limitations: [
      "The 74.9% reduction comes from 50-chain simulations compared with pairwise bridging, not from a production deployment.",
    ],
    curatedKind: "research",
    role: "Protocol Designer & Sole Author",
  },
  {
    repo: "bengali-rag",
    title: "Provenance-Oriented Bengali RAG",
    categoryLabel: "Retrieval AI · Low-Resource NLP",
    maturity: "Research System",
    headline: "Cross-lingual multi-view retrieval and NLI citation-entailment auditing for Bengali QA",
    summary:
      "Solves low-resource Bengali retrieval misses and unverified LLM citations by combining BM25, dual dense retrievers, Reciprocal-Rank Fusion, and cross-encoder reranking across 33,961 chunks, paired with an mDeBERTa NLI audit of every cited claim.",
    problem:
      "Single-retriever Bengali QA struggles with morphological and cross-lingual mismatch, while RAG generators attach plausible source tags [i] to claims unsupported by retrieved passages.",
    architecture:
      "33,961-chunk Bengali corpus -> BM25 + dual multilingual dense retrievers (E5) -> Reciprocal-Rank Fusion -> Cross-Encoder reranker -> QA/Generation -> mDeBERTa NLI sentence entailment verifier.",
    contribution:
      "Lead ML engineer & first author. Built the hybrid multi-view retrieval stack, fine-tuned XLM-RoBERTa QA baseline, and sentence-level mDeBERTa citation support evaluator.",
    challenges: [
      "Aligning lexical BM25 signals with cross-lingual dense embeddings across morphologically rich Bengali text.",
      "Distinguishing superficial citation formatting (98% of sentences tagged) from genuine textual entailment (19% of citations supported).",
    ],
    blueprintNodes: ["BM25 + Dual Dense", "RRF + Reranker", "mDeBERTa NLI Audit"],
    domain: "ai-ml",
    metrics: ["Recall@20 0.20 → 0.62", "33,961 chunks", "19% of citations supported"],
    highlights: [
      "Lifted Recall@20 from 0.20 to 0.62 on 113 Bengali TyDi QA benchmark questions over 33,961 chunks.",
      "Fine-tuned XLM-RoBERTa achieved 0.60 F1 on gold passages versus 0.18 F1 end-to-end.",
      "mDeBERTa NLI auditing revealed 98% of generated sentences carried source tags, but only 19% of citations were judged supported.",
      "Integrates BM25, multilingual E5 dense retrieval, Reciprocal-Rank Fusion, and cross-encoder reranking.",
    ],
    stack: ["Python", "BM25", "Multilingual E5", "RRF", "Cross-Encoder", "XLM-RoBERTa", "mDeBERTa"],
    featuredRank: 3,
    slug: "bengali-rag",
    publicationId: "bengali-rag",
    limitations: [
      "Retrieval was evaluated on 113 Bengali TyDi QA questions, a small benchmark.",
      "End-to-end answer quality is still low: 0.18 F1, against 0.60 when the correct passage is given.",
      "Citation support is judged by an NLI model, so the 19% figure depends on that model's accuracy.",
    ],
    curatedKind: "research",
    role: "Lead ML & Retrieval Engineer",
  },
  {
    repo: "TRIAGE",
    title: "TRIAGE",
    categoryLabel: "LLM Agents · Clinical AI Evaluation",
    maturity: "Research System",
    headline: "Trajectory-level evaluation of clinical LLM agents beyond final diagnostic accuracy",
    summary:
      "Audits multi-turn clinical LLM agents (Qwen2.5-7B and Phi-4-mini) across 240 trajectories on 30 paired AgentClinic cases, exposing up to a 44× token cost gap across strategies and eliminating action-format errors via grammar-constrained decoding.",
    problem:
      "Outcome-only clinical LLM benchmarks obscure runaway token consumption, brittle tool/action formatting errors, and erratic multi-turn diagnostic trajectories.",
    architecture:
      "30 paired AgentClinic clinical simulations -> Direct / CoT / ReAct / Multi-Agent runners (Qwen2.5-7B & Phi-4-mini) -> Grammar-Constrained Decoder -> 240-trajectory cost & failure profiler.",
    contribution:
      "Sole author (Manuscript Under Review). Engineered the paired evaluation harness, grammar-constrained decoding integration, and trajectory-level statistical analysis.",
    challenges: [
      "Comparing heterogeneous single-turn and multi-agent architectures fairly across paired partial-observability clinical cases.",
      "Eliminating high-frequency malformed action emissions (59% failure rate) in small open-weight models without degrading reasoning.",
    ],
    blueprintNodes: ["AgentClinic Cases", "4 Agent Topologies", "Constrained Decoder"],
    domain: "ai-ml",
    metrics: ["240 trajectories", "Up to 44x token cost gap", "Format failures 59% → 0%"],
    highlights: [
      "Measured up to a 44× token cost difference across strategies without a statistically significant diagnostic accuracy gain.",
      "Grammar-constrained decoding reduced action-format failures from 59% down to 0%.",
      "Systematically compares Direct prompting, Chain-of-Thought, ReAct, and Multi-Agent setups across 30 paired cases.",
    ],
    stack: ["Python", "Qwen2.5-7B", "Phi-4-mini", "AgentClinic", "ReAct", "Grammar-Constrained Decoding"],
    featuredRank: 4,
    slug: "triage",
    publicationId: "triage",
    limitations: [
      "The study covers 30 simulated cases and two small open-weight models, so the results may not carry over to larger models.",
      "AgentClinic cases are simulations. The study does not test real clinical use.",
    ],
    curatedKind: "research",
    role: "Sole Author · Under Review",
  },
  {
    repo: "SentinelVeil",
    title: "SentinelVeil",
    categoryLabel: "Post-Quantum Security · ZK-Rollups",
    maturity: "Research System",
    headline: "Decentralized, post-quantum secure urban surveillance provenance platform",
    summary:
      "Replaces centralized surveillance silos with a four-tier operatorless pipeline combining multi-camera edge event detection, post-quantum cryptographic sealing, zk-SNARK rollup metadata batching, and on-chain smart-contract anchoring.",
    problem:
      "Centralized urban surveillance databases create insider tampering risks, single points of breach, and vulnerability to harvest-now-decrypt-later quantum attacks.",
    architecture:
      "Multi-camera edge vision ingest -> post-quantum cryptographic encryption & signature sealing -> off-chain zk-SNARK rollup batcher -> Solidity verification contract.",
    contribution:
      "Sole author & system developer. Architected and implemented the four-tier edge-to-rollup provenance workflow and smart-contract verification layer.",
    challenges: [
      "Sealing edge alerts with post-quantum primitives while keeping downstream verification practical.",
      "Compressing multi-camera alert metadata commitments via zk-SNARK rollups to minimize on-chain gas and storage.",
    ],
    blueprintNodes: ["Edge Vision", "PQC Sealing", "zk-SNARK Anchor"],
    domain: "blockchain",
    metrics: ["4-tier pipeline", "Post-quantum sealing", "zk-SNARK rollups"],
    highlights: [
      "Multi-camera edge ingest processes alerts without routing raw video into a single central operator.",
      "Alerts are sealed with post-quantum cryptographic primitives for long-horizon evidentiary security.",
      "Metadata transitions are batched inside zk-SNARK rollups and anchored on-chain.",
    ],
    stack: ["Python", "Post-Quantum Cryptography", "zk-SNARKs", "Solidity", "Node.js"],
    featuredRank: 7,
    role: "Sole Author & Lead Developer",
  },
  {
    repo: "VintBD",
    title: "VintBD",
    categoryLabel: "Full-Stack Web · E-Commerce",
    maturity: "Production Application",
    headline: "Full-stack apparel e-commerce platform engineered for the Bangladeshi market",
    summary:
      "End-to-end commercial storefront and operations dashboard featuring size/color variant inventory, multi-step checkout with location-tiered shipping, NextAuth.js authentication, customer order tracking, and admin analytics.",
    problem:
      "Local apparel merchants require variant-accurate stock control, Bangladesh-specific delivery zone pricing, and unified order tracking rather than generic single-SKU templates.",
    architecture:
      "Next.js App Router + TypeScript UI -> Server Route Handlers & NextAuth.js -> Prisma ORM + PostgreSQL relational schema -> Cloudinary media pipeline.",
    contribution:
      "Sole full-stack engineer. Designed the relational Prisma schema, variant inventory engine, multi-step checkout, authentication flows, and admin sales dashboard.",
    challenges: [
      "Preventing stock race conditions across size-and-color SKU variants during concurrent checkouts.",
      "Structuring role-protected admin analytics, media uploads, and regional shipping rules cleanly in TypeScript.",
    ],
    blueprintNodes: ["Next.js + Auth", "Prisma + Postgres", "Variant Inventory"],
    domain: "fullstack",
    metrics: ["Next.js + TypeScript", "Variant-level inventory", "Admin sales dashboard"],
    highlights: [
      "Tracks stock accurately at the individual size and color variant level.",
      "Multi-step checkout with Bangladesh location-based shipping calculations and order lifecycle tracking.",
      "Google OAuth and credential authentication via NextAuth.js.",
      "Dedicated admin console for catalogue management, order fulfillment, and sales reporting.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Tailwind CSS", "Cloudinary"],
    featuredRank: 5,
    slug: "vintbd",
    curatedKind: "private",
    role: "Sole Full-Stack Engineer",
  },
  {
    repo: "document-aware-chatbot",
    title: "InsightDocs AI",
    categoryLabel: "Local RAG · Applied AI",
    maturity: "Research System",
    headline: "Privacy-preserving document Q&A running locally with page-level citations",
    summary:
      "Ingests uploaded PDFs, slide decks, and Word documents into a local ChromaDB vector index and answers user questions strictly from document context using local Ollama LLMs with explicit page citations.",
    problem:
      "Researchers and teams analyzing confidential PDFs or lecture decks need grounded page-cited answers without sending private documents to external cloud LLM APIs.",
    architecture:
      "React + TypeScript frontend -> FastAPI document parser & chunker -> local embeddings + ChromaDB vector store -> local Ollama LLM generation with page-source attribution.",
    contribution:
      "Sole developer. Built the multi-format ingestion pipeline, local vector retrieval API in FastAPI, strict context-grounding prompts, and React chat interface.",
    challenges: [
      "Preserving accurate page boundaries across PDF, PPTX, and DOCX parsing so citations map back to exact source pages.",
      "Constraining local open-weight models via Ollama to abstain rather than hallucinate when answers fall outside the document.",
    ],
    blueprintNodes: ["PDF/DOCX Parser", "ChromaDB Vectors", "Local Ollama QA"],
    domain: "ai-ml",
    metrics: ["100% Local LLM", "Page-level citations", "PDF · PPTX · DOCX"],
    highlights: [
      "Restricts answers strictly to the uploaded document and cites exact page numbers used.",
      "Embeddings, ChromaDB vector search, and Ollama LLM inference execute locally with zero third-party data leakage.",
      "Supports multi-format document uploads through a typed React and FastAPI stack.",
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama", "React", "TypeScript"],
    featuredRank: 6,
    slug: "insightdocs-ai",
    role: "Sole Developer",
  },
  {
    repo: "SecureEther",
    title: "SecureEther",
    categoryLabel: "Blockchain Analytics · Explainable ML",
    maturity: "Research System",
    headline: "Explainable Ethereum fraud detection with ensemble classifiers and SHAP attribution",
    summary:
      "Detects anomalous and fraudulent Ethereum accounts from engineered on-chain transaction behavior and explains the exact feature contributions behind every prediction through interactive SHAP visualizations.",
    problem:
      "Black-box fraud classifiers flag suspicious blockchain addresses without giving security analysts interpretable evidence for why an account was scored high-risk.",
    architecture:
      "Ethereum transaction feature engineering -> soft-voting ensemble classifier (XGBoost + scikit-learn) -> SHAP feature attribution engine -> FastAPI backend + React dashboard.",
    contribution:
      "Sole developer. Engineered the transaction behavioral feature pipeline, trained the soft-voting ML ensemble, integrated per-prediction SHAP explanations, and deployed the web interface.",
    challenges: [
      "Handling severe class imbalance and skewed transaction distributions across benign vs illicit Ethereum addresses.",
      "Computing and presenting per-instance SHAP feature attributions clearly in a live web interface.",
    ],
    blueprintNodes: ["ETH Tx Features", "Voting Ensemble", "SHAP Explainer UI"],
    domain: "ai-ml",
    metrics: ["Soft-voting ensemble", "SHAP explanations", "Live web demo"],
    highlights: [
      "Combines gradient-boosted and classical estimators in a soft-voting ensemble over engineered Ethereum account features.",
      "Renders per-address SHAP values so analysts inspect which behavioral features drove each fraud score.",
      "Deployed interactive React interface connected to the inference pipeline.",
    ],
    stack: ["Python", "scikit-learn", "XGBoost", "SHAP", "FastAPI", "React"],
    demoUrl: "https://secure-ether.vercel.app",
    featuredRank: 8,
    role: "Sole Developer",
  },
  {
    repo: "Interactive-3D-Wardrobe",
    title: "Interactive 3D Wardrobe",
    categoryLabel: "Computer Graphics · WebGL",
    maturity: "Interactive Graphics Demo",
    headline: "Real-time WebGL 3D room environment with custom hand-written GLSL shaders",
    summary:
      "An interactive 3D graphics showcase built with WebGL and Three.js featuring custom vertex and fragment shaders, dynamic lighting, raycast object picking, and eased articulated animations.",
    problem:
      "Demonstrating low-level programmable graphics pipeline concepts (custom GLSL shading, transforms, and raycast picking) interactively in the browser at 60 FPS.",
    architecture:
      "Custom GLSL vertex & fragment shaders -> Three.js / WebGL scene graph -> pointer raycasting & state controller -> eased kinematic door/drawer animations.",
    contribution:
      "Sole developer. Authored the GLSL vertex/fragment shaders, 3D geometry hierarchy, raycast interaction controller, and camera/lighting rig.",
    challenges: [
      "Writing custom GLSL lighting and surface shaders directly rather than relying solely on built-in material presets.",
      "Mapping 2D pointer coordinates cleanly to nested 3D scene objects via raycasting and smooth kinematic transitions.",
    ],
    blueprintNodes: ["Custom GLSL", "WebGL Scene Graph", "Raycast Picking"],
    domain: "fullstack",
    metrics: ["Custom GLSL shaders", "Raycast object picking", "Live WebGL"],
    highlights: [
      "Implements hand-written GLSL vertex and fragment shaders demonstrating the programmable rendering pipeline.",
      "Supports interactive object selection via 3D raycasting with smooth eased state transitions.",
      "Runs directly in standard desktop and mobile browsers via GitHub Pages.",
    ],
    stack: ["Three.js", "WebGL", "GLSL", "JavaScript"],
    demoUrl: "https://nahidhossain143.github.io/Interactive-3D-Wardrobe/",
    featuredRank: 9,
    role: "Sole Developer",
  },
  {
    repo: "trackbangla",
    owner: "alaminXpro",
    title: "TrackBangla",
    categoryLabel: "Cross-Platform Mobile · Flutter",
    maturity: "Collaborative Mobile App",
    headline: "Cross-platform Flutter & Firebase travel companion for exploring Bangladesh",
    summary:
      "Mobile application for discovering tourist destinations across Bangladesh with nearby hotel and restaurant routing, bookmarks, user reviews, Google/email authentication, and an admin push-notification console.",
    problem:
      "Domestic travelers in Bangladesh lack a unified mobile directory combining destination guides, nearby lodging/dining directions, community reviews, and real-time travel alerts.",
    architecture:
      "Flutter & Dart mobile client (Provider + GetX state management) -> Firebase Authentication & Cloud Firestore -> integrated directions + admin content & push notification panel.",
    contribution:
      "Core contributor in a collaborative engineering team. Implemented destination discovery flows, Firebase data integration, authentication state wiring, and UI screens.",
    challenges: [
      "Synchronizing real-time Firestore reviews, bookmarks, and admin updates smoothly on mobile connections.",
      "Structuring reactive navigation and state cleanly across customer views and administrative management tools.",
    ],
    blueprintNodes: ["Flutter + Dart", "Firebase Auth/DB", "Maps & Push Admin"],
    domain: "fullstack",
    metrics: ["Flutter + Firebase", "Admin push alerts", "Video walkthrough"],
    highlights: [
      "Destination discovery paired with directions to nearby hotels and restaurants across Bangladesh.",
      "User bookmarks and community reviews backed by Firebase Authentication (Google & email).",
      "Dedicated admin panel for database curation and broadcast push notifications.",
      "Reactive state management using Provider and GetX.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Provider", "GetX"],
    demoUrl: "https://youtu.be/yKI1Rc_FCF0",
    demoLabel: "Watch demo",
    featuredRank: 10,
    role: "Core Mobile Contributor",
  },
  {
    repo: "CPC",
    title: "Causal Provenance Chain",
    categoryLabel: "Sensor Forensics · Permissioned Blockchain",
    maturity: "Research System",
    headline: "Physical sensor proof-of-cause anchored to Hyperledger Fabric at ~3,247 TPS",
    summary:
      "Binds PRNU optical sensor fingerprints and gyroscopic motion telemetry through Dempster-Shafer evidence fusion, then anchors immutable proof-of-cause records on Hyperledger Fabric.",
    problem:
      "Software-only cryptographic signatures cannot verify whether captured footage genuinely originated from a physical camera undergoing real-world motion.",
    architecture:
      "PRNU silicon noise + IMU gyroscope capture -> Dempster-Shafer uncertainty fusion -> Hyperledger Fabric consortium anchoring (~3,247 TPS).",
    contribution:
      "Sole author (Manuscript Under Review). Designed the multi-sensor trust fusion formulation and benchmarked Hyperledger Fabric throughput.",
    challenges: [
      "Fusing noisy physical optical and inertial signals under uncertainty using Dempster-Shafer belief theory.",
      "Sustaining high-throughput provenance commits (~3,247 TPS) on Hyperledger Fabric.",
    ],
    blueprintNodes: ["PRNU + Gyro", "Dempster-Shafer", "Fabric ~3,247 TPS"],
    domain: "blockchain",
    metrics: ["~3,247 TPS", "PRNU fingerprints", "Dempster-Shafer fusion"],
    highlights: [
      "PRNU sensor noise ties visual media directly to a physical camera sensor.",
      "Gyroscopic telemetry provides an independent physical motion witness during capture.",
      "Dempster-Shafer theory fuses multi-sensor evidence into a unified trust score prior to anchoring.",
      "Benchmarked on Hyperledger Fabric at ~3,247 TPS.",
    ],
    stack: ["Hyperledger Fabric", "PRNU", "Sensor Fusion", "Dempster-Shafer", "Python"],
    featuredRank: 11,
    curatedKind: "research",
    role: "Sole Author · Under Review",
  },
  {
    repo: "MS-SUMA-TRADERS",
    title: "MS SUMA TRADERS",
    categoryLabel: "Full-Stack Web · Client System",
    maturity: "Client Deployment",
    headline: "Commercial wholesale catalogue, order pipeline, and inventory admin system",
    summary:
      "Built for a regional rice wholesaler in Brahmanbaria with an online product catalogue, local payment ordering pipeline, and an administrative dashboard for stock and delivery operations.",
    problem:
      "Digitizing wholesale rice catalogue browsing, order tracking, and delivery management for a regional trading business.",
    architecture:
      "React storefront & admin UI -> Node.js + Express REST API -> Prisma ORM + PostgreSQL + Clerk authentication.",
    contribution:
      "Full-stack developer. Delivered the customer storefront, order status pipeline, PostgreSQL/Prisma backend, and admin stock console.",
    challenges: [
      "Modeling multi-stage wholesale order fulfillment from placement through local delivery.",
    ],
    blueprintNodes: ["React Storefront", "Express + Clerk", "Prisma + Postgres"],
    domain: "fullstack",
    metrics: ["Live client project", "PostgreSQL + Prisma"],
    highlights: [
      "Order lifecycle modeled cleanly from placement through dispatch and delivery.",
      "Admin console for stock control, product updates, and delivery tracking.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Clerk"],
    demoUrl: "https://ms-suma-traders.vercel.app",
    role: "Full-Stack Developer",
  },
  {
    repo: "MS-SUMA-TRADERS-Andriod-app",
    title: "MS SUMA TRADERS Mobile",
    categoryLabel: "Mobile · Flutter",
    maturity: "Client Deployment",
    headline: "Flutter Android companion app for the MS SUMA TRADERS storefront",
    summary: "Cross-platform Flutter mobile client and separate admin build accompanying the MS SUMA TRADERS wholesale platform.",
    blueprintNodes: ["Flutter Client", "Admin Build", "REST Integration"],
    domain: "fullstack",
    metrics: ["Flutter + Dart"],
    highlights: ["Customer and administrative Android builds maintained from a unified Flutter codebase."],
    stack: ["Flutter", "Dart"],
  },
  {
    repo: "manifest-breach",
    title: "manifest-breach",
    categoryLabel: "Media Security · C2PA Forensics",
    maturity: "Research System",
    headline: "Adversarial stress-testing suite for C2PA media provenance manifests",
    summary:
      "Experimental security testbed evaluating strip, replay, and chain-break attacks against C2PA provenance manifests paired with forensic detection scripts.",
    blueprintNodes: ["C2PA Target", "Strip/Replay Attack", "Forensic Detector"],
    domain: "blockchain",
    metrics: ["C2PA attack scripts", "Forensic checks"],
    highlights: [
      "Implements manifest stripping, replay, and hash-chain break scenarios against C2PA media.",
      "Pairs each adversarial test with forensic verification checks (work-in-progress research code).",
    ],
    stack: ["Python", "Node.js", "c2pa-node", "OpenCV"],
  },
  {
    repo: "crypto-pathao",
    title: "Crypto Pathao",
    categoryLabel: "Web3 · Smart Contracts",
    maturity: "Smart Contract Prototype",
    headline: "Testnet ETH transfer dApp powered by Solidity smart contracts and MetaMask",
    summary:
      "Decentralized test-network application for routing ETH transfers and metadata through a custom Solidity contract with MetaMask wallet signing and on-chain history.",
    blueprintNodes: ["React + MetaMask", "ethers.js", "Solidity Contract"],
    domain: "blockchain",
    metrics: ["Solidity + Hardhat", "MetaMask"],
    highlights: [
      "Routes testnet ETH transfers through a verified Solidity smart contract.",
      "Displays live transaction history in a React + ethers.js frontend.",
    ],
    stack: ["Solidity", "Hardhat", "React", "ethers.js"],
    demoUrl: "https://cryptopathao.netlify.app/",
  },
];

/** Repositories that are not projects (profile README, site verification). */
export const hiddenRepos = ["nahidhossain143", "googlecc8fc3a44839ddf6"];

/** Collaborative repositories outside the owner's account. */
export const EXTERNAL_REPOS = ["alaminXpro/trackbangla"];
