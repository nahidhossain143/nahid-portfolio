"use client";

import type { MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, GitFork, Lock, Star } from "lucide-react";
import { DomainTag, MetricPill } from "@/components/ui/Badges";
import type { Project } from "@/types";
import { cn, formatDate, languageColor } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

function handleCardMouseMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isFlagship = project.featuredRank !== null && project.featuredRank <= 10;

  return (
    <article
      onMouseMove={handleCardMouseMove}
      className={cn(
        "interactive-card group flex flex-col justify-between overflow-hidden rounded-2xl border bg-surface transition-all hover:border-line-strong",
        isFlagship ? "border-line-strong/75" : "border-line",
      )}
    >
      <div>
        {/* Architectural Blueprint Thumbnail Header */}
        <div className="dot-matrix relative border-b border-line bg-subtle/55 px-4 py-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
              {project.categoryLabel}
            </span>
            {project.maturity && (
              <span className="shrink-0 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[9.5px] font-medium text-ink">
                {project.maturity}
              </span>
            )}
          </div>

          {/* 3-Node System Schematic */}
          <div className="mt-2.5 flex items-center gap-1">
            {project.blueprintNodes.slice(0, 3).map((node, i, arr) => (
              <div key={node} className="flex min-w-0 flex-1 items-center gap-1">
                <div className="w-full truncate rounded-md border border-line bg-surface/95 px-2 py-1 text-center font-mono text-[10px] font-medium text-ink shadow-2xs">
                  {node}
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="size-3 shrink-0 text-signal-ink" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 pb-0">
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <DomainTag domain={project.domain} />
              {project.curatedKind === "private" && (
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-subtle px-2 py-0.5 font-mono text-[10px] text-muted">
                  <Lock className="size-2.5" aria-hidden />
                  Private Repo
                </span>
              )}
              {project.isExternal && (
                <span className="inline-flex items-center rounded-full border border-line bg-subtle px-2 py-0.5 font-mono text-[10px] text-muted">
                  Collaborative
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 font-mono text-[11px] tabular-nums text-muted">
              {project.language && (
                <span className="inline-flex items-center gap-1">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: languageColor(project.language) }}
                    aria-hidden
                  />
                  <span>{project.language}</span>
                </span>
              )}
              {project.stars > 0 && (
                <span className="inline-flex items-center gap-0.5" title={`${project.stars} GitHub stars`}>
                  <Star className="size-3 text-amber-ink" aria-hidden />
                  <span>{project.stars}</span>
                </span>
              )}
              {project.forks > 0 && (
                <span className="inline-flex items-center gap-0.5" title={`${project.forks} forks`}>
                  <GitFork className="size-3" aria-hidden />
                  <span>{project.forks}</span>
                </span>
              )}
            </div>
          </div>

          {/* Title & Problem-Oriented Summary */}
          <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-ink">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left transition-colors group-hover:text-signal-ink focus:outline-none"
            >
              <span className="absolute inset-0 rounded-2xl" aria-hidden />
              {project.title}
            </button>
          </h3>

          <p className="mt-1 text-xs font-medium text-ink/85">{project.headline}</p>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{project.summary}</p>

          {project.role && (
            <p className="mt-2.5 font-mono text-[10.5px] text-signal-ink">Role: {project.role}</p>
          )}

          {/* Verified Metrics */}
          {project.metrics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.metrics.slice(0, 3).map((m) => (
                <MetricPill key={m}>{m}</MetricPill>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Row: Tech Stack + Links */}
      <div className="p-5 pt-4">
        <div className="flex items-center justify-between gap-3 border-t border-line pt-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.stack.slice(0, 4).map((tech, idx, arr) => (
              <span key={tech} className="font-mono text-[10px] text-muted">
                {tech}
                {idx < arr.length - 1 ? " ·" : ""}
              </span>
            ))}
          </div>

          <div className="relative z-10 flex shrink-0 items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-1 font-mono text-[10px] font-medium text-ink transition-colors hover:border-line-strong hover:text-signal-ink"
              >
                <span>Code</span>
                <ArrowUpRight className="size-2.5" aria-hidden />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-1 font-mono text-[10px] font-medium text-ink transition-colors hover:border-line-strong hover:text-signal-ink"
              >
                <span>{project.demoLabel ?? "Demo"}</span>
                <ArrowUpRight className="size-2.5" aria-hidden />
              </a>
            )}
            <span className="inline-flex items-center gap-1 pl-1 font-mono text-[11px] font-medium text-ink transition-colors group-hover:text-signal-ink">
              <BookOpen className="size-3" aria-hidden />
              <span>Inspect</span>
            </span>
          </div>
        </div>

        {project.pushedAt && (
          <div className="mt-2 font-mono text-[10px] tabular-nums text-muted/80">
            Synced {formatDate(project.pushedAt)}
          </div>
        )}
      </div>
    </article>
  );
}
