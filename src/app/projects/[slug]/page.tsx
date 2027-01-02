import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/ui/BackToTop";
import { DomainTag, StatusPill } from "@/components/ui/Badges";
import { profile } from "@/data/profile";
import { projectOverrides } from "@/data/project-overrides";
import { publications, statusText } from "@/data/publications";
import { getPortfolioData } from "@/lib/projects";

export const revalidate = 3600;
export const dynamicParams = false;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectOverrides.flatMap((o) => (o.slug ? [{ slug: o.slug }] : []));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projectOverrides.find((o) => o.slug === slug);
  if (!project) return {};

  const path = `/projects/${slug}`;
  const title = `${project.title} · ${profile.name}`;
  return {
    title: project.title,
    description: project.headline,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: profile.name,
      title,
      description: project.headline,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.headline,
      images: ["/opengraph-image"],
    },
  };
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-line py-9 md:grid-cols-12 md:gap-8 md:py-11">
      <h2 id={id} className="font-display text-xl font-semibold tracking-tight text-ink md:col-span-4">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-ink/90 marker:text-signal-ink">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const { projects, stats } = await getPortfolioData();
  const caseStudies = projects.filter((p) => p.slug);
  const index = caseStudies.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const paper = publications.find((p) => p.id === project.publicationId);

  const steps = paper
    ? paper.architectureSteps.map((s) => ({ name: s.component, detail: s.detail }))
    : (project.architecture ?? "")
        .replace(/\.$/, "")
        .split(" -> ")
        .filter(Boolean)
        .map((name) => ({ name, detail: null }));

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <article className="container-page pb-16 pt-8 md:pb-24 md:pt-12">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All projects
          </Link>

          <header className="mt-8 pb-10 md:pb-12">
            <div className="flex flex-wrap items-center gap-2">
              <DomainTag domain={project.domain} label={project.categoryLabel} />
              {paper && <StatusPill status={paper.status}>{statusText(paper)}</StatusPill>}
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted text-pretty">{project.headline}</p>

            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
                  >
                    {project.demoLabel ?? "Live demo"}
                    <ExternalLink className="size-4" aria-hidden />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
                  >
                    View code
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
              </div>
            )}

            <dl className="mt-8 grid gap-5 text-sm sm:grid-cols-2">
              {project.role && (
                <div>
                  <dt className="text-muted">Role</dt>
                  <dd className="mt-1 font-medium text-ink">{project.role}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted">Built with</dt>
                <dd className="mt-1 font-medium text-ink">{project.stack.join(", ")}</dd>
              </div>
            </dl>
          </header>

          <Section id="overview" title="Overview">
            <p className="text-base leading-relaxed text-ink/90">{project.summary}</p>
          </Section>

          {project.problem && (
            <Section id="problem" title="Problem">
              <p className="text-base leading-relaxed text-ink/90">{project.problem}</p>
            </Section>
          )}

          {steps.length > 0 && (
            <Section id="design" title="Design">
              <ol className="space-y-3">
                {steps.map((step, i) => (
                  <li key={step.name} className="flex gap-4 rounded-xl border border-line bg-surface p-4">
                    <span className="font-mono text-sm tabular-nums text-signal-ink" aria-hidden>
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{step.name}</p>
                      {step.detail && <p className="mt-1 text-sm leading-relaxed text-muted">{step.detail}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {project.contribution && (
            <Section id="contribution" title="Contribution">
              <p className="text-base leading-relaxed text-ink/90">{project.contribution}</p>
            </Section>
          )}

          {project.challenges.length > 0 && (
            <Section id="challenges" title="Challenges">
              <BulletList items={project.challenges} />
            </Section>
          )}

          {project.highlights.length > 0 && (
            <Section id="results" title={paper ? "Results" : "What it does"}>
              <BulletList items={project.highlights} />
            </Section>
          )}

          {project.limitations.length > 0 && (
            <Section id="limits" title="Limits">
              <BulletList items={project.limitations} />
            </Section>
          )}

          {paper && (
            <Section id="paper" title="Paper">
              <p className="font-medium leading-relaxed text-ink">{paper.title}</p>
              <p className="mt-1.5 text-sm text-muted">
                {paper.authors.join(", ")} · {statusText(paper)}
              </p>
              <Link
                href="/#research"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-ink hover:underline"
              >
                Abstract and BibTeX in Research
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Section>
          )}

          <nav aria-label="More projects" className="border-t border-line pt-8">
            <Link
              href={`/projects/${next.slug}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6"
            >
              <span>
                <span className="block text-sm text-muted">Next project</span>
                <span className="mt-1 block font-display text-lg font-semibold text-ink group-hover:text-signal-ink">
                  {next.title}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-signal-ink" aria-hidden />
            </Link>
          </nav>
        </article>
      </main>
      <Footer stats={stats} />
      <BackToTop />
    </div>
  );
}
