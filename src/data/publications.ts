import type { PaperStatus, Publication, ResearchCategory } from "@/types";

/**
 * Verified peer-reviewed conference papers and manuscripts under review.
 * Never alter a publication status without an official decision letter or DOI.
 */

export const researchCategories: {
  id: "all" | ResearchCategory;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "all",
    label: "All Research",
    shortLabel: "All",
    description: "Complete first-author portfolio across verifiable media, distributed consensus, and grounded AI.",
  },
  {
    id: "blockchain-systems",
    label: "Blockchain & Distributed Systems",
    shortLabel: "Blockchain & Systems",
    description: "Permissioned consortium ledgers, cross-chain revocation gossip, and zero-knowledge rollups.",
  },
  {
    id: "ai-ml",
    label: "Artificial Intelligence & Machine Learning",
    shortLabel: "AI & ML",
    description: "Cross-lingual hybrid retrieval, low-resource NLP, and NLI citation-entailment auditing.",
  },
  {
    id: "media-provenance",
    label: "Digital Media Provenance & Cybersecurity",
    shortLabel: "Media Provenance & Security",
    description: "C2PA live-stream integrity, post-quantum surveillance sealing, and physical sensor trust fusion.",
  },
  {
    id: "llm-agents",
    label: "LLM Agents & Evaluation",
    shortLabel: "LLM Agents & Eval",
    description: "Trajectory-level clinical agent evaluation, cost-accuracy trade-offs, and constrained decoding.",
  },
];

