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
  Sparkles,
} from "lucide-react";
import { education, profile } from "@/data/profile";
import { publications } from "@/data/publications";
import { useChat } from "@/components/chatbot/ChatProvider";
import type { GitHubStats } from "@/types";
import { cn } from "@/lib/utils";

interface FocusTrack {
  id: "fullstack" | "blockchain" | "ai";
  label: string;
  systemRef: string;
  domainNote: string;
  pipeline: [string, string, string];
  summary: string;
  metric: string;
}

const focusTracks: FocusTrack[] = [
  {
    id: "fullstack",
    label: "Full-Stack Systems",
    systemRef: "VintBD · MS SUMA TRADERS · TrackBangla",
    domainNote: "Production Web & Mobile",
    pipeline: ["Next.js + TypeScript", "Prisma + PostgreSQL", "Auth, Payments & Admin"],
    summary:
      "End-to-end commercial web and Flutter mobile applications featuring variant-level inventory, role-based admin dashboards, and real-time cloud sync.",
    metric: "Shipped client & commercial platforms",
  },
  {
    id: "blockchain",
    label: "Distributed Trust",
    systemRef: "TrustStream · CCRM · SentinelVeil",
    domainNote: "Protocols & Provenance",
    pipeline: ["SHA-256 + C2PA", "Sparse Merkle + Gossip", "Fabric · Besu · EVM"],
    summary:
      "Cryptographic media provenance for live HLS streams and staleness-bounded cross-chain credential revocation without single-operator bottlenecks.",
    metric: "74.9% lower cross-chain gossip overhead",
  },
  {
    id: "ai",
    label: "Applied AI & RAG",
    systemRef: "InsightDocs AI · Bengali RAG · TRIAGE",
    domainNote: "Retrieval & Agents",
    pipeline: ["BM25 + Dense + RRF", "Cross-Encoder Rerank", "Citation & Agent Audit"],
    summary:
      "Document-grounded local LLM assistants, cross-lingual retrieval pipelines, NLI citation verification, and grammar-constrained clinical agent evaluation.",
    metric: "Recall@20 0.20 → 0.62 · 0% format errors",
  },
];

