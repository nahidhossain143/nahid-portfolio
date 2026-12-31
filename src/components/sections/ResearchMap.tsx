"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  CheckCircle2,
  FileSearch,
  Network,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/Badges";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface MapNode {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  icon: typeof Blocks;
  coreQuestion: string;
  synthesis: string;
  mechanisms: string[];
  linkedWorks: {
    name: string;
    role: string;
    metric: string;
    anchor: string;
  }[];
  x: number;
  y: number;
}

const mapNodes: MapNode[] = [
  {
    id: "blockchain",
    step: "01",
    title: "Blockchain Consensus",
    shortTitle: "Blockchain",
    icon: Blocks,
    coreQuestion: "How do mutually untrusted organizations commit state without a central operator?",
    synthesis:
      "Establishes tamper-evident state finality across permissioned consortium ledgers (Hyperledger Fabric, Besu) and public EVM verification layers (Ethereum Sepolia, Go-Ethereum).",
    mechanisms: [
      "Multi-org Hyperledger Fabric endorsement policies",
      "zk-SNARK rollup batching for compact on-chain state commitments",
      "High-throughput permissioned anchoring (~3,247 TPS)",
    ],
    linkedWorks: [
      {
        name: "TrustStream-Fabric",
        role: "Peer-Reviewed · Accepted",
        metric: "Fabric consortium + Ethereum Sepolia",
        anchor: "#paper-truststream-fabric",
      },
      {
        name: "SentinelVeil",
        role: "Manuscript Under Review",
        metric: "zk-SNARK rollup anchoring",
        anchor: "#paper-sentinelveil",
      },
    ],
    x: 100,
    y: 90,
  },
  {
    id: "provenance",
    step: "02",
    title: "Cryptographic Provenance",
    shortTitle: "Provenance",
    icon: ShieldCheck,
    coreQuestion: "How do we bind physical media and live streams to verifiable origin claims?",
    synthesis:
      "Connects real-world capture devices and live media streams to cryptographic digests before tampering can occur—using C2PA manifests, SHA-256 segment chains, PRNU silicon noise, and post-quantum sealing.",
    mechanisms: [
      "Sequential SHA-256 HLS video segment hash chaining",
      "C2PA-aligned per-segment provenance manifests",
      "PRNU camera fingerprints + gyroscopic Dempster-Shafer fusion",
      "Post-quantum cryptographic sealing & C2PA attack stress-testing",
    ],
    linkedWorks: [
      {
        name: "TrustStream-Fabric",
        role: "Peer-Reviewed · Accepted",
        metric: "Per-segment SHA-256 + C2PA",
        anchor: "#paper-truststream-fabric",
      },
      {
        name: "Causal Provenance Chain (CPC)",
        role: "Manuscript Under Review",
        metric: "PRNU + Gyroscope (~3,247 TPS)",
        anchor: "#paper-cpc",
      },
      {
        name: "SentinelVeil",
        role: "Manuscript Under Review",
        metric: "Post-quantum edge alert sealing",
        anchor: "#paper-sentinelveil",
      },
    ],
    x: 290,
    y: 45,
  },
  {
    id: "distributed-trust",
    step: "03",
    title: "Distributed Trust",
    shortTitle: "Distributed Trust",
    icon: Network,
    coreQuestion: "How do independent verifiers synchronize trust & revocation across dozens of networks?",
    synthesis:
      "Eliminates single-relayer bottlenecks and quadratic O(N²) pairwise bridges using staleness-bounded epidemic gossip, Sparse Merkle Tree accumulators, and threshold-signed checkpoints.",
    mechanisms: [
      "O(N log_f N) staleness-bounded cross-chain gossip dissemination",
      "Sparse Merkle Tree (SMT) credential revocation accumulators",
      "m-of-k threshold-signed state checkpoints on Besu & Geth",
    ],
    linkedWorks: [
      {
        name: "CCRM",
        role: "Peer-Reviewed · Conditionally Accepted",
        metric: "74.9% lower message overhead at 50 chains",
        anchor: "#paper-ccrm",
      },
    ],
    x: 480,
    y: 90,
  },
  {
    id: "ai-retrieval",
    step: "04",
    title: "AI Retrieval (RAG)",
    shortTitle: "AI Retrieval",
    icon: BrainCircuit,
    coreQuestion: "How do AI systems retrieve high-recall, cross-lingual evidence in low-resource languages?",
    synthesis:
      "Bridges lexical and semantic gaps in low-resource Bengali and document-grounded QA through multi-view hybrid retrieval (BM25 + dual dense embeddings), Reciprocal-Rank Fusion, and cross-encoder reranking.",
    mechanisms: [
      "BM25 + dual multilingual dense retrievers (E5) over 33,961 chunks",
      "Reciprocal-Rank Fusion (RRF) + Cross-Encoder precision reranking",
      "Local document-grounded vector search (InsightDocs AI)",
    ],
    linkedWorks: [
      {
        name: "Provenance-Oriented Bengali RAG",
        role: "Peer-Reviewed · Accepted",
        metric: "Recall@20 lifted from 0.20 to 0.62",
        anchor: "#paper-bengali-rag",
      },
      {
        name: "InsightDocs AI",
        role: "Featured Engineering System",
        metric: "Local LLM + page-level PDF citations",
        anchor: "#work",
      },
    ],
    x: 670,
    y: 45,
  },
  {
    id: "citation-verification",
    step: "05",
    title: "Citation & Agent Verification",
    shortTitle: "Citation & Agent Audit",
    icon: FileSearch,
    coreQuestion: "Does the cited evidence genuinely support the AI's claim, and is the agent trajectory reliable?",
    synthesis:
      "Brings the same adversarial verification ethos from blockchain provenance into AI outputs: auditing NLI citation entailment sentence-by-sentence and profiling multi-turn clinical LLM agent trajectories.",
    mechanisms: [
      "mDeBERTa NLI sentence-level citation entailment auditing",
      "240-trajectory clinical agent cost & failure profiling (AgentClinic)",
      "Grammar-constrained decoding eliminating format errors (59% → 0%)",
    ],
    linkedWorks: [
      {
        name: "Provenance-Oriented Bengali RAG",
        role: "Peer-Reviewed · Accepted",
        metric: "98% source-tagged vs 19% truly supported",
        anchor: "#paper-bengali-rag",
      },
      {
        name: "TRIAGE",
        role: "Manuscript Under Review",
        metric: "240 trajectories · 44× cost gap · 0% format errors",
        anchor: "#paper-triage",
      },
    ],
    x: 860,
    y: 90,
  },
];