export const publications: Publication[] = [
  {
    id: "truststream-fabric",
    code: "C1",
    short: "TrustStream-Fabric",
    title:
      "TrustStream-Fabric: Consortium-endorsed provenance and segment integrity for C2PA-aligned live news streaming",
    authors: ["M. N. Hossain", "N. Yeasmin", "S. Aftab"],
    authorContribution:
      "First author & undergraduate thesis lead · Designed per-segment SHA-256 HLS chaining, C2PA manifest binding, multi-org Hyperledger Fabric endorsement, and Ethereum Sepolia anchoring.",
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "accepted",
    domain: "blockchain",
    domainLabel: "Media Provenance & Consortium Blockchain",
    category: "media-provenance",
    secondaryCategories: ["blockchain-systems"],
    summary:
      "Every HLS segment of a live news stream is SHA-256 chain-hashed and paired with a C2PA-aligned manifest. A multi-organisation Hyperledger Fabric consortium endorses each record, and Ethereum Sepolia provides public verification, so viewers can detect tampering in real time.",
    abstract:
      "Live HTTP Live Streaming (HLS) broadcasts lack real-time, end-to-end cryptographic provenance that viewers can verify without trusting a single broadcaster. TrustStream-Fabric binds each live HLS video segment into a sequential SHA-256 hash chain paired with a C2PA-aligned provenance manifest, endorses segment records across a multi-organization Hyperledger Fabric consortium, and anchors public verification checkpoints on Ethereum Sepolia.",
    problem:
      "Live news streams distributed over HLS are vulnerable to mid-stream segment splicing, frame deletion, replay injection, and metadata stripping, while existing C2PA workflows primarily target static post-capture files rather than multi-party live broadcasts.",
    methodology:
      "Segments incoming live video streams, links consecutive HLS chunks via cryptographic SHA-256 hash chaining, generates per-segment C2PA-aligned manifests, executes multi-organization endorsement on Hyperledger Fabric, indexes stream metadata in Neon PostgreSQL, and anchors public checkpoints to Ethereum Sepolia.",
    contributions: [
      "Designed sequential SHA-256 segment hash chaining for live HLS broadcasts so altering, reordering, or dropping a single segment breaks playback verification immediately.",
      "Constructed per-segment C2PA-aligned provenance manifests connecting capture identity and cryptographic digests.",
      "Engineered a dual-ledger verification path combining multi-organization Hyperledger Fabric endorsement with public Ethereum Sepolia smart-contract verification.",
    ],
    results: [
      {
        metric: "Per-segment SHA-256 chain",
        detail: "Real-time tamper and segment-drop detection across sequential HLS media chunks.",
      },
      {
        metric: "C2PA-aligned manifests",
        detail: "Standards-aligned provenance metadata bound directly to live streaming segments.",
      },
      {
        metric: "Fabric + Sepolia dual trust",
        detail: "Multi-organization consortium endorsement paired with public on-chain auditability.",
      },
    ],
    metrics: ["Per-segment SHA-256 chain", "C2PA manifests", "Multi-org Fabric + Sepolia"],
    technologies: [
      "Hyperledger Fabric",
      "Ethereum Sepolia",
      "C2PA",
      "HLS Streaming",
      "SHA-256",
      "Node.js",
      "Neon PostgreSQL",
    ],
    keywords: ["Hyperledger Fabric", "C2PA", "HLS", "Ethereum Sepolia", "Media Provenance"],
    architectureSteps: [
      {
        stage: "01 · Capture & Chaining",
        component: "HLS Segmenter + SHA-256",
        detail: "Hashes each live segment with the prior digest to prevent silent insertion or deletion.",
      },
      {
        stage: "02 · Standards Binding",
        component: "C2PA Manifest Builder",
        detail: "Packages segment hash, origin assertions, and signature metadata per chunk.",
      },
      {
        stage: "03 · Consortium Consensus",
        component: "Hyperledger Fabric Multi-Org",
        detail: "Enforces cross-organization endorsement before committing provenance state.",
      },
      {
        stage: "04 · Public Audit",
        component: "Ethereum Sepolia + Player",
        detail: "Anchors public checkpoints so viewers verify stream integrity during playback.",
      },
    ],
    repoUrl: "https://github.com/nahidhossain143/TrustStream",
    bibKey: "hossain2026truststream",
  },
  {
    id: "bengali-rag",
    code: "C2",
    short: "Provenance-Oriented Bengali RAG",
    title:
      "Provenance-oriented Bengali RAG with cross-lingual multi-view retrieval and citation support analysis",
    authors: ["N. Hossain", "S. Prova", "H. Al Kayem"],
    authorContribution:
      "First author · Architected the cross-lingual multi-view retrieval pipeline (BM25, dual dense retrievers, RRF, cross-encoder reranking) and the mDeBERTa NLI citation-support audit.",
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "accepted",
    domain: "ai-ml",
    domainLabel: "Cross-Lingual RAG & Citation Verification",
    category: "ai-ml",
    secondaryCategories: ["llm-agents"],
    summary:
      "A hybrid retriever (BM25, two dense retrievers, Reciprocal-Rank Fusion and cross-encoder reranking) over 33,961 chunks for Bengali question answering, plus an NLI audit that checks whether cited sources actually support each generated sentence.",
    abstract:
      "Retrieval-augmented generation (RAG) in low-resource Bengali faces compounding failures in first-stage retrieval and unverified inline citations. We introduce a cross-lingual multi-view retrieval pipeline over 33,961 document chunks combining BM25, two dense retrievers, Reciprocal-Rank Fusion (RRF), and cross-encoder reranking, paired with a sentence-level mDeBERTa natural language inference (NLI) audit of citation entailment.",
    problem:
      "Single-retriever Bengali QA pipelines miss relevant passages due to morphological variation and cross-lingual terminology, while LLM generators routinely emit superficial citation markers [i] that are not entailed by the cited passage.",
    methodology:
      "Indexes 33,961 Bengali knowledge chunks, fuses sparse BM25 with two dense multilingual embedding retrievers (including E5) via Reciprocal-Rank Fusion, reranks candidates with a cross-encoder, evaluates fine-tuned XLM-RoBERTa QA on Bengali TyDi QA, and audits generated citations sentence-by-sentence with mDeBERTa NLI.",
    contributions: [
      "Built a multi-view hybrid retrieval stack raising Recall@20 from 0.20 to 0.62 on 113 Bengali TyDi QA benchmark questions over 33,961 chunks.",
      "Quantified the gap between gold-passage QA (0.60 F1 with fine-tuned XLM-RoBERTa) and end-to-end retrieval-conditioned QA (0.18 F1).",
      "Demonstrated via mDeBERTa NLI auditing that 98% of generated sentences carried source tags, but only 19% of citations were judged supported by the cited passage.",
    ],
    results: [
      {
        metric: "Recall@20: 0.20 → 0.62",
        detail: "3.1× retrieval recall gain across 113 Bengali TyDi QA queries over 33,961 chunks.",
      },
      {
        metric: "XLM-R F1: 0.60 gold / 0.18 E2E",
        detail: "Isolates retrieval quality as the primary bottleneck in Bengali extractive/generative QA.",
      },
      {
        metric: "98% of sentences tagged, 19% of citations supported",
        detail: "mDeBERTa NLI audit exposing surface citation hallucination versus true textual entailment.",
      },
    ],
    metrics: ["Recall@20 0.20 → 0.62", "33,961 chunks", "19% of citations supported"],
    technologies: [
      "Python",
      "BM25",
      "Multilingual E5",
      "Reciprocal-Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "XLM-RoBERTa",
      "mDeBERTa NLI",
      "Sentence-Transformers",
    ],
    keywords: ["RAG", "Bengali NLP", "Cross-lingual retrieval", "NLI Citation Audit"],
    architectureSteps: [
      {
        stage: "01 · Multi-View Index",
        component: "33,961 Bengali Chunks",
        detail: "Parallel lexical BM25 index and dual multilingual dense vector indices.",
      },
      {
        stage: "02 · Rank Fusion",
        component: "Reciprocal-Rank Fusion",
        detail: "Merges sparse + dense candidate lists, lifting Recall@20 from 0.20 to 0.62.",
      },
      {
        stage: "03 · Rerank & Generate",
        component: "Cross-Encoder + QA/LLM",
        detail: "Re-scores top candidates and produces answers with inline passage citations.",
      },
      {
        stage: "04 · Provenance Audit",
        component: "mDeBERTa NLI Entailment",
        detail: "Verifies whether each cited passage supports its generated claim (19% of citations did).",
      },
    ],
    bibKey: "hossain2026bengalirag",
  },
  {
    id: "ccrm",
    code: "C3",
    short: "CCRM",
    title: "CCRM: A staleness-bounded gossip protocol for scalable cross-chain verifiable credential revocation",
    authors: ["M. N. Hossain"],
    authorContribution:
      "Sole author · Designed the staleness-bounded gossip protocol, Sparse Merkle Tree revocation accumulators, m-of-k threshold-signed checkpoints, and 50-chain Besu/Geth evaluation.",
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "conditional",
    domain: "blockchain",
    domainLabel: "Cross-Chain Distributed Systems",
    category: "blockchain-systems",
    summary:
      "Replaces pairwise chain bridging with a gossip protocol on Hyperledger Besu and Go-Ethereum. Sparse Merkle Tree revocation accumulators and m-of-k threshold-signed checkpoints bound how stale any verifier's view can be.",
    abstract:
      "Propagating Verifiable Credential (VC) revocations across N heterogeneous blockchains via bilateral bridges incurs O(N²) communication overhead or relies on centralized relayers. CCRM introduces an O(N log_f N) staleness-bounded gossip protocol backed by Sparse Merkle Tree (SMT) accumulators and m-of-k threshold-signed checkpoints, evaluated across Hyperledger Besu and Go-Ethereum networks.",
    problem:
      "When credentials issued on one ledger are verified on another, pairwise cross-chain bridges scale quadratically O(N²) with network count, creating unsustainable message traffic and unbounded revocation staleness windows.",
    methodology:
      "Compresses per-chain credential revocation state into Sparse Merkle Tree accumulators, attests periodic state roots via m-of-k threshold signatures to eliminate single-relayer trust, and disseminates checkpoints through a bounded-fanout epidemic gossip layer across Hyperledger Besu and Go-Ethereum nodes.",
    contributions: [
      "Replaced O(N²) bilateral cross-chain bridging with O(N log_f N) epidemic gossip propagation with formal staleness bounds.",
      "Implemented Sparse Merkle Tree revocation accumulators enabling compact cryptographic membership and non-revocation proofs.",
      "Eliminated single-relayer trust bottlenecks via m-of-k threshold-signed revocation checkpoints, reducing message overhead by 74.9% across 50 chains.",
    ],
    results: [
      {
        metric: "74.9% less message overhead",
        detail: "Measured at 50 interconnected chains relative to pairwise bilateral bridging.",
      },
      {
        metric: "O(N²) → O(N log_f N)",
        detail: "Logarithmic gossip dissemination scaling across heterogeneous EVM networks.",
      },
      {
        metric: "SMT + m-of-k checkpoints",
        detail: "Bounded verifier staleness with compact proofs on Hyperledger Besu & Go-Ethereum.",
      },
    ],
    metrics: ["74.9% less overhead at 50 chains", "Sparse Merkle Trees", "m-of-k checkpoints"],
    technologies: [
      "Hyperledger Besu",
      "Go-Ethereum (Geth)",
      "Solidity",
      "Sparse Merkle Trees",
      "Threshold Signatures",
      "Gossip Protocols",
    ],
    keywords: ["Verifiable credentials", "Gossip", "Hyperledger Besu", "Go-Ethereum"],
    architectureSteps: [
      {
        stage: "01 · Origin Revocation",
        component: "Issuer Ledger Registry",
        detail: "Records credential revocation event on the issuing EVM chain.",
      },
      {
        stage: "02 · State Compression",
        component: "Sparse Merkle Accumulator",
        detail: "Updates deterministic revocation root with compact inclusion/exclusion proofs.",
      },
      {
        stage: "03 · Quorum Attestation",
        component: "m-of-k Threshold Signers",
        detail: "Produces trust-minimized, timestamped checkpoint certificates.",
      },
      {
        stage: "04 · Mesh Dissemination",
        component: "Besu & Geth Gossip Layer",
        detail: "Propagates in O(N log_f N) hops, cutting 50-chain overhead by 74.9%.",
      },
    ],
    bibKey: "hossain2026ccrm",
  },
  {
    id: "triage",
    code: "M1",
    short: "TRIAGE",
    title: "TRIAGE: Trajectory-level evaluation of clinical LLM agents beyond final accuracy",
    authors: ["M. N. Hossain"],
    authorContribution:
      "Sole author · Built the multi-paradigm trajectory logging harness, grammar-constrained decoding integration, and 240-trajectory cost/failure evaluation.",
    venue: null,
    year: 2026,
    status: "review",
    domain: "ai-ml",
    domainLabel: "LLM Agents & Evaluation",
    category: "llm-agents",
    secondaryCategories: ["ai-ml"],
    summary:
      "Evaluates Qwen2.5-7B and Phi-4-mini across 240 logged trajectories on 30 paired AgentClinic cases under direct prompting, CoT, ReAct and multi-agent setups, measuring cost and failure modes, not just final accuracy.",
    abstract:
      "Outcome-only clinical LLM benchmarks conceal severe operational risks in multi-turn diagnostic agents, including runaway token consumption and malformed tool invocations. TRIAGE conducts a trajectory-level audit of Qwen2.5-7B and Phi-4-mini across 240 logged runs on 30 paired AgentClinic cases under Direct, Chain-of-Thought, ReAct, and Multi-Agent architectures.",
    problem:
      "Evaluating clinical AI agents solely on final diagnosis accuracy hides structural action-format failures, redundant questioning loops, and order-of-magnitude cost disparities across prompting strategies.",
    methodology:
      "Executes paired experiments on 30 AgentClinic clinical cases across two open-weight models (Qwen2.5-7B and Phi-4-mini) and four reasoning topologies (240 total trajectories), profiling token economics, turn-by-turn failure modes, and grammar-constrained decoding.",
    contributions: [
      "Audited 240 full multi-turn clinical trajectories across Direct, CoT, ReAct, and Multi-Agent setups on 30 paired AgentClinic cases.",
      "Uncovered up to a 44× token cost gap across agentic strategies without a statistically significant improvement in final diagnostic accuracy.",
      "Applied grammar-constrained decoding to clinical action emission, reducing action-format failures from 59% to 0%.",
    ],
    results: [
      {
        metric: "240 clinical trajectories",
        detail: "Paired evaluation across 30 AgentClinic cases, 2 models, and 4 agent topologies.",
      },
      {
        metric: "Up to 44× token cost gap",
        detail: "Reveals steep compute overhead in complex agent loops without accuracy gains.",
      },
      {
        metric: "Format failures: 59% → 0%",
        detail: "Eliminated malformed clinical tool/action calls via grammar-constrained decoding.",
      },
    ],
    metrics: ["240 trajectories", "Up to 44x token cost gap", "Format failures 59% → 0%"],
    technologies: [
      "Python",
      "Qwen2.5-7B",
      "Phi-4-mini",
      "AgentClinic",
      "ReAct & Multi-Agent",
      "Grammar-Constrained Decoding",
      "4-bit Quantization",
    ],
    keywords: ["LLM agents", "AgentClinic", "ReAct", "Grammar-constrained decoding"],
    architectureSteps: [
      {
        stage: "01 · Clinical Environment",
        component: "30 Paired AgentClinic Cases",
        detail: "Interactive patient-doctor diagnostic simulations with partial observability.",
      },
      {
        stage: "02 · Agent Topologies",
        component: "Direct · CoT · ReAct · Multi",
        detail: "Runs Qwen2.5-7B and Phi-4-mini across 240 controlled trajectories.",
      },
      {
        stage: "03 · Output Guardrail",
        component: "Grammar-Constrained Decoder",
        detail: "Enforces valid clinical action syntax, cutting format errors from 59% to 0%.",
      },
      {
        stage: "04 · Trajectory Profiler",
        component: "Cost & Failure Auditor",
        detail: "Quantifies token efficiency (up to 44× gap) alongside diagnostic accuracy.",
      },
    ],
    bibKey: "hossain2026triage",
  },
  {
    id: "sentinelveil",
    code: "M2",
    short: "SentinelVeil",
    title: "SentinelVeil: A decentralized, post-quantum secure urban surveillance platform",
    authors: ["M. N. Hossain"],
    authorContribution:
      "Sole author · Architected the four-tier edge-to-chain surveillance pipeline, post-quantum cryptographic sealing, and zk-SNARK rollup metadata batching.",
    venue: null,
    year: 2026,
    status: "review",
    domain: "blockchain",
    domainLabel: "Post-Quantum Security & ZK-Rollups",
    category: "media-provenance",
    secondaryCategories: ["blockchain-systems"],
    summary:
      "A four-tier pipeline from multi-camera edge ingest to on-chain anchoring. Alerts are sealed with post-quantum cryptography and metadata is batched in zk-SNARK rollups, with no central operator.",
    abstract:
      "Centralized urban surveillance platforms create single points of compromise, operator tampering risks, and long-term vulnerability to quantum decryption. SentinelVeil proposes a four-tier decentralized architecture integrating multi-camera edge ingest, post-quantum cryptographic sealing, zk-SNARK rollup batching of event metadata, and immutable smart-contract anchoring.",
    problem:
      "Urban safety monitoring systems typically rely on trusted central administrators and classical public-key primitives, exposing sensitive civic evidence to retroactive manipulation and harvest-now-decrypt-later quantum threats.",
    methodology:
      "Separates surveillance processing into four decoupled tiers: edge camera event detection, post-quantum encryption and signature sealing of alert payloads, off-chain zk-SNARK rollup batching of metadata proofs, and on-chain verification contracts.",
    contributions: [
      "Designed a four-tier operatorless surveillance provenance pipeline eliminating centralized evidence custody.",
      "Integrated post-quantum cryptographic sealing at edge ingest to protect long-horizon evidentiary integrity.",
      "Batched alert metadata commitments inside zk-SNARK rollups to reduce on-chain footprint while preserving public verifiability.",
    ],
    results: [
      {
        metric: "4-tier decentralized pipeline",
        detail: "Decouples edge ingest, PQC sealing, ZK batching, and on-chain anchoring.",
      },
      {
        metric: "Post-quantum sealing",
        detail: "Quantum-resistant authentication and confidentiality for surveillance alerts.",
      },
      {
        metric: "zk-SNARK rollup batching",
        detail: "Compact cryptographic metadata commitments with no central operator.",
      },
    ],
    metrics: ["4-tier pipeline", "Post-quantum sealing", "zk-SNARK batching"],
    technologies: [
      "Python",
      "Post-Quantum Cryptography",
      "zk-SNARKs",
      "Solidity",
      "Smart Contracts",
      "Node.js",
      "Edge Computer Vision",
    ],
    keywords: ["Post-quantum cryptography", "zk-SNARKs", "Rollups", "Edge vision"],
    architectureSteps: [
      {
        stage: "01 · Edge Ingest",
        component: "Multi-Camera Vision Nodes",
        detail: "Captures local anomaly alerts without streaming raw feeds to a central silo.",
      },
      {
        stage: "02 · Quantum Defense",
        component: "Post-Quantum Crypto Seal",
        detail: "Encrypts and signs alert digests using quantum-resistant primitives.",
      },
      {
        stage: "03 · Proof Aggregation",
        component: "zk-SNARK Rollup Batcher",
        detail: "Compresses multi-event metadata transitions into succinct validity proofs.",
      },
      {
        stage: "04 · Immutable Anchor",
        component: "On-Chain Verifier Contract",
        detail: "Commits batched provenance roots with zero trusted central operator.",
      },
    ],
    repoUrl: "https://github.com/nahidhossain143/SentinelVeil",
    bibKey: "hossain2026sentinelveil",
  },
  {
    id: "cpc",
    code: "M3",
    short: "Causal Provenance Chain (CPC)",
    title:
      "Causal Provenance Chain: A blockchain-anchored proof-of-cause framework with sensor fingerprints and trust fusion",
    authors: ["M. N. Hossain"],
    authorContribution:
      "Sole author · Formulated the physical-sensor proof-of-cause model combining PRNU fingerprints, gyroscopic telemetry, Dempster-Shafer fusion, and Hyperledger Fabric anchoring.",
    venue: null,
    year: 2026,
    status: "review",
    domain: "blockchain",
    domainLabel: "Sensor Forensics & Blockchain Provenance",
    category: "media-provenance",
    secondaryCategories: ["blockchain-systems"],
    summary:
      "Binds PRNU camera sensor fingerprints and gyroscopic telemetry through Dempster-Shafer trust fusion, then anchors the proof-of-cause record on Hyperledger Fabric.",
    abstract:
      "Digital signatures verify key ownership after media creation but cannot prove that visual evidence originated from a real optical sensor undergoing physical capture motion. Causal Provenance Chain (CPC) couples Photo-Response Non-Uniformity (PRNU) sensor fingerprints with concurrent gyroscopic telemetry via Dempster-Shafer evidence fusion and anchors proof-of-cause records on Hyperledger Fabric.",
    problem:
      "AI-synthesized or replayed visual feeds can be signed by valid cryptographic keys at the software layer, bypassing provenance schemes that lack physical sensor-origin verification.",
    methodology:
      "Extracts device-specific PRNU silicon noise residuals alongside inertial gyroscope motion traces at capture time, fuses multi-modal sensor uncertainty using Dempster-Shafer belief theory into a composite trust score, and commits immutable proof-of-cause records to a permissioned Hyperledger Fabric ledger.",
    contributions: [
      "Linked physical optical sensor identity (PRNU) with inertial capture motion (gyroscopic telemetry) to establish proof-of-cause provenance.",
      "Applied Dempster-Shafer theory of evidence to fuse uncertain, potentially noisy multi-sensor signals before ledger commitment.",
      "Benchmarked permissioned ledger anchoring on Hyperledger Fabric at ~3,247 transactions per second (TPS).",
    ],
    results: [
      {
        metric: "~3,247 TPS on Fabric",
        detail: "Sustained Hyperledger Fabric anchoring throughput for fused provenance records.",
      },
      {
        metric: "PRNU + Gyroscope binding",
        detail: "Multi-modal physical sensor verification resisting synthetic software injection.",
      },
      {
        metric: "Dempster-Shafer fusion",
        detail: "Principled uncertainty-aware trust scoring across optical and inertial signals.",
      },
    ],
    metrics: ["~3,247 TPS on Fabric", "PRNU + gyroscope", "Dempster-Shafer fusion"],
    technologies: [
      "Hyperledger Fabric",
      "PRNU Sensor Forensics",
      "Gyroscopic Telemetry",
      "Dempster-Shafer Fusion",
      "Python",
    ],
    keywords: ["PRNU", "Sensor fusion", "Dempster-Shafer", "Hyperledger Fabric"],
    architectureSteps: [
      {
        stage: "01 · Physical Sensing",
        component: "PRNU + Gyroscope Capture",
        detail: "Extracts camera silicon noise residual alongside concurrent IMU motion.",
      },
      {
        stage: "02 · Evidence Fusion",
        component: "Dempster-Shafer Engine",
        detail: "Combines multi-sensor belief masses while accounting for signal uncertainty.",
      },
      {
        stage: "03 · High-TPS Commit",
        component: "Hyperledger Fabric Anchor",
        detail: "Records immutable proof-of-cause commitments at ~3,247 TPS.",
      },
      {
        stage: "04 · Forensic Verification",
        component: "Causal Audit Verifier",
        detail: "Confirms both physical sensor origin and post-capture ledger integrity.",
      },
    ],
    bibKey: "hossain2026cpc",
  },
];