export function Hero({ stats }: { stats: GitHubStats }) {
  const [activeTrackId, setActiveTrackId] = useState<FocusTrack["id"]>("fullstack");
  const [quickPrompt, setQuickPrompt] = useState("");
  const { openWith } = useChat();

  const activeTrack = focusTracks.find((t) => t.id === activeTrackId) ?? focusTracks[0];

  function handleQuickAsk(e: FormEvent) {
    e.preventDefault();
    const trimmed = quickPrompt.trim();
    openWith(trimmed || "Tell me about Nahid's key software projects and research");
    setQuickPrompt("");
  }

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-24">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[520px] mask-[linear-gradient(to_bottom,black_25%,transparent_100%)] opacity-70"
      />

      <div className="container-page relative">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity, Headline, Summary & CTAs */}
          <div className="lg:col-span-7 lg:pt-2">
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

            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                {profile.name}
              </p>
              <span aria-hidden className="text-line-strong">
                /
              </span>
              <p className="font-mono text-xs text-signal-ink">
                {profile.roleBadge}
              </p>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-ink text-balance sm:text-4xl md:text-[2.8rem]">
              <span className="sr-only">{profile.name} — </span>
              {profile.heroHeadline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-[1.0625rem]">
              {profile.heroDescription}
            </p>

            {/* Balanced Engineering + Research Key Evidence Strip */}
            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-surface p-3.5 shadow-2xs">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  Open Engineering
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  {stats.totalRepos} Repos
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">Web, Mobile, Ledger &amp; ML</dd>
              </div>

              <div className="rounded-xl border border-line bg-surface p-3.5 shadow-2xs">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  Research Output
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  {publications.length} Papers
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">Peer-reviewed &amp; active works</dd>
              </div>

              <div className="col-span-2 rounded-xl border border-line bg-surface p-3.5 shadow-2xs sm:col-span-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                  Academic Base
                </dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-ink">
                  B.Sc. CSE
                </dd>
                <dd className="mt-0.5 text-[11px] text-muted">{education.schoolShort}, Dhaka</dd>
              </div>
            </dl>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#work"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
              >
                <span>View Projects</span>
                <ArrowDownRight className="size-3.5" aria-hidden />
              </a>

              <a
                href="#research"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-4.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle"
              >
                <BookOpen className="size-3.5 text-signal-ink" aria-hidden />
                <span>Explore Research</span>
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

            {/* Direct Profile Links */}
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

          {/* Right Column: Studio Portrait Showcase + Interactive Domain Explorer */}
          <aside
            aria-label="Portrait and engineering architecture overview"
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-panel">
              {/* Top Portrait Stage */}
              <div className="grid-lines relative flex flex-col justify-between overflow-hidden border-b border-line bg-linear-to-b from-subtle/95 via-subtle/55 to-surface px-5 pt-5 sm:px-6">
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-md border border-line bg-surface/90 px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink backdrop-blur-xs">
                      {education.schoolShort} · CSE
                    </span>
                    <h2 className="mt-1.5 font-display text-lg font-bold leading-tight text-ink">
                      {profile.name}
                    </h2>
                    <p className="text-xs text-muted">Software Engineer &amp; Researcher</p>
                  </div>
                </div>

                {/* Crisp Transparent Portrait Cutout */}
                <div className="relative mx-auto mt-1 h-64 w-full max-w-[260px] sm:h-72 sm:max-w-[285px]">
                  <Image
                    src={profile.cutout.src}
                    alt={profile.cutout.alt}
                    width={profile.cutout.width}
                    height={profile.cutout.height}
                    preload
                    sizes="(min-width: 1024px) 285px, 260px"
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.14)]"
                  />
                </div>
              </div>

              {/* Interactive Engineering & Systems Focus Switcher */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                    <Network className="size-3.5 text-signal-ink" aria-hidden />
                    <span>Core Engineering &amp; Research Domains</span>
                  </span>
                  <a
                    href="#work"
                    className="font-mono text-[10px] font-medium text-signal-ink hover:underline"
                  >
                    All work ↓
                  </a>
                </div>

                <div
                  role="tablist"
                  aria-label="Inspect engineering and research focus areas"
                  className="mt-2.5 grid grid-cols-3 gap-1 rounded-xl border border-line bg-subtle/75 p-1"
                >
                  {focusTracks.map((track) => {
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
                            layoutId="hero-focus-tab"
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
                        {activeTrack.systemRef}
                      </span>
                      <span className="rounded-full bg-signal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                        {activeTrack.domainNote}
                      </span>
                    </div>

                    <ol
                      aria-label={`${activeTrack.label} stack architecture`}
                      className="mt-2.5 grid grid-cols-3 gap-1.5"
                    >
                      {activeTrack.pipeline.map((step, index) => (
                        <li
                          key={step}
                          className="rounded-lg border border-line bg-surface px-2.5 py-2"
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

                    <p className="mt-2.5 text-xs leading-relaxed text-muted">
                      {activeTrack.summary}
                    </p>

                    <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-ink">
                      <CheckCircle2 className="size-3.5 text-signal-ink" aria-hidden />
                      <span>{activeTrack.metric}</span>
                    </div>
                  </m.div>
                </AnimatePresence>

                {/* Quick Portfolio AI Prompt */}
                <form onSubmit={handleQuickAsk} className="mt-4 border-t border-line pt-3.5">
                  <label
                    htmlFor="hero-ai-input"
                    className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="size-3 text-signal-ink" aria-hidden />
                      <span>Ask Portfolio Assistant</span>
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
                      placeholder="Ask about projects, tech stack, or research..."
                      className="w-full bg-transparent px-2 text-xs text-ink placeholder:text-muted focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Ask AI portfolio assistant"
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink text-bg transition-opacity hover:opacity-90"
                    >
                      <Send className="size-3.5" aria-hidden />
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      "Featured projects",
                      "Tech stack",
                      "Research overview",
                    ].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => openWith(`Tell me about Nahid's ${chip.toLowerCase()}`)}
                        className="inline-flex items-center gap-1 rounded-md border border-line bg-subtle/60 px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                      >
                        <Layers className="size-2.5 text-signal-ink" aria-hidden />
                        <span>{chip}</span>
                      </button>
                    ))}
                  </div>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