export function ResearchMap() {
  const [activeId, setActiveId] = useState<string>(mapNodes[1].id);
  const activeIndex = mapNodes.findIndex((n) => n.id === activeId);
  const activeNode = mapNodes[activeIndex] ?? mapNodes[0];

  return (
    <section aria-labelledby="research-map-heading" id="research-map" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="research-map-heading"
          index="03"
          eyebrow="Systems & Research Architecture Map"
          title="One unifying thesis: independent verification without blind trust."
          description="Explore how Nahid's research connects cryptographic ledger consensus and physical media provenance with distributed revocation, cross-lingual retrieval, and empirical verification of AI citations and agent trajectories."
        />

        <Reveal>
          <div className="spot grid-lines overflow-hidden rounded-3xl border border-line p-5 shadow-panel sm:p-7">
            {/* Interactive SVG Network Diagram (Desktop / Tablet) */}
            <div className="hidden md:block">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
                <span>INTERACTIVE RESEARCH CONVERGENCE GRAPH · SELECT ANY NODE TO INSPECT</span>
                <span className="text-signal-ink">
                  Stage {activeNode.step} / 0{mapNodes.length}
                </span>
              </div>

              <div className="relative rounded-2xl border border-line bg-surface/80 px-4 py-5">
                <svg
                  viewBox="0 0 960 150"
                  role="img"
                  aria-label="Interactive research convergence network from Blockchain Consensus to Citation Verification"
                  className="h-36 w-full select-none"
                >
                  {/* Directed primary chain edges */}
                  {mapNodes.slice(0, -1).map((node, idx) => {
                    const next = mapNodes[idx + 1];
                    const highlighted = idx === activeIndex || idx + 1 === activeIndex;
                    return (
                      <g key={`${node.id}-${next.id}`}>
                        <line
                          x1={node.x}
                          y1={node.y}
                          x2={next.x}
                          y2={next.y}
                          stroke={highlighted ? "#14b8a6" : "#323848"}
                          strokeWidth={highlighted ? 2.5 : 1.5}
                          strokeDasharray={highlighted ? undefined : "5 5"}
                        />
                      </g>
                    );
                  })}

                  {/* Cross-domain provenance feedback arc (Cryptographic Provenance -> Citation Verification) */}
                  <path
                    d="M 290 45 Q 575 -15 860 90"
                    fill="none"
                    stroke={
                      activeNode.id === "provenance" || activeNode.id === "citation-verification"
                        ? "#2dd4bf"
                        : "#252936"
                    }
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />

                  {/* Interactive SVG Nodes */}
                  {mapNodes.map((node, idx) => {
                    const selected = node.id === activeId;
                    const adjacent = Math.abs(idx - activeIndex) === 1;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setActiveId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveId(node.id);
                          }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-pressed={selected}
                        aria-label={`${node.step}: ${node.title}`}
                        className="cursor-pointer focus:outline-none"
                      >
                        {selected && (
                          <circle
                            r="29"
                            fill="rgba(20, 184, 166, 0.16)"
                            stroke="#14b8a6"
                            strokeWidth="1.2"
                          />
                        )}
                        <circle
                          r="21"
                          fill={selected ? "#14b8a6" : adjacent ? "#191d28" : "#13161f"}
                          stroke={selected ? "#2dd4bf" : adjacent ? "#4b5563" : "#2e3444"}
                          strokeWidth={selected ? "2" : "1.5"}
                        />
                        <text
                          textAnchor="middle"
                          dy="4"
                          fill={selected ? "#04130f" : "#f4f4f0"}
                          className="font-mono text-[11px] font-bold"
                        >
                          {node.step}
                        </text>
                        <text
                          y="40"
                          textAnchor="middle"
                          fill={selected ? "#2dd4bf" : "#d4d6dd"}
                          className="font-sans text-[11px] font-semibold"
                        >
                          {node.shortTitle}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Accessible Pill Stepper (All viewports, primary control on mobile) */}
            <div
              role="tablist"
              aria-label="Research convergence stages"
              className="mt-0 flex flex-wrap items-center gap-1.5 md:mt-4"
            >
              {mapNodes.map((node, idx) => {
                const selected = node.id === activeId;
                const Icon = node.icon;
                return (
                  <div key={node.id} className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveId(node.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors",
                        selected
                          ? "border-signal bg-signal-soft text-signal-ink"
                          : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
                      )}
                    >
                      <Icon className="size-3.5 shrink-0" aria-hidden />
                      <span className="font-mono text-[10px] opacity-80">{node.step}</span>
                      <span>{node.shortTitle}</span>
                    </button>
                    {idx < mapNodes.length - 1 && (
                      <ArrowRight className="hidden size-3.5 text-muted sm:inline-block" aria-hidden />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Node Deep-Dive Card */}
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-5 grid gap-5 rounded-2xl border border-line bg-surface p-5 lg:grid-cols-12 lg:p-6"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] text-signal-ink">
                    <span>STAGE {activeNode.step}</span>
                    <span aria-hidden>·</span>
                    <span>RESEARCH LAYER</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl font-bold text-ink sm:text-2xl">
                    {activeNode.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs text-ink/90">
                    Research Question: &ldquo;{activeNode.coreQuestion}&rdquo;
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{activeNode.synthesis}</p>

                  <ul className="mt-4 space-y-1.5">
                    {activeNode.mechanisms.map((mItem) => (
                      <li key={mItem} className="flex items-start gap-2 text-xs text-ink/90">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-signal-ink" aria-hidden />
                        <span>{mItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-line bg-bg p-4 lg:col-span-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Papers &amp; Systems at This Layer
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {activeNode.linkedWorks.map((work) => (
                        <a
                          key={work.name}
                          href={work.anchor}
                          className="group block rounded-xl border border-line bg-surface p-3 transition-colors hover:border-signal"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-semibold text-ink group-hover:text-signal-ink">
                              {work.name}
                            </span>
                            <ArrowUpRight className="size-3.5 text-muted group-hover:text-signal-ink" aria-hidden />
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] text-muted">{work.role}</div>
                          <div className="mt-1.5 font-mono text-[11px] text-signal-ink">{work.metric}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
