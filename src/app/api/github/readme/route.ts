import { fetchReadme } from "@/lib/github";
import { EXTERNAL_REPOS } from "@/data/project-overrides";
import { profile } from "@/data/profile";

export const runtime = "nodejs";

const ALLOWED_OWNERS = new Set(
  [profile.githubUser, ...EXTERNAL_REPOS.map((r) => r.split("/")[0])].map((o) => o.toLowerCase()),
);
const NAME = /^[A-Za-z0-9._-]{1,100}$/;

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const owner = searchParams.get("owner") ?? "";
  const repo = searchParams.get("repo") ?? "";

  if (!NAME.test(owner) || !NAME.test(repo) || repo.includes("..")) {
    return Response.json({ error: "Invalid owner or repository name." }, { status: 400 });
  }
  if (!ALLOWED_OWNERS.has(owner.toLowerCase())) {
    return Response.json({ error: "Repository owner is not allowed." }, { status: 403 });
  }

  try {
    const content = await fetchReadme(owner, repo);
    return Response.json(
      {
        content,
        htmlUrl: `https://github.com/${owner}/${repo}#readme`,
        rawBase: `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`,
        blobBase: `https://github.com/${owner}/${repo}/blob/HEAD/`,
      },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch {
    return Response.json(
      { error: "GitHub is not responding right now. Open the repository on GitHub instead." },
      { status: 502 },
    );
  }
}
