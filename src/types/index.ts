export type Domain = "blockchain" | "ai-ml" | "fullstack";

export type PaperStatus =
  | "published"
  | "accepted"
  | "conditional"
  | "review"
  | "preparation";

export type ResearchCategory =
  | "blockchain-systems"
  | "ai-ml"
  | "media-provenance"
  | "llm-agents";

export interface ArchitectureStage {
  stage: string;
  component: string;
  detail: string;
}

export interface PublicationResult {
  metric: string;
  detail: string;
}

export interface Publication {
  id: string;
  code: string;
  short: string;
  title: string;
  authors: string[];
  authorContribution: string;
  venue: string | null;
  year: number;
  status: PaperStatus;
  domain: Domain;
  domainLabel: string;
  category: ResearchCategory;
  secondaryCategories?: ResearchCategory[];
  summary: string;
  abstract: string;
  problem: string;
  methodology: string;
  contributions: string[];
  results: PublicationResult[];
  metrics: string[];
  technologies: string[];
  keywords: string[];
  architectureSteps: ArchitectureStage[];
  /** Official DOI or publication URL when published. */
  doiUrl?: string;
  /** Direct PDF URL when publicly hosted. */
  pdfUrl?: string;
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

export type SystemMaturity =
  | "Research System"
  | "Production Application"
  | "Client Deployment"
  | "Collaborative Mobile App"
  | "Interactive Graphics Demo"
  | "Smart Contract Prototype";

export interface ProjectOverride {
  /** Repository name, matched case-insensitively. */
  repo: string;
  /** Owner, defaults to the portfolio owner. */
  owner?: string;
  title: string;
  categoryLabel?: string;
  maturity?: SystemMaturity;
  headline: string;
  summary: string;
  problem?: string;
  architecture?: string;
  contribution?: string;
  challenges?: string[];
  blueprintNodes?: string[];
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
  /** Gives the project its own page at /projects/<slug>. */
  slug?: string;
  /** Id of the related entry in publications.ts. */
  publicationId?: string;
  /** What the work does not cover. State only what the evaluation supports. */
  limitations?: string[];
}

export interface Project {
  id: string;
  title: string;
  categoryLabel: string;
  maturity: SystemMaturity | null;
  headline: string;
  summary: string;
  problem: string | null;
  architecture: string | null;
  contribution: string | null;
  challenges: string[];
  blueprintNodes: string[];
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
  slug: string | null;
  publicationId: string | null;
  limitations: string[];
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
