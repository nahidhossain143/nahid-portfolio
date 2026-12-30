import type { Publication } from "@/types";

/**
 * Papers and manuscripts. "Accepted" is not "Published": change a status only
 * with a decision letter or DOI in hand.
 */
export const publications: Publication[] = [
  {
    id: "truststream-fabric",
    short: "TrustStream-Fabric",
    title:
      "TrustStream-Fabric: Consortium-endorsed provenance and segment integrity for C2PA-aligned live news streaming",
    authors: ["M. N. Hossain", "N. Yeasmin", "S. Aftab"],
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "accepted",
    domain: "blockchain",
    domainLabel: "Blockchain & Media Provenance",
    summary:
      "Every HLS segment of a live news stream is SHA-256 chain-hashed and paired with a C2PA-aligned manifest. A multi-organisation Hyperledger Fabric consortium endorses each record, and Ethereum Sepolia provides public verification, so viewers can detect tampering in real time.",
    metrics: ["Per-segment SHA-256 chain", "C2PA manifests", "Multi-org Fabric endorsement"],
    keywords: ["Hyperledger Fabric", "C2PA", "HLS", "Ethereum Sepolia"],
    repoUrl: "https://github.com/nahidhossain143/TrustStream",
    bibKey: "hossain2026truststream",
  },
  {
    id: "bengali-rag",
    short: "Provenance-Oriented Bengali RAG",
    title:
      "Provenance-oriented Bengali RAG with cross-lingual multi-view retrieval and citation support analysis",
    authors: ["N. Hossain", "S. Prova", "H. Al Kayem"],
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "accepted",
    domain: "ai-ml",
    domainLabel: "AI / NLP & Retrieval",
    summary:
      "A hybrid retriever (BM25, two dense retrievers, Reciprocal-Rank Fusion and cross-encoder reranking) over 33,961 chunks for Bengali question answering, plus an NLI audit that checks whether cited sources actually support each generated sentence.",
    metrics: ["Recall@20 0.20 → 0.62", "33,961 chunks", "98% tagged vs 19% supported"],
    keywords: ["RAG", "Bengali", "Cross-lingual retrieval", "NLI"],
    bibKey: "hossain2026bengalirag",
  },
  {
    id: "ccrm",
    short: "CCRM",
    title: "CCRM: A staleness-bounded gossip protocol for scalable cross-chain verifiable credential revocation",
    authors: ["M. N. Hossain"],
    venue: "IEEE ICCIT 2026",
    year: 2026,
    status: "conditional",
    domain: "blockchain",
    domainLabel: "Cross-Chain Distributed Systems",
    summary:
      "Replaces pairwise chain bridging with a gossip protocol on Hyperledger Besu and Go-Ethereum. Sparse Merkle Tree revocation accumulators and m-of-k threshold-signed checkpoints bound how stale any verifier's view can be.",
    metrics: ["74.9% less overhead at 50 chains", "Sparse Merkle Trees", "m-of-k checkpoints"],
    keywords: ["Verifiable credentials", "Gossip", "Hyperledger Besu", "Go-Ethereum"],
    bibKey: "hossain2026ccrm",
  },
  {
    id: "triage",
    short: "TRIAGE",
    title: "TRIAGE: Trajectory-level evaluation of clinical LLM agents beyond final accuracy",
    authors: ["M. N. Hossain"],
    venue: null,
    year: 2026,
    status: "review",
    domain: "ai-ml",
    domainLabel: "LLM Agents & Evaluation",
    summary:
      "Evaluates Qwen2.5-7B and Phi-4-mini across 240 logged trajectories on 30 paired AgentClinic cases under direct prompting, CoT, ReAct and multi-agent setups, measuring cost and failure modes, not just final accuracy.",
    metrics: ["240 trajectories", "Up to 44x token cost gap", "Format failures 59% → 0%"],
    keywords: ["LLM agents", "AgentClinic", "ReAct", "Grammar-constrained decoding"],
    bibKey: "hossain2026triage",
  },
  {
    id: "sentinelveil",
    short: "SentinelVeil",
    title: "SentinelVeil: A decentralized, post-quantum secure urban surveillance platform",
    authors: ["M. N. Hossain"],
    venue: null,
    year: 2026,
    status: "review",
    domain: "blockchain",
    domainLabel: "Post-Quantum Security & ZK-Rollups",
    summary:
      "A four-tier pipeline from multi-camera edge ingest to on-chain anchoring. Alerts are sealed with post-quantum cryptography and metadata is batched in zk-SNARK rollups, with no central operator.",
    metrics: ["4-tier pipeline", "Post-quantum sealing", "zk-SNARK batching"],
    keywords: ["Post-quantum cryptography", "zk-SNARKs", "Rollups", "Edge vision"],
    repoUrl: "https://github.com/nahidhossain143/SentinelVeil",
    bibKey: "hossain2026sentinelveil",
  },
  {
    id: "cpc",
    short: "CPC",
    title:
      "Causal Provenance Chain: A blockchain-anchored proof-of-cause framework with sensor fingerprints and trust fusion",
    authors: ["M. N. Hossain"],
    venue: null,
    year: 2026,
    status: "review",
    domain: "blockchain",
    domainLabel: "Blockchain & Sensor Fusion",
    summary:
      "Binds PRNU camera sensor fingerprints and gyroscopic telemetry through Dempster-Shafer trust fusion, then anchors the proof-of-cause record on Hyperledger Fabric.",
    metrics: ["~3,247 TPS on Fabric", "PRNU + gyroscope", "Dempster-Shafer fusion"],
    keywords: ["PRNU", "Sensor fusion", "Dempster-Shafer", "Hyperledger Fabric"],
    bibKey: "hossain2026cpc",
  },
];

export const statusLabel: Record<Publication["status"], string> = {
  accepted: "Accepted",
  conditional: "Conditionally Accepted",
  review: "Under Review",
};

export function statusText(p: Publication): string {
  return p.venue ? `${statusLabel[p.status]} · ${p.venue}` : statusLabel[p.status];
}

export function toBibtex(p: Publication): string {
  const authors = p.authors.join(" and ");
  if (p.venue) {
    return [
      `@inproceedings{${p.bibKey},`,
      `  title     = {${p.title}},`,
      `  author    = {${authors}},`,
      `  booktitle = {Proceedings of the International Conference on Computer and Information Technology (ICCIT)},`,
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
    `  note   = {Manuscript under review}`,
    `}`,
  ].join("\n");
}

export const iccitCount = publications.filter((p) => p.venue === "IEEE ICCIT 2026").length;
