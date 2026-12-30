"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, GitBranch, MapPin, Send, Sparkles, Terminal } from "lucide-react";
import { education, profile } from "@/data/profile";
import { iccitCount, publications } from "@/data/publications";
import { useChat } from "@/components/chatbot/ChatProvider";
import type { GitHubStats } from "@/types";
import { cn, formatDate } from "@/lib/utils";

type LensId = "overview" | "blockchain" | "ai-research" | "fullstack";

interface LensConfig {
  id: LensId;
  label: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  metrics: { value: string; label: string; detail: string }[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; external?: boolean };
}

const lenses: LensConfig[] = [
  {
    id: "overview",
    label: "Overview",
    eyebrow: "Systems · Provenance · Applied AI",
    headline: "Engineering verifiable systems across blockchain, retrieval AI, and full-stack web.",
    subtitle:
      "Final-year CSE researcher at AUST in Dhaka. First author on three IEEE ICCIT 2026 papers spanning C2PA live-stream provenance, cross-chain credential revocation, and citation-audited Bengali RAG.",
    metrics: [
      { value: "3", label: "IEEE ICCIT 2026 Papers", detail: "2 Accepted · 1 Conditionally Accepted" },
      { value: "74.9%", label: "Lower Gossip Overhead", detail: "CCRM revocation across 50 chains" },
      { value: "0.20 → 0.62", label: "Bengali RAG Recall@20", detail: "Hybrid retrieval over 33,961 chunks" },
    ],
    primaryCta: { label: "Explore Projects", href: "#work" },
    secondaryCta: { label: "Read Publications", href: "#research" },
  },
  {
    id: "blockchain",
    label: "Blockchain",
    eyebrow: "Permissioned Ledgers · Cross-Chain · Post-Quantum",
    headline: "Designing cryptographic provenance and scalable cross-chain trust protocols.",
    subtitle:
      "Building consortium workflows on Hyperledger Fabric, gossip accumulators on Hyperledger Besu & Go-Ethereum, C2PA media manifests, and zk-SNARK rollup anchoring.",
    metrics: [
      { value: "74.9%", label: "Message Reduction", detail: "Sparse Merkle Trees + m-of-k checkpoints" },
      { value: "~3,247 TPS", label: "Fabric Throughput", detail: "CPC PRNU + Dempster-Shafer anchoring" },
      { value: "SHA-256", label: "HLS Segment Chains", detail: "TrustStream C2PA + Sepolia verification" },
    ],
    primaryCta: { label: "Inspect Blockchain Work", href: "#work" },
    secondaryCta: { label: "Blockchain CV (PDF)", href: "/resumes/Blockchain.pdf", external: true },
  },
  {
    id: "ai-research",
    label: "AI & Research",
    eyebrow: "Hybrid RAG · Citation Auditing · LLM Agents",
    headline: "Auditing retrieval grounding and clinical agent trajectories beyond surface accuracy.",
    subtitle:
      "Combining BM25, dense retrievers, RRF, and cross-encoder reranking for low-resource Bengali QA, while evaluating multi-turn LLM agent cost and failure modes.",
    metrics: [
      { value: "19% vs 98%", label: "True Citation Support", detail: "mDeBERTa NLI audit vs raw source tags" },
      { value: "59% → 0%", label: "Format Failures Cut", detail: "Grammar-constrained decoding in TRIAGE" },
      { value: "240", label: "Agent Trajectories", detail: "Up to 44x token cost gap measured" },
    ],
    primaryCta: { label: "View Research Papers", href: "#research" },
    secondaryCta: { label: "ML & AI CV (PDF)", href: "/resumes/ML_AI.pdf", external: true },
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    eyebrow: "Next.js · TypeScript · PostgreSQL · Flutter",
    headline: "Shipping end-to-end web and mobile applications built for real commercial workflows.",
    subtitle:
      "Architecting typed storefronts, admin dashboards, multi-step checkouts, and cross-platform Flutter apps backed by PostgreSQL, Prisma, NextAuth.js, and Firebase.",
    metrics: [
      { value: "Next.js 16", label: "VintBD Commerce", detail: "Variant inventory, Prisma & Cloudinary" },
      { value: "Flutter", label: "TrackBangla Mobile", detail: "Firebase auth, directions & push alerts" },
      { value: "Live", label: "Client Storefronts", detail: "Production deployments on Vercel" },
    ],
    primaryCta: { label: "Browse Full-Stack Apps", href: "#work" },
    secondaryCta: { label: "Full-Stack CV (PDF)", href: "/resumes/FullStack.pdf", external: true },
  },
];

