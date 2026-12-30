"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  Layers,
  Mail,
  MapPin,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { education, profile } from "@/data/profile";
import { iccitCount, publications } from "@/data/publications";
import { useChat } from "@/components/chatbot/ChatProvider";
import type { GitHubStats } from "@/types";
import { cn } from "@/lib/utils";

interface VerificationTrack {
  id: "provenance" | "consensus" | "retrieval";
  label: string;
  paperRef: string;
  statusNote: string;
  pipeline: [string, string, string];
  guarantee: string;
  metric: string;
}

const verificationTracks: VerificationTrack[] = [
  {
    id: "provenance",
    label: "Media Provenance",
    paperRef: "TrustStream-Fabric · IEEE ICCIT 2026",
    statusNote: "Accepted",
    pipeline: ["HLS Segment Stream", "SHA-256 Chain + C2PA", "Fabric + Sepolia Proof"],
    guarantee: "Detects frame-level insertion, stripping, or replay during live news playback without a single trusted broadcaster.",
    metric: "Real-time per-segment verification",
  },
  {
    id: "consensus",
    label: "Cross-Chain Trust",
    paperRef: "CCRM · IEEE ICCIT 2026",
    statusNote: "Conditionally Accepted",
    pipeline: ["50-Chain Mesh", "Sparse Merkle Accumulator", "m-of-k Gossip Checkpoint"],
    guarantee: "Replaces O(N²) pairwise bridges with staleness-bounded O(N log N) gossip across Hyperledger Besu & Go-Ethereum.",
    metric: "74.9% lower message overhead",
  },
  {
    id: "retrieval",
    label: "Grounded AI & Agents",
    paperRef: "Bengali RAG (ICCIT '26) & TRIAGE",
    statusNote: "Empirical Audit",
    pipeline: ["33,961 Corpus Chunks", "BM25 + Dense + RRF", "mDeBERTa Citation Audit"],
    guarantee: "Measures whether cited passages genuinely entail generated claims and bounds multi-turn clinical agent format failures.",
    metric: "Recall@20 0.20 → 0.62 · 0% format errors",
  },
];

