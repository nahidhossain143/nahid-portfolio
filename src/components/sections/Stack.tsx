import { Blocks, BrainCircuit, Code2, Layers, ServerCog } from "lucide-react";
import { programmingLanguages, skillGroups } from "@/data/skills";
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
          index="03"
          eyebrow="Capabilities & Tech Matrix"
          title="Production and research tooling organized by real system usage."
          description="Grouped by what powers shipped web/mobile applications and peer-reviewed research prototypes rather than arbitrary skill percentages."
        />

        {/* Programming Languages Bar */}
        <Reveal>
          <div className="mb-6 rounded-2xl border border-line bg-surface p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center gap-2">
                <Code2 className="size-4 text-signal-ink" aria-hidden />
                <h3 className="font-display text-sm font-semibold text-ink">Programming Languages</h3>
              </div>
              <span className="font-mono text-[11px] text-muted">
                Systems, smart contracts, data pipelines &amp; cross-platform UI
              </span>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {programmingLanguages.map((lang, idx) => (
                <span
                  key={lang}
                  className={
                    idx < 4
                      ? "rounded-lg border border-line-strong bg-subtle px-3 py-1 font-mono text-xs font-semibold text-ink"
                      : "rounded-lg border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted"
                  }
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4-Column Bento Matrix */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = icons[group.id] ?? Layers;
            return (
              <Reveal key={group.id} delay={idx * 0.05} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-subtle text-ink">
                        <Icon className="size-4 text-signal-ink" aria-hidden />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-base font-semibold text-ink">{group.title}</h3>
                    <p className="mt-1 font-mono text-[11px] text-muted">Used in: {group.usage}</p>

                    <div className="mt-4">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Production &amp; Research Core
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.core.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-ink"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {group.supporting.length > 0 && (
                    <div className="mt-5 border-t border-line pt-3.5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Supporting &amp; Foundations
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
