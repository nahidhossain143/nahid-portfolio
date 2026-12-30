"use client";

import { useCallback, useMemo, useState } from "react";
import { ArrowUpDown, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

type FilterTab = "featured" | "all" | "blockchain" | "ai-ml" | "fullstack";
type SortMode = "featured" | "updated" | "stars";

const tabs: { id: FilterTab; label: string }[] = [
  { id: "featured", label: "Featured Systems" },
  { id: "all", label: "All Repositories" },
  { id: "blockchain", label: "Blockchain & Security" },
  { id: "ai-ml", label: "AI & Retrieval" },
  { id: "fullstack", label: "Full-Stack, Mobile & 3D" },
];

const sorts: { id: SortMode; label: string }[] = [
  { id: "featured", label: "Curated Priority" },
  { id: "updated", label: "Recently Updated" },
  { id: "stars", label: "Most Stars" },
];

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [activeTab, setActiveTab] = useState<FilterTab>("featured");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [selected, setSelected] = useState<Project | null>(null);

  const closeDrawer = useCallback(() => setSelected(null), []);

  const counts = useMemo(() => {
    return {
      featured: projects.filter((p) => p.featuredRank !== null).length,
      all: projects.length,
      blockchain: projects.filter((p) => p.domain === "blockchain").length,
      "ai-ml": projects.filter((p) => p.domain === "ai-ml").length,
      fullstack: projects.filter((p) => p.domain === "fullstack").length,
    };
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects
      .filter((p) => {
        // When user types a search query, search across all repos unless a domain tab is active
        if (!q && activeTab === "featured" && p.featuredRank === null) return false;
        if (activeTab === "blockchain" && p.domain !== "blockchain") return false;
        if (activeTab === "ai-ml" && p.domain !== "ai-ml") return false;
        if (activeTab === "fullstack" && p.domain !== "fullstack") return false;

        if (!q) return true;
        const haystack = [
          p.title,
          p.repoName ?? "",
          p.categoryLabel,
          p.headline,
          p.summary,
          p.architecture ?? "",
          p.language ?? "",
          ...p.stack,
          ...p.topics,
          ...p.metrics,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => {
        if (sortBy === "updated") {
          return Date.parse(b.pushedAt ?? "1970-01-01") - Date.parse(a.pushedAt ?? "1970-01-01");
        }
        if (sortBy === "stars") {
          if (b.stars !== a.stars) return b.stars - a.stars;
        }
        const ra = a.featuredRank ?? Number.POSITIVE_INFINITY;
        const rb = b.featuredRank ?? Number.POSITIVE_INFINITY;
        if (ra !== rb) return ra - rb;
        return Date.parse(b.pushedAt ?? "1970-01-01") - Date.parse(a.pushedAt ?? "1970-01-01");
      });
  }, [projects, activeTab, query, sortBy]);

  return (
    <div>
      {/* Controls Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        {/* Category Filter Tabs */}
        <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-bg"
                    : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "font-mono text-[10px] tabular-nums",
                    active ? "text-bg/80" : "text-muted",
                  )}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search + Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search systems, stack, topics..."
              aria-label="Search engineering projects"
              className="h-9 w-full rounded-full border border-line bg-surface pl-8 pr-8 text-xs text-ink placeholder:text-muted focus:border-line-strong focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              >
                <X className="size-3.5" aria-hidden />
              </button>
            )}
          </div>

          <div className="inline-flex h-9 items-center gap-1 rounded-full border border-line bg-surface px-2.5">
            <ArrowUpDown className="size-3.5 text-muted" aria-hidden />
            <label htmlFor="project-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="bg-transparent pr-1 text-xs font-medium text-ink focus:outline-none"
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id} className="bg-surface text-ink">
                  Sort: {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-10 text-center">
          <p className="font-display text-base font-semibold text-ink">No matching systems found</p>
          <p className="mt-1 text-xs text-muted">
            Try clearing your search query or switching to All Repositories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTab("all");
            }}
            className="mt-4 inline-flex h-8 items-center rounded-full border border-line bg-bg px-3.5 text-xs font-medium text-ink hover:border-line-strong"
          >
            View all repositories
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelected} />
            ))}
          </div>

          {activeTab === "featured" && !query && projects.length > filtered.length && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
              >
                <span>Browse all {projects.length} synced GitHub &amp; research systems</span>
              </button>
            </div>
          )}
        </>
      )}

      <ProjectDrawer project={selected} onClose={closeDrawer} />
    </div>
  );
}
