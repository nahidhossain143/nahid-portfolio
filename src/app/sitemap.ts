import type { MetadataRoute } from "next";
import { profile, resumes } from "@/data/profile";
import { projectOverrides } from "@/data/project-overrides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: profile.siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectOverrides
      .filter((o) => o.slug)
      .map((o) => ({
        url: `${profile.siteUrl}/projects/${o.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
    ...resumes.map((r) => ({
      url: `${profile.siteUrl}/resumes/${r.file}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
