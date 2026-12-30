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
          index="03"
          eyebrow="Featured Engineering Projects"
          title="Research implementations, commercial platforms, and interactive systems."
          description="Synced hourly with GitHub and paired with problem statements, system architecture topologies, personal contributions, and engineering challenges. Select any card for a deep-dive brief and live repository README."
        />

        <GitHubPulse stats={data.stats} />

        <ProjectExplorer projects={data.projects} />
      </div>
    </section>
  );
}