export function Hero({ stats }: { stats: GitHubStats }) {
  const [activeLens, setActiveLens] = useState<LensId>("overview");
  const [quickPrompt, setQuickPrompt] = useState("");
  const { openWith } = useChat();

  const lens = lenses.find((l) => l.id === activeLens) ?? lenses[0];

  function handleQuickAsk(e: FormEvent) {
    e.preventDefault();
    const trimmed = quickPrompt.trim();
    openWith(trimmed || "Summarize Nahid's IEEE ICCIT 2026 papers");
    setQuickPrompt("");
  }

  return (
    <section id="top" className="relative pt-8 pb-16 md:pt-14 md:pb-24">
      <div className="container-page">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
              <span className="size-2 rounded-full bg-signal animate-pulse-dot" aria-hidden />
              <span className="font-medium text-ink">{profile.location}</span>
              <span aria-hidden className="text-line-strong">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3 text-muted" aria-hidden />
                <span>AUST CSE</span>
              </span>
            </div>

            <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {profile.name} · {lens.eyebrow}
            </p>

            {/* Role Lens Segmented Control */}
            <div className="mt-4">
              <div
                role="tablist"
                aria-label="Switch portfolio role lens"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-line bg-surface p-1"
              >
                {lenses.map((item) => {
                  const active = item.id === activeLens;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveLens(item.id)}
                      className={cn(
                        "relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {active && (
                        <m.span
                          layoutId="role-lens-pill"
                          transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          className="absolute inset-0 rounded-lg bg-subtle ring-1 ring-line-strong"
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Lens Copy */}
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={lens.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-6"
              >
                <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-ink text-balance sm:text-4xl md:text-[2.75rem]">
                  <span className="sr-only">{profile.name} — </span>
                  {lens.headline}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted text-pretty md:text-lg">
                  {lens.subtitle}
                </p>

                {/* 3 Featured Metric Callouts (Inverted Chalk in Dark Mode via .callout) */}
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {lens.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="callout rounded-xl border border-line p-3.5 transition-colors"
                    >
                      <div className="font-mono text-xl font-bold tracking-tight tabular-nums text-ink">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-ink">{metric.label}</div>
                      <div className="mt-0.5 text-[11px] leading-snug text-muted">{metric.detail}</div>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={lens.primaryCta.href}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                  >
                    <span>{lens.primaryCta.label}</span>
                    <ArrowDownRight className="size-4" aria-hidden />
                  </a>
                  <a
                    href={lens.secondaryCta.href}
                    target={lens.secondaryCta.external ? "_blank" : undefined}
                    rel={lens.secondaryCta.external ? "noopener noreferrer" : undefined}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-5 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                  >
                    <span>{lens.secondaryCta.label}</span>
                    {lens.secondaryCta.external ? (
                      <ArrowUpRight className="size-4 text-muted" aria-hidden />
                    ) : (
                      <ArrowRight className="size-4 text-muted" aria-hidden />
                    )}
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted transition-colors hover:text-ink"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </div>
              </m.div>
            </AnimatePresence>
          </div>

          {/* Right Inverted Polarity Telemetry Card (.spot) */}
          <aside
            aria-label="Engineering and research telemetry"
            className="spot grid-lines rounded-2xl border border-line p-5 shadow-panel sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3.5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink">
                <Terminal className="size-3.5 text-signal-ink" aria-hidden />
                <span>TELEMETRY // NAHID.SYS</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-signal-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                <span className="size-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden />
                LIVE
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-surface/90 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Academic Status</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ink">B.Sc. CSE · {education.schoolShort}</dd>
                <dd className="mt-0.5 font-mono text-[11px] tabular-nums text-muted">
                  CGPA {education.cgpa}/{education.cgpaScale}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface/90 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">IEEE ICCIT 2026</dt>
                <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-signal-ink">
                  {iccitCount} First-Author
                </dd>
                <dd className="mt-0.5 font-mono text-[11px] tabular-nums text-muted">
                  {publications.length} total papers &amp; reviews
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface/90 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">GitHub Repos</dt>
                <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
                  {stats.totalRepos} Public · {stats.totalStars} ★
                </dd>
                <dd className="mt-0.5 truncate font-mono text-[11px] text-muted">
                  Push: {formatDate(stats.lastPushedAt)}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface/90 p-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Thesis Focus</dt>
                <dd className="mt-1 font-display text-sm font-semibold text-ink">{education.thesis.name}</dd>
                <dd className="mt-0.5 font-mono text-[11px] text-muted">C2PA · Fabric · HLS</dd>
              </div>
            </dl>

            {/* Current Focus Areas */}
            <div className="mt-4 rounded-xl border border-line bg-surface/90 p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span>Active Architecture Tracks</span>
                <GitBranch className="size-3 text-muted" aria-hidden />
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-ink/90">
                <li className="flex items-center justify-between gap-2">
                  <span>Consortium media provenance (C2PA + Fabric)</span>
                  <span className="font-mono text-[10px] text-signal-ink">ICCIT&apos;26</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>Cross-chain VC revocation gossip (Besu)</span>
                  <span className="font-mono text-[10px] text-warn-ink">-74.9% msg</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>Bengali RAG citation auditing &amp; LLM agent eval</span>
                  <span className="font-mono text-[10px] text-signal-ink">0.62 R@20</span>
                </li>
              </ul>
            </div>

            {/* Embedded Quick AI Prompt */}
            <form onSubmit={handleQuickAsk} className="mt-4">
              <label htmlFor="hero-ai-input" className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="size-3 text-signal-ink" aria-hidden />
                  Ask Nahid&apos;s AI Assistant
                </span>
                <span>EN · বাংলা · Banglish</span>
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-line bg-surface p-1.5 focus-within:border-signal">
                <input
                  id="hero-ai-input"
                  type="text"
                  value={quickPrompt}
                  onChange={(e) => setQuickPrompt(e.target.value)}
                  maxLength={200}
                  placeholder="Ask about TrustStream, papers, or tech stack..."
                  className="w-full bg-transparent px-2 text-xs text-ink placeholder:text-muted focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Ask AI assistant"
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-signal text-[#04130d] transition-opacity hover:opacity-90"
                >
                  <Send className="size-3.5" aria-hidden />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  "IEEE ICCIT 2026 papers",
                  "TrustStream & CCRM",
                  "Hire or collaborate",
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => openWith(`Tell me about ${chip}`)}
                    className="rounded-md border border-line bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    {chip} →
                  </button>
                ))}
              </div>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}
