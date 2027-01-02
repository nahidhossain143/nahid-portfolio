import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { education, navLinks, profile, resumes } from "@/data/profile";
import type { GitHubStats } from "@/types";
import { formatDate } from "@/lib/utils";

export function Footer({ stats }: { stats: GitHubStats }) {
  return (
    <footer className="spot grid-lines border-t border-line">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-surface font-mono text-sm font-semibold">
                {profile.monogram}
              </span>
              <div>
                <span className="block font-display text-base font-semibold leading-tight text-ink">
                  {profile.name}
                </span>
                <span className="block font-mono text-xs text-muted">
                  {education.degree} · {education.schoolShort}
                </span>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {profile.heroDescription}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
              <span className="size-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden />
              <span className="tabular-nums">
                GitHub sync: {stats.totalRepos} public repos · last push {formatDate(stats.lastPushedAt)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Navigation</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-ink/85 transition-colors hover:text-signal-ink">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Professional CVs</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {resumes.map((r) => (
                  <li key={r.id}>
                    <a
                      href={`/resumes/${r.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink/85 transition-colors hover:text-signal-ink"
                    >
                      <span>{r.shortLabel}</span>
                      <ArrowUpRight className="size-3 text-muted" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Profiles &amp; Contact</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink/85 transition-colors hover:text-signal-ink"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3 text-muted" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink/85 transition-colors hover:text-signal-ink"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3 text-muted" aria-hidden />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className="text-ink/85 transition-colors hover:text-signal-ink">
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.phoneHref}
                    className="font-mono text-xs tabular-nums text-ink/85 transition-colors hover:text-signal-ink"
                  >
                    {profile.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getUTCFullYear()} {profile.name}.</p>
          <a href="#top" className="text-ink/80 transition-colors hover:text-signal-ink">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
