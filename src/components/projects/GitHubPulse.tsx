import { Activity, ArrowUpRight, GitCommitHorizontal, Star } from "lucide-react";
import { profile } from "@/data/profile";
import type { GitHubStats } from "@/types";
import { formatDate, languageColor } from "@/lib/utils";

export function GitHubPulse({ stats }: { stats: GitHubStats }) {
  const topLangs = stats.languages.slice(0, 5);

  return (
    <div className="spot grid-lines mb-8 rounded-2xl border border-line p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink">
            <Activity className="size-3.5 text-signal-ink" aria-hidden />
            <span>GITHUB LIVE PULSE</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
            <span className="size-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden />
            {stats.source === "live" ? "Synced via GitHub REST API (1h ISR)" : "Resilient local snapshot"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted">
          <span className="tabular-nums">
            <strong className="text-ink">{stats.totalRepos}</strong> public repos
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Star className="size-3.5 text-amber-ink" aria-hidden />
            <strong className="text-ink">{stats.totalStars}</strong> stars
          </span>
          {stats.lastPushedRepo && (
            <span className="inline-flex items-center gap-1">
              <GitCommitHorizontal className="size-3.5 text-signal-ink" aria-hidden />
              <span>
                Latest: <strong className="text-ink">{stats.lastPushedRepo}</strong> ({formatDate(stats.lastPushedAt)})
              </span>
            </span>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-signal-ink transition-opacity hover:opacity-80"
          >
            <span>@{profile.githubUser}</span>
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>

      {/* Top Languages Distribution Bar */}
      {topLangs.length > 0 && (
        <div className="mt-4">
          <div
            aria-label="Top programming languages across public repositories"
            className="flex h-2 w-full overflow-hidden rounded-full bg-surface"
          >
            {topLangs.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${Math.max(lang.share * 100, 4)}%`,
                  backgroundColor: languageColor(lang.name),
                }}
                title={`${lang.name}: ${Math.round(lang.share * 100)}% (${lang.count} repos)`}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>

          <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] text-muted">
            {topLangs.map((lang) => (
              <li key={lang.name} className="inline-flex items-center gap-1.5 tabular-nums">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: languageColor(lang.name) }}
                  aria-hidden
                />
                <span className="font-medium text-ink">{lang.name}</span>
                <span>{Math.round(lang.share * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
