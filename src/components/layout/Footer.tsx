import { ArrowUpRight } from "lucide-react";
import { navLinks, profile, resumes } from "@/data/profile";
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
              <span className="font-display text-base font-semibold text-ink">{profile.name}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {profile.tagline}. Based in {profile.location}.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-muted">
              <span className="size-1.5 rounded-full bg-signal animate-pulse-dot" aria-hidden />
              <span className="tabular-nums">
                GitHub sync: {stats.totalRepos} public repos · last push {formatDate(stats.lastPushedAt)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Navigation</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-ink/85 transition-colors hover:text-signal-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="text-ink/85 transition-colors hover:text-signal-ink">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Resumes</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {resumes.map((r) => (
                  <li key={r.file}>
                    <a
                      href={`/resumes/${r.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink/85 transition-colors hover:text-signal-ink"
                    >
                      <span>{r.label}</span>
                      <ArrowUpRight className="size-3 text-muted" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Profiles</h3>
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
                    Email
                  </a>
                </li>
                <li>
                  <a href={profile.phoneHref} className="font-mono text-xs tabular-nums text-ink/85 transition-colors hover:text-signal-ink">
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
