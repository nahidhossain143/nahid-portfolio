import "server-only";
import { githubFallbackRepos } from "@/data/github-fallback";
import { EXTERNAL_REPOS, hiddenRepos } from "@/data/project-overrides";
import { profile } from "@/data/profile";
import type { RepoData } from "@/types";

const API = "https://api.github.com";
const REVALIDATE_SECONDS = 3600;

interface GitHubRepoResponse {
  name: string;
  full_name: string;
  owner: { login: string };
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

export function githubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "nahid-portfolio",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

function normalise(r: GitHubRepoResponse): RepoData {
  return {
    owner: r.owner.login,
    name: r.name,
    fullName: r.full_name,
    description: r.description?.trim() || null,
    htmlUrl: r.html_url,
    homepage: r.homepage?.trim() || null,
    language: r.language,
    stars: r.stargazers_count,
    forks: r.forks_count,
    topics: r.topics ?? [],
    pushedAt: r.pushed_at,
    isFork: r.fork,
    archived: r.archived,
  };
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: githubHeaders(),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["github"] },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`GitHub ${res.status} for ${url}`);
  return (await res.json()) as T;
}

const hidden = new Set(hiddenRepos.map((n) => n.toLowerCase()));

export interface RepoFetchResult {
  repos: RepoData[];
  source: "live" | "fallback";
}

/**
 * Public, non-fork repositories of the portfolio owner plus collaborative
 * external repositories. Never throws: any failure returns the snapshot.
 */
export async function fetchRepos(): Promise<RepoFetchResult> {
  try {
    const own = await getJson<GitHubRepoResponse[]>(
      `${API}/users/${profile.githubUser}/repos?per_page=100&sort=updated&type=owner`,
    );

    const external = await Promise.all(
      EXTERNAL_REPOS.map(async (full) => {
        try {
          return await getJson<GitHubRepoResponse>(`${API}/repos/${full}`);
        } catch {
          const [owner, name] = full.split("/");
          return (
            githubFallbackRepos.find(
              (r) => r.owner.toLowerCase() === owner.toLowerCase() && r.name.toLowerCase() === name.toLowerCase(),
            ) ?? null
          );
        }
      }),
    );

    const repos: RepoData[] = own
      .filter((r) => !r.fork && !r.private && !hidden.has(r.name.toLowerCase()))
      .map(normalise);

    for (const ext of external) {
      if (!ext) continue;
      repos.push("full_name" in ext ? normalise(ext) : ext);
    }

    return { repos, source: "live" };
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[github] using fallback snapshot:", error instanceof Error ? error.message : error);
    }
    return { repos: githubFallbackRepos, source: "fallback" };
  }
}

/** Raw README markdown for a repository, or null when it has none. */
export async function fetchReadme(owner: string, repo: string): Promise<string | null> {
  const res = await fetch(`${API}/repos/${owner}/${repo}/readme`, {
    headers: githubHeaders("application/vnd.github.raw+json"),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["github-readme"] },
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.text();
}
