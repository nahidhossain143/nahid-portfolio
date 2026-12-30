"use client";

import {
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/Badges";
import { CopyButton } from "@/components/ui/CopyButton";
import { useChat } from "@/components/chatbot/ChatProvider";

const inquiryTracks = [
  {
    title: "MSc Research Supervision",
    detail: "Prospective graduate supervision, thesis alignment & research lab admission",
    subject: "MSc Research Supervision / Graduate Opportunity — Md Nahid Hossain",
    Icon: GraduationCap,
  },
  {
    title: "Research Collaborations",
    detail: "Co-authoring, benchmark replication, C2PA provenance & cross-lingual RAG",
    subject: "Research Collaboration Inquiry — Md Nahid Hossain",
    Icon: Sparkles,
  },
  {
    title: "Blockchain & Protocol Roles",
    detail: "Hyperledger Fabric/Besu, EVM smart contracts, C2PA & cryptographic systems",
    subject: "Blockchain / Distributed Systems Opportunity — Md Nahid Hossain",
    Icon: Blocks,
  },
  {
    title: "AI / ML Engineering",
    detail: "Production RAG pipelines, retrieval evaluation, NLI auditing & LLM agents",
    subject: "AI / ML Engineering Opportunity — Md Nahid Hossain",
    Icon: BrainCircuit,
  },
  {
    title: "Software & Full-Stack Roles",
    detail: "Typed Next.js, React, Node.js, PostgreSQL, Prisma & Flutter applications",
    subject: "Software Engineering Opportunity — Md Nahid Hossain",
    Icon: Code2,
  },
  {
    title: "Academic Discussions",
    detail: "Preprint requests, private repository walkthroughs & peer exchange",
    subject: "Academic Discussion / Preprint Request — Md Nahid Hossain",
    Icon: MessageSquare,
  },
] as const;

export function Contact() {
  const { openWith } = useChat();

  return (
    <section aria-labelledby="contact-heading" id="contact" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeading
          id="contact-heading"
          index="06"
          eyebrow="Contact & Opportunities"
          title="Open to MSc research supervision, academic collaborations, and engineering roles."
          description="Select an inquiry focus below to start a pre-addressed email, copy contact details directly, or download Nahid's verified CV."
        />

        <div className="callout rounded-3xl border border-line p-6 sm:p-8 md:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left 7: Structured Opportunity Tracks */}
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Inquiry &amp; Collaboration Tracks
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {inquiryTracks.map(({ title, detail, subject, Icon }) => (
                  <a
                    key={title}
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}`}
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-bg p-4 transition-colors hover:border-signal"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-7 items-center justify-center rounded-lg border border-line bg-surface text-signal-ink">
                          <Icon className="size-3.5" aria-hidden />
                        </span>
                        <ArrowUpRight
                          className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-ink"
                          aria-hidden
                        />
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-semibold text-ink group-hover:text-signal-ink">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{detail}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right 5: Direct Channels & Primary Actions */}
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-bg p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1 font-mono text-[10.5px] font-medium text-signal-ink">
                  <span className="size-2 rounded-full bg-signal animate-pulse-dot" aria-hidden />
                  <span>{profile.location} · Direct Contact</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  Direct Correspondence
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Email is the fastest way to reach {profile.name} for research manuscripts, MSc supervision discussions, or engineering interviews.
                </p>

                {/* Primary Email CTA + Copy */}
                <div className="mt-5 space-y-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                  >
                    <Mail className="size-4" aria-hidden />
                    <span>Email {profile.email}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <CopyButton
                      value={profile.email}
                      toast={`Copied ${profile.email} to clipboard`}
                      label={`Copy email address ${profile.email}`}
                      className="h-10 w-full justify-center rounded-xl border border-line bg-surface px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:border-line-strong"
                    >
                      <span>Copy Email</span>
                    </CopyButton>

                    <a
                      href="/resumes/Md_Nahid_Hossain_General.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-line-strong"
                    >
                      <Download className="size-3.5 text-signal-ink" aria-hidden />
                      <span>Download CV</span>
                    </a>
                  </div>
                </div>

                {/* Verified External Profiles */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-between rounded-xl border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-between rounded-xl border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                  </a>

                  <a
                    href={profile.phoneHref}
                    className="col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 font-mono text-xs tabular-nums text-ink transition-colors hover:border-line-strong"
                  >
                    <Phone className="size-3.5 text-muted" aria-hidden />
                    <span>{profile.phone}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openWith("Is Nahid available for research collaboration or engineering roles?")}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <Sparkles className="size-3.5 text-signal-ink" aria-hidden />
                <span>Ask Research Assistant (EN · বাংলা · Banglish)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
