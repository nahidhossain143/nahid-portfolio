import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Deterministic date string (UTC) so server and client output match. */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "Unknown";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "Unknown" : dateFmt.format(d);
}

const numberFmt = new Intl.NumberFormat("en-US");

export function formatNumber(n: number): string {
  return numberFmt.format(n);
}

/** Colours for GitHub language dots (subset of linguist colours). */
const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Dart: "#00B4AB",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Java: "#b07219",
  Solidity: "#AA6746",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Haskell: "#5e5086",
  Shell: "#89e051",
};

export function languageColor(lang: string | null | undefined): string {
  return (lang && languageColors[lang]) || "#8b8b92";
}

export const domainMeta = {
  blockchain: { label: "Blockchain", text: "text-cobalt-ink", bg: "bg-cobalt-soft" },
  "ai-ml": { label: "AI / ML", text: "text-amber-ink", bg: "bg-amber-soft" },
  fullstack: { label: "Full-Stack", text: "text-slate-ink", bg: "bg-slate-soft" },
} as const;

/** Projects ranked up to this number appear in the Featured tab. */
const FEATURED_LIMIT = 6;

export function isFeatured(p: { featuredRank: number | null }): boolean {
  return p.featuredRank !== null && p.featuredRank <= FEATURED_LIMIT;
}
