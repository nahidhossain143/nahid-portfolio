import { ArrowUpRight } from "lucide-react";
import { publications, statusText, toBibtex } from "@/data/publications";
import { DomainTag, MetricPill, SectionHeading, StatusPill } from "@/components/ui/Badges";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";

export function Research() {
  const acceptedCount = publications.filter((p) => p.status === "accepted").length;
  const conditionalCount = publications.filter((p) => p.status === "conditional").length;
  const reviewCount = publications.filter((p) => p.status === "review").length;

  return (
    <section aria-labelledby="research-heading" id="research" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="research-heading"
          index="01"
          eyebrow="Research & Manuscripts"
          title="First-author research in verifiable media, cross-chain protocols, and grounded AI."
          description="Peer-reviewed conference papers at IEEE ICCIT 2026 and active manuscripts under review, focused on cryptographic provenance, distributed consensus, and empirical evaluation of retrieval and LLM agent pipelines."
        />

        {/* Publication Status Callout Strip (.callout inverts to crisp chalk in Dark Mode) */}
        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          <div className="callout rounded-xl border border-line p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Accepted · ICCIT 2026</span>
              <span className="size-2 rounded-full bg-signal" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{acceptedCount}</div>
            <p className="mt-1 text-xs text-muted">TrustStream-Fabric &amp; Provenance-Oriented Bengali RAG</p>
          </div>

          <div className="callout rounded-xl border border-line p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Conditionally Accepted</span>
              <span className="size-2 rounded-full bg-[#d97706]" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{conditionalCount}</div>
            <p className="mt-1 text-xs text-muted">CCRM cross-chain credential revocation at IEEE ICCIT 2026</p>
          </div>

          <div className="callout rounded-xl border border-line p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Under Review</span>
              <span className="size-2 rounded-full bg-muted" aria-hidden />
            </div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-ink">{reviewCount}</div>
            <p className="mt-1 text-xs text-muted">TRIAGE clinical LLM agents, SentinelVeil PQC/ZK &amp; CPC</p>
          </div>
        </div>

        {/* 6 Structured Publication Cards */}
        <div className="space-y-4">
          {publications.map((paper, idx) => {
            const bib = toBibtex(paper);
            return (
              <Reveal key={paper.id} delay={Math.min(idx * 0.04, 0.2)}>
                <article className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs tabular-nums text-muted">
                        [{String(idx + 1).padStart(2, "0")}]
                      </span>
                      <StatusPill status={paper.status}>{statusText(paper)}</StatusPill>
                      <DomainTag domain={paper.domain} label={paper.domainLabel} />
                    </div>

                    <div className="flex items-center gap-2">
                      {paper.repoUrl && (
                        <a
                          href={paper.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-bg px-2.5 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                        >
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
                    </div>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                    {paper.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-muted">
                    <span className="font-medium text-ink">Authors:</span>{" "}
                    {paper.authors.map((author, i) => {
                      const isNahid = author.includes("Hossain");
                      return (
                        <span key={author}>
                          {i > 0 && ", "}
                          <span className={isNahid ? "font-semibold text-ink underline decoration-line-strong underline-offset-3" : ""}>
                            {author}
                          </span>
                        </span>
                      );
                    })}
                  </p>

                  <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted">{paper.summary}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {paper.metrics.map((metric) => (
                      <MetricPill key={metric}>{metric}</MetricPill>
                    ))}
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