export function Hero({ stats }: { stats: GitHubStats }) {
  const [activeTrackId, setActiveTrackId] = useState<VerificationTrack["id"]>("provenance");
  const [quickPrompt, setQuickPrompt] = useState("");
  const { openWith } = useChat();

  const activeTrack = verificationTracks.find((t) => t.id === activeTrackId) ?? verificationTracks[0];

  function handleQuickAsk(e: FormEvent) {
    e.preventDefault();
    const trimmed = quickPrompt.trim();
    openWith(trimmed || "Tell me about Nahid's research and IEEE ICCIT 2026 papers");
    setQuickPrompt("");
  }

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[520px] mask-[linear-gradient(to_bottom,black_25%,transparent_100%)] opacity-75"
      />

      <div className="container-page relative">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity, Headline, Credentials & Primary CTAs */}
          <div className="lg:col-span-7">
            {/* Top Status & Location Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink shadow-2xs">
                <span className="size-2 rounded-full bg-signal animate-pulse-dot" aria-hidden />
                <span>{profile.availabilityShort}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-subtle/70 px-3 py-1 font-mono text-[11px] text-muted">
                <MapPin className="size-3 text-signal-ink" aria-hidden />
                <span>{profile.location}</span>
              </span>
            </div>

            {/* Explicit Name & Academic Affiliation */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {profile.name}
              </p>
              <span aria-hidden className="text-line-strong">
                /
              </span>
              <p className="font-mono text-xs text-signal-ink">
                {profile.roleBadge} · {education.schoolShort}
              </p>
            </div>

            {/* Primary Headline (H1 includes full name for search engines & screen readers) */}
            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink text-balance sm:text-4xl md:text-[2.85rem]">
              <span className="sr-only">{profile.name} — </span>
              {profile.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-[1.0625rem]">
              {profile.heroDescription}
            </p>

            {/* Key Evidence Strip */}
            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-surface p-3.5 shadow-2xs">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  IEEE ICCIT 2026
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  {iccitCount} Papers
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">First author on all three</dd>
              </div>

              <div className="rounded-xl border border-line bg-surface p-3.5 shadow-2xs">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  Research Portfolio
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  {publications.length} Works
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">Provenance, Consensus &amp; RAG</dd>
              </div>

              <div className="col-span-2 rounded-xl border border-line bg-surface p-3.5 shadow-2xs sm:col-span-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  Open Engineering
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  {stats.totalRepos} Repos
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">B.Sc. CSE · {education.schoolShort}</dd>
              </div>
            </dl>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#research"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
              >
                <BookOpen className="size-3.5" aria-hidden />
                <span>Explore Research</span>
              </a>

              <a
                href="#work"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-4.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle"
              >
                <span>View Projects</span>
                <ArrowDownRight className="size-3.5 text-muted" aria-hidden />
              </a>

              <a
                href="/resumes/Md_Nahid_Hossain_General.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4.5 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <Download className="size-3.5 text-signal-ink" aria-hidden />
                <span>Download CV</span>
              </a>
            </div>

            {/* Direct Academic & Engineering Profile Links */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-xs">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-ink"
              >
                <span>GitHub (@{profile.githubUser})</span>
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted transition-colors hover:text-signal-ink"
              >
                <Mail className="size-3.5 text-signal-ink" aria-hidden />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Card + Interactive Verifiable Systems Explorer */}
          <aside
            aria-label="Researcher profile and interactive verification architecture"
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-line bg-surface p-5 shadow-panel sm:p-6">
              {/* Researcher Identity & Portrait Header */}
              <div className="flex items-center gap-4 border-b border-line pb-5">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-line-strong bg-subtle shadow-2xs sm:size-22">
                  <Image
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    fill
                    preload
                    sizes="88px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-signal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                    <ShieldCheck className="size-3" aria-hidden />
                    <span>Verifiable Systems Research</span>
                  </div>
                  <h2 className="mt-1.5 truncate font-display text-lg font-bold text-ink">
                    {profile.name}
                  </h2>
                  <p className="text-xs text-muted">{education.degree}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {education.schoolShort}, Dhaka · Thesis:{" "}
                    <span className="font-semibold text-ink">{education.thesis.name}</span>
                  </p>
                </div>
              </div>

              {/* Interactive Verification Architecture Widget */}
              <div className="mt-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                    <Network className="size-3.5 text-signal-ink" aria-hidden />
                    <span>Interactive Verification Architecture</span>
                  </span>
                  <a
                    href="#research-map"
                    className="font-mono text-[10px] font-medium text-signal-ink hover:underline"
                  >
                    Full map ↓
                  </a>
                </div>

                {/* Track Switcher */}
                <div
                  role="tablist"
                  aria-label="Inspect verification architecture layers"
                  className="mt-2.5 grid grid-cols-3 gap-1 rounded-xl border border-line bg-subtle/75 p-1"
                >
                  {verificationTracks.map((track) => {
                    const selected = track.id === activeTrackId;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTrackId(track.id)}
                        className={cn(
                          "relative rounded-lg px-2 py-1.5 text-center text-[11px] font-medium transition-colors",
                          selected ? "text-ink" : "text-muted hover:text-ink",
                        )}
                      >
                        {selected && (
                          <m.span
                            layoutId="hero-verification-tab"
                            transition={{ type: "spring", stiffness: 460, damping: 34 }}
                            className="absolute inset-0 rounded-lg border border-line bg-surface shadow-2xs"
                          />
                        )}
                        <span className="relative block truncate">{track.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={activeTrack.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="mt-3 rounded-xl border border-line bg-bg p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-ink">
                        {activeTrack.paperRef}
                      </span>
                      <span className="rounded-full bg-signal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                        {activeTrack.statusNote}
                      </span>
                    </div>

                    {/* 3-Node Verification Pipeline */}
                    <ol
                      aria-label={`${activeTrack.label} verification pipeline`}
                      className="mt-3 grid grid-cols-3 gap-1.5"
                    >
                      {activeTrack.pipeline.map((step, index) => (
                        <li
                          key={step}
                          className="relative rounded-lg border border-line bg-surface px-2.5 py-2"
                        >
                          <div className="font-mono text-[9px] uppercase tracking-wider text-signal-ink">
                            0{index + 1}
                          </div>
                          <div className="mt-0.5 text-[11px] font-semibold leading-tight text-ink">
                            {step}
                          </div>
                        </li>
                      ))}
                    </ol>

                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {activeTrack.guarantee}
                    </p>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
                      <CheckCircle2 className="size-3.5 text-signal-ink" aria-hidden />
                      <span>{activeTrack.metric}</span>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>

              {/* Embedded Research Assistant Quick Prompt */}
              <form onSubmit={handleQuickAsk} className="mt-4 border-t border-line pt-4">
                <label
                  htmlFor="hero-ai-input"
                  className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="size-3 text-signal-ink" aria-hidden />
                    <span>Ask Research Assistant</span>
                  </span>
                  <span>EN · বাংলা · Banglish</span>
                </label>
                <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-line bg-bg p-1.5 focus-within:border-signal">
                  <input
                    id="hero-ai-input"
                    type="text"
                    value={quickPrompt}
                    onChange={(e) => setQuickPrompt(e.target.value)}
                    maxLength={200}
                    placeholder="Explain TrustStream, Bengali RAG, or MSc availability..."
                    className="w-full bg-transparent px-2 text-xs text-ink placeholder:text-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Ask AI research assistant"
                    className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink text-bg transition-opacity hover:opacity-90"
                  >
                    <Send className="size-3.5" aria-hidden />
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    "Explain TrustStream",
                    "Contribution to Bengali RAG",
                    "Research collaboration",
                  ].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => openWith(chip)}
                      className="inline-flex items-center gap-1 rounded-md border border-line bg-subtle/60 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      <Layers className="size-2.5 text-signal-ink" aria-hidden />
                      <span>{chip}</span>
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
