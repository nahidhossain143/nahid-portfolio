import type { RepoData } from "@/types";

/**
 * Snapshot of public GitHub data used when the API is rate-limited or offline.
 * Captured from api.github.com on 2026-12-30. Live data replaces it on the next
 * successful hourly revalidation.
 */
export const githubFallbackSnapshotDate = "2026-12-30";

const owner = "nahidhossain143";

function repo(
  name: string,
  language: string | null,
  pushedAt: string,
  extra: Partial<RepoData> = {},
): RepoData {
  const o = extra.owner ?? owner;
  return {
    owner: o,
    name,
    fullName: `${o}/${name}`,
    description: null,
    htmlUrl: `https://github.com/${o}/${name}`,
    homepage: null,
    language,
    stars: 0,
    forks: 0,
    topics: [],
    pushedAt,
    isFork: false,
    archived: false,
    ...extra,
  };
}

export const githubFallbackRepos: RepoData[] = [
  repo("TrustStream", "JavaScript", "2026-11-26T13:12:11Z", { stars: 1 }),
  repo("Interactive-3D-Wardrobe", "JavaScript", "2026-09-28T14:08:33Z", {
    homepage: "https://nahidhossain143.github.io/Interactive-3D-Wardrobe/",
  }),
  repo("SentinelVeil", "JavaScript", "2026-08-26T14:37:37Z"),
  repo("manifest-breach", "Python", "2026-06-12T11:38:33Z"),
  repo("MS-SUMA-TRADERS", "JavaScript", "2026-06-11T20:29:32Z", { homepage: "https://ms-suma-traders.vercel.app" }),
  repo("MS-SUMA-TRADERS-Andriod-app", "Dart", "2026-04-13T20:19:36Z"),
  repo("document-aware-chatbot", "Python", "2026-04-11T20:17:23Z"),
  repo("SecureEther", "JavaScript", "2026-04-03T22:30:16Z", { homepage: "https://secure-ether.vercel.app" }),
  repo("crypto-pathao", "JavaScript", "2025-11-15T20:19:43Z", {
    description: "A smart contract",
    homepage: "https://cryptopathao.netlify.app/",
  }),
  repo("ML-basics", "Python", "2025-09-12T14:24:50Z"),
  repo("BlogShowcase", "JavaScript", "2025-08-10T08:06:11Z", { description: "Just an assignment of ASP.NET" }),
  repo("PortfolioWebsite", "C#", "2025-08-09T18:15:15Z"),
  repo("MovieLibrary", "JavaScript", "2025-08-04T20:58:41Z"),
  repo("cafeteria-management", "JavaScript", "2025-05-31T10:21:19Z"),
  repo("NextJs-learning", "TypeScript", "2025-03-16T19:46:06Z", {
    homepage: "https://portfolio-md-nahid-hossains-projects.vercel.app",
  }),
  repo("fluttergit", "C++", "2023-12-04T14:29:16Z"),
  repo("trackbangla", "Dart", "2024-12-26T12:17:26Z", {
    owner: "alaminXpro",
    stars: 2,
    forks: 1,
    homepage: "https://youtu.be/yKI1Rc_FCF0",
    topics: ["firebase", "flutter", "mobile-app"],
    description:
      "TrackBangla is a Flutter-powered travel app for exploring tourist destinations in Bangladesh. It features Firebase integration, user authentication, bookmarking, reviews, directions, and an admin panel for database management and push notifications.",
  }),
];
