import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Compass,
  Download,
  FileText,
  GraduationCap,
  Languages,
  Trophy,
  Users,
} from "lucide-react";
import {
  academicTimeline,
  achievements,
  education,
  profile,
  resumes,
  type Achievement,
} from "@/data/profile";
import { SectionHeading } from "@/components/ui/Badges";
import { Reveal } from "@/components/ui/Reveal";

const kindIcons: Record<Achievement["kind"], typeof Award> = {
  research: BookOpen,
  award: Trophy,
  role: Users,
  activity: Award,
};

export function About() {
  return (
    <section aria-labelledby="about-heading" id="about" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="about-heading"
          index="05"
          eyebrow="Academic Profile, Timeline & CVs"
          title="Academic foundation at AUST oriented toward international graduate research."
          description="Combining undergraduate Computer Science coursework and competitive engineering leadership in Dhaka with first-author peer-reviewed systems research."
        />

        {/* Top Grid: Degree & Research Focus (Left 7) + Academic Timeline & Honors (Right 5) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Academic Dossier & Thesis */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
              <div>
                {/* Researcher Header */}
                <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-subtle">
                      <Image
                        src={profile.photo.src}
                        alt={profile.photo.alt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-signal-ink">
                        <GraduationCap className="size-3.5" aria-hidden />
                        <span>{education.statusNote}</span>
                      </div>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-ink">{education.degree}</h3>
                      <p className="text-xs text-muted">
                        {education.school} · {education.city}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex flex-col items-start rounded-xl border border-line bg-subtle/80 px-3.5 py-2 sm:items-end">
                    <span className="font-mono text-sm font-bold tabular-nums text-ink">
                      CGPA {education.cgpa} / {education.cgpaScale}
                    </span>
                    <span className="font-mono text-[10px] text-muted">
                      {education.period} ({education.cgpaNote})
                    </span>
                  </div>
                </div>

                {/* Research Statement */}
                <p className="mt-5 text-sm leading-relaxed text-ink/90">
                  My research and software engineering share a central question: when a digital system claims that a live broadcast segment is authentic, a cross-chain credential remains valid, or an AI-generated answer is backed by a citation, how can an independent verifier audit that claim without trusting a single operator?
                </p>

                {/* Undergraduate Thesis Card */}
                <div className="mt-5 rounded-xl border border-line bg-bg p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Undergraduate Thesis
                    </span>
                    <span className="rounded-full bg-signal-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-signal-ink">
                      {education.thesis.venueNote}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold text-ink">
                    {education.thesis.name}: {education.thesis.title}
                  </p>
                </div>

                {/* Core Research Interests */}
                <div className="mt-5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <Compass className="size-3.5 text-signal-ink" aria-hidden />
                    <span>Research Interests (MSc &amp; Collaborative Focus)</span>
                  </div>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {profile.researchInterests.map((interest) => (
                      <li
                        key={interest}
                        className="rounded-lg border border-line bg-bg px-3 py-2 text-xs leading-snug text-ink/90"
                      >
                        {interest}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Relevant Coursework */}
                <div className="mt-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Relevant Undergraduate Coursework
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-line bg-subtle/70 px-2.5 py-1 font-mono text-[11px] text-ink"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Secondary Education + Spoken Languages Footer */}
              <div className="mt-6 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                    Prior Academic Distinction
                  </div>
                  <p className="mt-1 text-xs font-semibold text-ink">{education.hsc.title}</p>
                  <p className="text-[11px] text-muted">{education.hsc.school}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-signal-ink">
                    GPA {education.hsc.gpa} ({education.hsc.period})
                  </p>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.13em] text-muted">
                    <Languages className="size-3.5 text-signal-ink" aria-hidden />
                    <span>Spoken Languages</span>
                  </div>
                  <ul className="mt-1 space-y-1 text-xs">
                    {profile.languages.map((lang) => (
                      <li key={lang.name} className="flex items-center justify-between gap-2">
                        <span className="font-medium text-ink">{lang.name}</span>
                        <span className="text-[11px] text-muted">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Academic Timeline + Honors & Leadership */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6">
              {/* Academic & Research Timeline */}
              <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Academic &amp; Research Timeline
                </div>

                <ol className="relative mt-4 space-y-4 border-l border-line pl-4">
                  {academicTimeline.map((item) => (
                    <li key={`${item.period}-${item.title}`} className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-[21px] top-1.5 size-2.5 rounded-full border-2 border-surface bg-signal"
                      />
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-signal-ink">
                        {item.period}
                      </div>
                      <h4 className="mt-0.5 font-display text-xs font-semibold text-ink sm:text-sm">
                        {item.title}
                      </h4>
                      <p className="font-mono text-[10.5px] text-muted">{item.organization}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Honors, Club Leadership & Competitions */}
              <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Honors, Leadership &amp; Activities
                </div>
                <ul className="mt-3.5 space-y-3">
                  {achievements.map((item) => {
                    const Icon = kindIcons[item.kind];
                    return (
                      <li key={item.title} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-line bg-subtle text-signal-ink">
                          <Icon className="size-3.5" aria-hidden />
                        </span>
                        <div>
                          <p className="text-xs font-semibold leading-snug text-ink">{item.title}</p>
                          <p className="mt-0.5 font-mono text-[11px] text-muted">{item.context}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Phase 9: Dedicated Multiple Professional CVs Hub */}
        <Reveal delay={0.08}>
          <div id="cvs" className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex flex-col justify-between gap-2 border-b border-line pb-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-signal-ink">
                  <FileText className="size-3.5" aria-hidden />
                  <span>Curriculum Vitae &amp; Role-Specific Resumes</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-ink sm:text-xl">
                  Download verified PDF CVs tailored by focus area
                </h3>
              </div>
              <span className="font-mono text-[11px] text-muted">Direct PDF view &amp; one-click download</span>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {resumes.map((cv) => (
                <div
                  key={cv.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-bg p-4 transition-colors hover:border-line-strong"
                >
                  <div>
                    <div className="font-mono text-[10px] text-signal-ink">{cv.audience}</div>
                    <h4 className="mt-1 font-display text-sm font-semibold text-ink">{cv.label}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{cv.focus}</p>
                    <ul className="mt-3 space-y-1">
                      {cv.highlights.map((h) => (
                        <li key={h} className="font-mono text-[10.5px] text-ink/85">
                          · {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
                    <a
                      href={`/resumes/${cv.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-ink px-2.5 text-[11px] font-semibold text-bg transition-opacity hover:opacity-90"
                    >
                      <span>View PDF</span>
                      <ArrowUpRight className="size-3" aria-hidden />
                    </a>
                    <a
                      href={`/resumes/${cv.file}`}
                      download={cv.file}
                      aria-label={`Download ${cv.label}`}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                      title={`Download ${cv.file}`}
                    >
                      <Download className="size-3.5" aria-hidden />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
