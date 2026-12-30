import Image from "next/image";
import { Award, Gamepad2, GraduationCap, Languages, Trophy, Users } from "lucide-react";
import { achievements, education, profile, type Achievement } from "@/data/profile";
import { SectionHeading } from "@/components/ui/Badges";
import { Reveal } from "@/components/ui/Reveal";

const kindIcons: Record<Achievement["kind"], typeof Award> = {
  award: Trophy,
  role: Users,
  esports: Gamepad2,
  activity: Award,
};

export function About() {
  return (
    <section aria-labelledby="about-heading" id="about" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="about-heading"
          index="04"
          eyebrow="Education, Profile & Activities"
          title="Academic grounding at AUST paired with competitive engineering."
          description="Studying Computer Science and Engineering in Dhaka while writing first-author systems papers, leading programming club initiatives, and shipping full-stack products."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Profile + Spoken Languages Card */}
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-4">
                  <div className="relative size-18 shrink-0 overflow-hidden rounded-2xl border border-line bg-subtle">
                    <Image
                      src={profile.photo.src}
                      alt={profile.photo.alt}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{profile.name}</h3>
                    <p className="text-xs text-muted">{profile.location}</p>
                    <p className="mt-1 font-mono text-[11px] text-signal-ink">CSE Researcher &amp; Builder</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  My research and software engineering share one core question: when a digital system claims a video segment is authentic, a credential is revoked, or an AI answer is backed by a citation, how can an independent verifier check that claim without trusting a single operator?
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  <Languages className="size-3.5 text-signal-ink" aria-hidden />
                  <span>Spoken Languages</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs">
                  {profile.languages.map((lang) => (
                    <li key={lang.name} className="flex items-center justify-between">
                      <span className="font-medium text-ink">{lang.name}</span>
                      <span className="text-muted">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Education Details Card */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    <GraduationCap className="size-4 text-signal-ink" aria-hidden />
                    <span>Undergraduate Degree</span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-muted">{education.period}</span>
                </div>

                <h3 className="mt-2.5 font-display text-lg font-semibold text-ink">{education.degree}</h3>
                <p className="mt-0.5 text-xs text-muted">
                  {education.school}, {education.city}
                </p>

                <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-line bg-subtle px-3 py-1.5 font-mono text-xs tabular-nums">
                  <span className="font-semibold text-ink">
                    CGPA {education.cgpa}/{education.cgpaScale}
                  </span>
                  <span className="text-muted">({education.cgpaNote})</span>
                </div>

                <div className="mt-4 rounded-xl border border-line bg-bg p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Undergraduate Thesis
                  </div>
                  <p className="mt-1 text-xs font-semibold text-ink">
                    {education.thesis.name}: {education.thesis.title}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Core Coursework</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-line bg-bg px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-ink">{education.hsc.title}</span>
                    <span className="text-muted"> · {education.hsc.school}</span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-ink">
                    GPA {education.hsc.gpa} ({education.hsc.period})
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Achievements, Club Leadership & Esports */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Honors, Club &amp; Beyond Code
                </div>
                <ul className="mt-4 space-y-3.5">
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
      </div>
    </section>
  );
}
