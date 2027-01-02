import "server-only";
import { projectOverrides } from "@/data/project-overrides";
import { profile } from "@/data/profile";
import { fetchRepos } from "@/lib/github";
import { domainMeta } from "@/lib/utils";
import type { Domain, GitHubStats, PortfolioData, Project, ProjectOverride, RepoData } from "@/types";

const key = (owner: string, name: string) => `${owner}/${name}`.toLowerCase();

/** Best-effort domain for repositories without an override. */
function inferDomain(repo: RepoData): Domain {
  const hay = [repo.name, repo.description ?? "", repo.language ?? "", ...repo.topics].join(" ").toLowerCase();
  if (/(chain|solidity|ether|crypto|ledger|fabric|web3|contract|c2pa)/.test(hay)) return "blockchain";
  if (/(ml|machine|learn|ai\b|llm|rag|nlp|model|python|vision|data)/.test(hay)) return "ai-ml";
  return "fullstack";
}

function prettify(name: string): string {
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function defaultBlueprint(domain: Domain, language: string | null, stack: string[]): string[] {
  if (stack.length >= 3) return stack.slice(0, 3);
  if (domain === "blockchain") return [language ?? "Client", "Cryptographic Layer", "Ledger State"];
  if (domain === "ai-ml") return ["Data Ingest", language ?? "ML Pipeline", "Evaluation"];
  return [language ?? "Frontend", "Application Logic", "Persistence"];
}

function fromRepo(repo: RepoData, o: ProjectOverride | undefined): Project {
  const description = repo.description;
  const domain = o?.domain ?? inferDomain(repo);
  const stack = o?.stack ?? (repo.language ? [repo.language] : []);
  return {
    id: key(repo.owner, repo.name),
    title: o?.title ?? prettify(repo.name),
    categoryLabel: o?.categoryLabel ?? domainMeta[domain].label,
    maturity: o?.maturity ?? null,
    headline: o?.headline ?? description ?? `${repo.language ?? "Source"} repository`,
    summary:
      o?.summary ??
      description ??
      `Public ${repo.language ? `${repo.language} ` : ""}repository on GitHub. Inspect the card to read its live repository README.`,
    problem: o?.problem ?? null,
    architecture: o?.architecture ?? null,
    contribution: o?.contribution ?? null,
    challenges: o?.challenges ?? [],
    blueprintNodes: o?.blueprintNodes ?? defaultBlueprint(domain, repo.language, stack),
    domain,
    metrics: o?.metrics ?? [],
    highlights: o?.highlights ?? [],
    stack,
    topics: repo.topics,
    language: repo.language,
    stars: repo.stars,
    forks: repo.forks,
    pushedAt: repo.pushedAt,
    githubUrl: repo.htmlUrl,
    owner: repo.owner,
    repoName: repo.name,
    demoUrl: o?.demoUrl ?? repo.homepage,
    demoLabel: o?.demoLabel ?? (o?.demoUrl ?? repo.homepage ? "Live demo" : null),
    featuredRank: o?.featuredRank ?? null,
    curatedKind: null,
    isExternal: repo.owner.toLowerCase() !== profile.githubUser.toLowerCase(),
    role: o?.role ?? null,
    slug: o?.slug ?? null,
    publicationId: o?.publicationId ?? null,
    limitations: o?.limitations ?? [],
  };
}

function fromOverride(o: ProjectOverride): Project {
  return {
    id: `curated/${o.repo.toLowerCase()}`,
    title: o.title,
    categoryLabel: o.categoryLabel ?? domainMeta[o.domain].label,
    maturity: o.maturity ?? (o.curatedKind === "private" ? "Production Application" : "Research System"),
    headline: o.headline,
    summary: o.summary,
    problem: o.problem ?? null,
    architecture: o.architecture ?? null,
    contribution: o.contribution ?? null,
    challenges: o.challenges ?? [],
    blueprintNodes: o.blueprintNodes ?? defaultBlueprint(o.domain, null, o.stack),
    domain: o.domain,
    metrics: o.metrics,
    highlights: o.highlights,
    stack: o.stack,
    topics: [],
    language: null,
    stars: 0,
    forks: 0,
    pushedAt: null,
    githubUrl: null,
    owner: null,
    repoName: null,
    demoUrl: o.demoUrl ?? null,
    demoLabel: o.demoUrl ? (o.demoLabel ?? "Live demo") : null,
    featuredRank: o.featuredRank ?? null,
    curatedKind: o.curatedKind ?? "research",
    isExternal: false,
    role: o.role ?? null,
    slug: o.slug ?? null,
    publicationId: o.publicationId ?? null,
    limitations: o.limitations ?? [],
  };
}

function computeStats(repos: RepoData[], source: GitHubStats["source"]): GitHubStats {
  const own = repos.filter((r) => r.owner.toLowerCase() === profile.githubUser.toLowerCase());
  const counts = new Map<string, number>();
  for (const r of own) {
    if (!r.language) continue;
    counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  const withLang = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count, share: count / withLang }));

  const latest = [...own].sort((a, b) => Date.parse(b.pushedAt) - Date.parse(a.pushedAt))[0];

  return {
    totalRepos: own.length,
    totalStars: own.reduce((sum, r) => sum + r.stars, 0),
    languages,
    lastPushedAt: latest?.pushedAt ?? null,
    lastPushedRepo: latest?.name ?? null,
    source,
  };
}

export function sortByFeatured(a: Project, b: Project): number {
  const ra = a.featuredRank ?? Number.POSITIVE_INFINITY;
  const rb = b.featuredRank ?? Number.POSITIVE_INFINITY;
  if (ra !== rb) return ra - rb;
  return Date.parse(b.pushedAt ?? "1970-01-01") - Date.parse(a.pushedAt ?? "1970-01-01");
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const { repos, source } = await fetchRepos();

  const byKey = new Map(repos.map((r) => [key(r.owner, r.name), r]));
  const used = new Set<string>();
  const projects: Project[] = [];

  for (const o of projectOverrides) {
    const k = key(o.owner ?? profile.githubUser, o.repo);
    const repo = byKey.get(k);
    if (repo) {
      projects.push(fromRepo(repo, o));
      used.add(k);
    } else if (o.curatedKind || o.featuredRank) {
      projects.push(fromOverride(o));
    }
  }

  for (const repo of repos) {
    const k = key(repo.owner, repo.name);
    if (!used.has(k)) projects.push(fromRepo(repo, undefined));
  }

  projects.sort(sortByFeatured);

  return { projects, stats: computeStats(repos, source) };
}

/** Compact text summary of live repositories for the chatbot system prompt. */
export function summariseForPrompt(data: PortfolioData): string {
  const lines = data.projects.map((p) => {
    const link = p.githubUrl
      ? p.githubUrl
      : p.curatedKind === "private"
        ? "private repository"
        : "research system, no public repo";
    const meta = p.githubUrl
      ? ` | ${p.language ?? "n/a"} | ${p.stars} stars | updated ${p.pushedAt?.slice(0, 10)}`
      : "";
    return `- ${p.title}: ${p.headline} (${link}${meta})`;
  });
  const s = data.stats;
  return [
    `GitHub (${s.source} data): ${s.totalRepos} public repos, ${s.totalStars} stars, top languages ${s.languages
      .slice(0, 4)
      .map((l) => l.name)
      .join(", ")}.`,
    ...lines,
  ].join("\n");
}
