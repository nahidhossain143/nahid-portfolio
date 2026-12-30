import { ArrowUpRight, BookOpen, GitFork, Lock, Star } from "lucide-react";
import { DomainTag, MetricPill } from "@/components/ui/Badges";
import type { Project } from "@/types";
import { cn, formatDate, languageColor } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const isFeatured = project.featuredRank !== null && project.featuredRank <= 4;

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between rounded-2xl border bg-surface p-5 transition-all hover:border-line-strong",
        isFeatured ? "border-line-strong/80" : "border-line",
      )}
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <DomainTag domain={project.domain} />
            {project.featuredRank !== null && (
              <span className="inline-flex items-center rounded-full border border-line bg-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-ink">
                Featured
              </span>
            )}
            {project.curatedKind === "research" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-signal-soft px-2 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                Research System
              </span>
            )}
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

          {/* Live GitHub Counters */}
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

        {/* Title & Headline */}
        <h3 className="mt-3.5 font-display text-lg font-semibold tracking-tight text-ink">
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

        {/* Verified Metrics */}
        {project.metrics.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.metrics.slice(0, 3).map((m) => (
              <MetricPill key={m}>{m}</MetricPill>
            ))}
          </div>
        )}
      </div>

      {/* Footer Row: Tech Stack + Inspect Action */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="font-mono text-[10px] text-muted">
              {tech}
              {project.stack.indexOf(tech) < Math.min(project.stack.length, 4) - 1 ? " ·" : ""}
            </span>
          ))}
        </div>

        <div className="relative z-10 flex shrink-0 items-center gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-md border border-line bg-bg px-2 py-1 font-mono text-[10px] font-medium text-ink transition-colors hover:border-line-strong hover:text-signal-ink"
            >
              <span>{project.demoLabel ?? "Live"}</span>
              <ArrowUpRight className="size-2.5" aria-hidden />
            </a>
          )}
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink transition-colors group-hover:text-signal-ink">
            <BookOpen className="size-3" aria-hidden />
            <span>{project.githubUrl ? "README" : "Details"}</span>
          </span>
        </div>
      </div>

      {project.pushedAt && (
        <div className="mt-2 font-mono text-[10px] tabular-nums text-muted/80">
          Updated {formatDate(project.pushedAt)}
        </div>
      )}
    </article>
  );
}
