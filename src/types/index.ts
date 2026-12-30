export type Domain = "blockchain" | "ai-ml" | "fullstack";

export type PaperStatus = "accepted" | "conditional" | "review";

export interface Publication {
  id: string;
  short: string;
  title: string;
  authors: string[];
  venue: string | null;
  year: number;
  status: PaperStatus;
  domain: Domain;
  domainLabel: string;
  summary: string;
  metrics: string[];
  keywords: string[];
  /** Related public repository, if any. */
  repoUrl?: string;
  bibKey: string;
}

/** Normalised subset of the GitHub REST repository object. */
export interface RepoData {
  owner: string;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
  isFork: boolean;
  archived: boolean;
}

export type CuratedKind = "research" | "private";

export interface ProjectOverride {
  /** Repository name, matched case-insensitively. */
  repo: string;
  /** Owner, defaults to the portfolio owner. */
  owner?: string;
  title: string;
  headline: string;
  summary: string;
  domain: Domain;
  metrics: string[];
  highlights: string[];
  stack: string[];
  demoUrl?: string;
  demoLabel?: string;
  /** Lower number = higher priority. Omit for non-featured. */
  featuredRank?: number;
  /**
   * When the repo is not public, the entry is still shown with this badge.
   * Once a matching public repo appears, live GitHub data takes over.
   */
  curatedKind?: CuratedKind;
  role?: string;
}

export interface Project {
  id: string;
  title: string;
  headline: string;
  summary: string;
  domain: Domain;
  metrics: string[];
  highlights: string[];
  stack: string[];
  topics: string[];
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string | null;
  githubUrl: string | null;
  owner: string | null;
  repoName: string | null;
  demoUrl: string | null;
  demoLabel: string | null;
  featuredRank: number | null;
  /** Set when there is no public repository yet. */
  curatedKind: CuratedKind | null;
  isExternal: boolean;
  role: string | null;
}

export interface LanguageShare {
  name: string;
  count: number;
  share: number;
}

export interface GitHubStats {
  totalRepos: number;
  totalStars: number;
  languages: LanguageShare[];
  lastPushedAt: string | null;
  lastPushedRepo: string | null;
  source: "live" | "fallback";
}

export interface PortfolioData {
  projects: Project[];
  stats: GitHubStats;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
