"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  FileText,
  GitBranch,
  Mail,
  Quote,
} from "lucide-react";
import { profile } from "@/data/profile";
import {
  matchesResearchCategory,
  publications,
  researchCategories,
  statusText,
  toBibtex,
} from "@/data/publications";
import { DomainTag, MetricPill, SectionHeading, StatusPill } from "@/components/ui/Badges";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";
import type { Publication, ResearchCategory } from "@/types";
import { cn } from "@/lib/utils";

function PaperDetailPanel({ paper, bib }: { paper: Publication; bib: string }) {
  const [showBib, setShowBib] = useState(false);

  return (
    <m.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="mt-5 space-y-5 border-t border-line pt-5">
        {/* System Architecture / Methodology Pipeline Diagram */}
        <div className="rounded-xl border border-line bg-bg p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              System Architecture &amp; Verification Pipeline
            </span>
            <span className="font-mono text-[10px] text-signal-ink">{paper.short}</span>
          </div>

          <ol className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {paper.architectureSteps.map((step, i) => (
              <li
                key={step.stage}
                className="relative flex flex-col justify-between rounded-xl border border-line bg-surface p-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[10px] font-semibold text-signal-ink">{step.stage}</span>
                    {i < paper.architectureSteps.length - 1 && (
                      <ArrowRight className="hidden size-3 text-muted lg:inline-block" aria-hidden />
                    )}
                  </div>
                  <div className="mt-1 font-display text-xs font-semibold text-ink">{step.component}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Abstract, Problem & Methodology 3-column academic brief */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-line bg-bg p-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Abstract</h4>
            <p className="mt-2 text-xs leading-relaxed text-ink/90">{paper.abstract}</p>
          </div>

          <div className="rounded-xl border border-line bg-bg p-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Problem Statement</h4>
            <p className="mt-2 text-xs leading-relaxed text-ink/90">{paper.problem}</p>
          </div>

          <div className="rounded-xl border border-line bg-bg p-4">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Proposed Methodology</h4>
            <p className="mt-2 text-xs leading-relaxed text-ink/90">{paper.methodology}</p>
          </div>
        </div>

        {/* Key Contributions + Verified Experimental Results */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-line bg-bg p-4 lg:col-span-7">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Key Research Contributions
            </h4>
            <ul className="mt-2.5 space-y-2">
              {paper.contributions.map((c) => (
                <li key={c} className="flex items-start gap-2 text-xs leading-relaxed text-ink/90">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-signal-ink" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-bg p-4 lg:col-span-5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Verified Findings &amp; Benchmarks
            </h4>
            <dl className="mt-2.5 space-y-2.5">
              {paper.results.map((r) => (
                <div key={r.metric} className="rounded-lg border border-line bg-surface p-2.5">
                  <dt className="font-mono text-xs font-semibold text-ink">{r.metric}</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-muted">{r.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Technologies + Access / BibTeX Drawer */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-bg p-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Technologies &amp; Methods Used
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {paper.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {paper.doiUrl && (
              <a
                href={paper.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 font-mono text-[11px] font-medium text-bg hover:opacity-90"
              >
                <BookOpenCheck className="size-3.5" aria-hidden />
                <span>DOI / Publication</span>
              </a>
            )}

            {paper.pdfUrl ? (
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-[11px] font-medium text-ink hover:border-line-strong"
              >
                <FileText className="size-3.5 text-signal-ink" aria-hidden />
                <span>Paper PDF</span>
              </a>
            ) : (
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Manuscript Request: ${paper.short}`)}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong"
                title="Camera-ready or review manuscript shared directly with academic reviewers and supervisors"
              >
                <Mail className="size-3.5 text-signal-ink" aria-hidden />
                <span>Request Preprint PDF</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setShowBib((v) => !v)}
              aria-expanded={showBib}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong"
            >
              <Quote className="size-3" aria-hidden />
              <span>{showBib ? "Hide BibTeX" : "View BibTeX"}</span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {showBib && (
            <m.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.16 }}
              className="overflow-hidden"
            >
              <div className="rounded-xl border border-line bg-subtle/70 p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    BibTeX Citation ({paper.bibKey})
                  </span>
                  <CopyButton
                    value={bib}
                    toast={`Copied BibTeX for ${paper.short}`}
                    label={`Copy BibTeX for ${paper.short}`}
                    className="h-7 rounded-md border border-line bg-surface px-2.5 font-mono text-[10px] font-medium text-ink hover:border-line-strong"
                  >
                    <span>Copy BibTeX</span>
                  </CopyButton>
                </div>
                <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-ink">{bib}</pre>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}

export function Research() {
  const [activeCategory, setActiveCategory] = useState<"all" | ResearchCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "truststream-fabric": true,
  });

  const acceptedCount = publications.filter((p) => p.status === "accepted").length;
  const conditionalCount = publications.filter((p) => p.status === "conditional").length;
  const reviewCount = publications.filter((p) => p.status === "review").length;

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const cat of researchCategories) {
      map[cat.id] = publications.filter((p) => matchesResearchCategory(p, cat.id)).length;
    }
    return map;
  }, []);

  const visiblePapers = useMemo(
    () => publications.filter((p) => matchesResearchCategory(p, activeCategory)),
    [activeCategory],
  );

  function togglePaper(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section aria-labelledby="research-heading" id="research" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="research-heading"
          index="01"
          eyebrow="Research & Publications"
          title="First-author research in cryptographic provenance, cross-chain protocols, and grounded AI."
          description="Peer-reviewed conference papers at IEEE ICCIT 2026 and active manuscripts under review.Statuses are strictly verified: Accepted, Conditionally Accepted, and Under Review are explicitly distinguished."
        />

        {/* Verified Publication Status Summary */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <div className="callout rounded-2xl border border-line p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Accepted · IEEE ICCIT 2026
              </span>
              <span className="size-2 rounded-full bg-signal" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{acceptedCount}</div>
            <p className="mt-1 text-xs text-muted">
              TrustStream-Fabric (C2PA + Fabric) &amp; Provenance-Oriented Bengali RAG
            </p>
          </div>

          <div className="callout rounded-2xl border border-line p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Conditionally Accepted · ICCIT 2026
              </span>
              <span className="size-2 rounded-full bg-[#d97706]" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{conditionalCount}</div>
            <p className="mt-1 text-xs text-muted">
              CCRM staleness-bounded cross-chain credential revocation gossip
            </p>
          </div>

          <div className="callout rounded-2xl border border-line p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Manuscripts Under Review
              </span>
              <span className="size-2 rounded-full bg-violet-ink" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{reviewCount}</div>
            <p className="mt-1 text-xs text-muted">
              TRIAGE clinical LLM agents, SentinelVeil PQC/ZK &amp; Causal Provenance Chain
            </p>
          </div>
        </div>

        {/* 4 Research Area Taxonomy Tabs */}
        <div className="mb-6">
          <div
            role="tablist"
            aria-label="Filter research publications by area"
            className="flex flex-wrap items-center gap-1.5"
          >
            {researchCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors",
                    active
                      ? "border-ink bg-ink text-bg"
                      : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
                  )}
                >
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span className="sm:hidden">{cat.shortLabel}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] tabular-nums",
                      active ? "text-bg/80" : "text-muted",
                    )}
                  >
                    {counts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expandable Academic Research Cards */}
        <div className="space-y-4">
          {visiblePapers.map((paper, idx) => {
            const bib = toBibtex(paper);
            const isExpanded = Boolean(expandedIds[paper.id]);

            return (
              <Reveal key={paper.id} delay={Math.min(idx * 0.03, 0.15)}>
                <article
                  id={`paper-${paper.id}`}
                  className={cn(
                    "rounded-2xl border bg-surface p-5 shadow-card transition-colors sm:p-6",
                    isExpanded ? "border-line-strong" : "border-line hover:border-line-strong",
                  )}
                >
                  {/* Header Metadata & Quick Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex h-6 items-center rounded-md border border-line bg-subtle px-2 font-mono text-[11px] font-semibold tabular-nums text-ink">
                        [{paper.code}]
                      </span>
                      <StatusPill status={paper.status}>{statusText(paper)}</StatusPill>
                      <DomainTag domain={paper.domain} label={paper.domainLabel} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {paper.repoUrl && (
                        <a
                          href={paper.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-bg px-2.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                        >
                          <GitBranch className="size-3 text-signal-ink" aria-hidden />
                          <span>Repository</span>
                          <ArrowUpRight className="size-3 text-muted" aria-hidden />
                        </a>
                      )}

                      <CopyButton
                        value={bib}
                        toast={`Copied BibTeX for ${paper.short}`}
                        label={`Copy BibTeX citation for ${paper.short}`}
                        className="h-7 rounded-lg border border-line bg-bg px-2.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                      >
                        <span>Copy BibTeX</span>
                      </CopyButton>

                      <button
                        type="button"
                        onClick={() => togglePaper(paper.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`paper-detail-${paper.id}`}
                        className={cn(
                          "inline-flex h-7 items-center gap-1 rounded-lg border px-2.5 font-mono text-[11px] font-medium transition-colors",
                          isExpanded
                            ? "border-ink bg-ink text-bg"
                            : "border-line bg-bg text-ink hover:border-line-strong hover:bg-subtle",
                        )}
                      >
                        <span>{isExpanded ? "Close Brief" : "Inspect Paper"}</span>
                        <ChevronDown
                          className={cn("size-3.5 transition-transform", isExpanded && "rotate-180")}
                          aria-hidden
                        />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                    <button
                      type="button"
                      onClick={() => togglePaper(paper.id)}
                      className="text-left transition-colors hover:text-signal-ink focus:outline-none"
                    >
                      {paper.title}
                    </button>
                  </h3>

                  {/* Authors + Author Contribution */}
                  <div className="mt-2 flex flex-col gap-1 text-xs text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
                    <p>
                      <span className="font-medium text-ink">Authors:</span>{" "}
                      {paper.authors.map((author, i) => {
                        const isNahid = author.includes("Hossain");
                        return (
                          <span key={author}>
                            {i > 0 && ", "}
                            <span
                              className={
                                isNahid
                                  ? "font-semibold text-ink underline decoration-signal underline-offset-3"
                                  : ""
                              }
                            >
                              {author}
                            </span>
                          </span>
                        );
                      })}
                    </p>
                    <span aria-hidden className="hidden text-line-strong sm:inline">
                      ·
                    </span>
                    <p className="font-mono text-[11px] text-signal-ink">{paper.authorContribution}</p>
                  </div>

                  {/* Concise Summary */}
                  <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted">{paper.summary}</p>

                  {/* Quantitative / Architectural Metric Pills */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {paper.metrics.map((metric) => (
                      <MetricPill key={metric}>{metric}</MetricPill>
                    ))}
                  </div>

                  {/* Expandable Academic Detail View */}
                  <div id={`paper-detail-${paper.id}`}>
                    <AnimatePresence initial={false}>
                      {isExpanded && <PaperDetailPanel paper={paper} bib={bib} />}
                    </AnimatePresence>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
