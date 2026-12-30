import { SectionHeading } from "@/components/ui/Badges";
import { GitHubPulse } from "@/components/projects/GitHubPulse";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import type { PortfolioData } from "@/types";

export function Projects({ data }: { data: PortfolioData }) {
  return (
    <section aria-labelledby="work-heading" id="work" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="work-heading"
          index="02"
          eyebrow="Systems & Repositories"
          title="Live GitHub projects enriched with research benchmarks."
          description="Synced hourly from GitHub and paired with architecture notes and verified evaluation metrics. Click any card to inspect its highlights and read its live repository README."
        />

        <GitHubPulse stats={data.stats} />

        <ProjectExplorer projects={data.projects} />
      </div>
    </section>
  );
}