export const statusLabel: Record<PaperStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  conditional: "Conditionally Accepted",
  review: "Under Review",
  preparation: "In Preparation",
};

export function statusText(p: Publication): string {
  return p.venue ? `${statusLabel[p.status]} · ${p.venue}` : statusLabel[p.status];
}

export function matchesResearchCategory(p: Publication, category: "all" | ResearchCategory): boolean {
  if (category === "all") return true;
  if (p.category === category) return true;
  return p.secondaryCategories?.includes(category) ?? false;
}

export function toBibtex(p: Publication): string {
  const authors = p.authors.join(" and ");
  if (p.venue) {
    return [
      `@inproceedings{${p.bibKey},`,
      `  title     = {${p.title}},`,
      `  author    = {${authors}},`,
      `  booktitle = {Proceedings of the IEEE International Conference on Computer and Information Technology (ICCIT)},`,
      `  publisher = {IEEE},`,
      `  year      = {${p.year}},`,
      `  note      = {${statusLabel[p.status]}}`,
      `}`,
    ].join("\n");
  }
  return [
    `@unpublished{${p.bibKey},`,
    `  title  = {${p.title}},`,
    `  author = {${authors}},`,
    `  year   = {${p.year}},`,
    `  note   = {${statusLabel[p.status]}}`,
    `}`,
  ].join("\n");
}

export const iccitCount = publications.filter((p) => p.venue === "IEEE ICCIT 2026").length;
