"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink, GitFork, Loader2, Lock, Star, X } from "lucide-react";
import { DomainTag, MetricPill } from "@/components/ui/Badges";
import type { Project } from "@/types";
import { formatDate, languageColor } from "@/lib/utils";

interface ReadmePayload {
  content: string | null;
  htmlUrl: string;
  rawBase: string;
  blobBase: string;
}

function resolveUrl(url: string | undefined, base: string): string | undefined {
  if (!url) return undefined;
  if (/^(https?:|mailto:|data:|#)/i.test(url)) return url;
  const cleaned = url.replace(/^\.?\//, "");
  return `${base}${cleaned}`;
}

function ReadmeViewer({ owner, repo }: { owner: string; repo: string }) {
  const [state, setState] = useState<
    | { status: "loading" }
    | { status: "ready"; data: ReadmePayload }
    | { status: "error"; message: string }
  >({ status: "loading" });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`/api/github/readme?owner=${encodeURIComponent(owner)}&repo=${encodeURIComponent(repo)}`, {
      signal: ctrl.signal,
    })
      .then(async (res) => {
        const json = (await res.json()) as ReadmePayload & { error?: string };
        if (!res.ok) throw new Error(json.error || "Unable to fetch README.");
        setState({ status: "ready", data: json });
      })
      .catch((err: unknown) => {
        if (ctrl.signal.aborted) return;
        setState({
          status: "error",
          message: err instanceof Error ? err.message : "Could not load README from GitHub.",
        });
      });

    return () => ctrl.abort();
  }, [owner, repo]);

  if (state.status === "loading") {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-line bg-bg p-6 text-xs text-muted">
        <Loader2 className="size-4 animate-spin text-signal-ink" aria-hidden />
        <span>Fetching live README.md from GitHub ({owner}/{repo})...</span>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="rounded-xl border border-line bg-bg p-5 text-xs text-muted">
        <p>{state.message}</p>
        <a
          href={`https://github.com/${owner}/${repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 font-medium text-signal-ink underline underline-offset-2"
        >
          <span>View repository directly on GitHub</span>
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>
    );
  }

  if (!state.data.content) {
    return (
      <div className="rounded-xl border border-line bg-bg p-5 text-xs text-muted">
        This repository does not include a root <code className="font-mono">README.md</code> yet. Use the architecture highlights above or inspect the source tree on GitHub.
      </div>
    );
  }

  const { content, rawBase, blobBase } = state.data;

  return (
    <div className="rounded-xl border border-line bg-bg p-5">
      <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="size-3.5 text-signal-ink" aria-hidden />
          <span>{owner}/{repo} / README.md</span>
        </span>
        <a
          href={state.data.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-ink hover:text-signal-ink"
        >
          <span>Open on GitHub</span>
          <ArrowUpRight className="size-3" aria-hidden />
        </a>
      </div>

      <div className="prose-md">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children, ...props }) => (
              <a
                {...props}
                href={resolveUrl(href, blobBase)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {children}
              </a>
            ),
            img: ({ src, alt }) => {
              const resolved = typeof src === "string" ? resolveUrl(src, rawBase) : undefined;
              if (!resolved) return null;
              // eslint-disable-next-line @next/next/no-img-element
              return <img src={resolved} alt={alt ?? ""} loading="lazy" />;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}

export function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            aria-hidden
          />

          <m.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface shadow-panel"
          >
            {/* Sticky Inverted Header */}
            <div className="spot flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <DomainTag domain={project.domain} />
                  {project.role && (
                    <span className="font-mono text-[11px] text-muted">{project.role}</span>
                  )}
                  {project.curatedKind === "research" && (
                    <span className="rounded-full bg-signal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                      Research System
                    </span>
                  )}
                  {project.curatedKind === "private" && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                      <Lock className="size-2.5" aria-hidden />
                      Private Repository
                    </span>
                  )}
                </div>
                <h2 id="drawer-project-title" className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-xs text-muted">{project.headline}</p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details drawer"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="scrollbar-thin flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
              {/* Action Links + Live Stats */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg p-3.5">
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs tabular-nums text-muted">
                  {project.language && (
                    <span className="inline-flex items-center gap-1.5 text-ink">
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: languageColor(project.language) }}
                        aria-hidden
                      />
                      <span>{project.language}</span>
                    </span>
                  )}
                  {project.githubUrl && (
                    <>
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3.5 text-amber-ink" aria-hidden />
                        <span>{project.stars} stars</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="size-3.5" aria-hidden />
                        <span>{project.forks} forks</span>
                      </span>
                    </>
                  )}
                  {project.pushedAt && <span>Updated {formatDate(project.pushedAt)}</span>}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                    >
                      <span>{project.demoLabel ?? "Live Demo"}</span>
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-line-strong"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              {/* Overview & Metrics */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Overview</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/90">{project.summary}</p>

                {project.metrics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <MetricPill key={metric}>{metric}</MetricPill>
                    ))}
                  </div>
                )}
              </div>

              {/* Curated Architecture Highlights */}
              {project.highlights.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    Key Engineering &amp; Research Results
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink/90">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-signal-ink" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Stack */}
              {project.stack.length > 0 && (
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Technology Stack</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Live README or Research System Note */}
              <div>
                <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.owner && project.repoName ? "Live Repository README" : "Repository Status"}
                </h3>
                {project.owner && project.repoName ? (
                  <ReadmeViewer key={project.id} owner={project.owner} repo={project.repoName} />
                ) : (
                  <div className="rounded-xl border border-line bg-bg p-5 text-xs leading-relaxed text-muted">
                    {project.curatedKind === "private"
                      ? "This commercial full-stack codebase is maintained in a private GitHub repository. Reach out via email for a live walkthrough or architecture review."
                      : "This research system corresponds to an active IEEE ICCIT 2026 paper or manuscript under review. Once the public artifact repository is released on GitHub, this drawer will automatically sync and render its live README."}
                  </div>
                )}
              </div>
            </div>
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
