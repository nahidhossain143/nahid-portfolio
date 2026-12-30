import { Blocks, BrainCircuit, Code2, Layers, ServerCog } from "lucide-react";
import { programmingSkills, skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/Badges";
import { Reveal } from "@/components/ui/Reveal";

const icons: Record<string, typeof Blocks> = {
  blockchain: Blocks,
  ai: BrainCircuit,
  fullstack: Layers,
  systems: ServerCog,
};

export function Stack() {
  return (
    <section aria-labelledby="stack-heading" id="stack" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="stack-heading"
          index="04"
          eyebrow="Technical Capability Matrix"
          title="Verified research and engineering capabilities backed by shipped systems."
          description="Organized by architectural domain and actual project evidence rather than arbitrary percentage bars."
        />

        {/* Pillar 1: Programming Languages Matrix */}
        <Reveal>
          <div className="mb-5 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex flex-col justify-between gap-2 border-b border-line pb-4 sm:flex-row sm:items-center">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-subtle text-signal-ink">
                  <Code2 className="size-4" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">Programming Languages</h3>
                  <p className="font-mono text-[11px] text-muted">
                    Primary research/production languages &amp; systems foundations
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                01 / 05 · Languages
              </span>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {programmingSkills.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-bg px-3.5 py-2.5"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-ink">{lang.name}</div>
                    <div className="mt-0.5 text-[11px] text-muted">{lang.context}</div>
                  </div>
                  <span
                    className={
                      lang.tier === "primary"
                        ? "shrink-0 rounded-full bg-signal-soft px-2 py-0.5 font-mono text-[9.5px] font-medium text-signal-ink"
                        : "shrink-0 rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[9.5px] text-muted"
                    }
                  >
                    {lang.tier === "primary" ? "Core" : "Applied"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Pillars 2–5: Domain Capability Matrix */}
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = icons[group.id] ?? Layers;
            return (
              <Reveal key={group.id} delay={idx * 0.04} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-subtle text-signal-ink">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        0{idx + 2} / 05
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-base font-semibold text-ink sm:text-lg">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-signal-ink">
                      Evidence: {group.evidence}
                    </p>

                    <div className="mt-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                        Core Stack &amp; Methods
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.core.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {group.supporting.length > 0 && (
                    <div className="mt-5 border-t border-line pt-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                        Supporting Ecosystem
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.supporting.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
