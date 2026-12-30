"use client";

import { ArrowUpRight, Mail, Phone, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyButton } from "@/components/ui/CopyButton";
import { useChat } from "@/components/chatbot/ChatProvider";

export function Contact() {
  const { openWith } = useChat();

  return (
    <section aria-labelledby="contact-heading" id="contact" className="py-16 md:py-24">
      <div className="container-page">
        {/* Primary CTA Panel (.callout -> crisp chalk surface in Dark Mode, white surface in Light Mode) */}
        <div className="callout rounded-3xl border border-line p-6 sm:p-10 md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1 font-mono text-[11px] font-medium text-signal-ink">
                <span className="size-2 rounded-full bg-signal animate-pulse-dot" aria-hidden />
                <span>{profile.availability}</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-4 font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl"
              >
                Let&apos;s build verifiable systems or collaborate on research.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Reach out directly for full-stack, blockchain, or applied AI engineering roles, graduate research discussions, or walkthroughs of private codebases.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {/* Copy Email + Send Email */}
              <div className="flex flex-wrap items-center gap-2.5">
                <CopyButton
                  value={profile.email}
                  toast={`Copied ${profile.email} to clipboard`}
                  label={`Copy email address ${profile.email}`}
                  className="h-11 flex-1 justify-center rounded-xl bg-ink px-4 font-mono text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                >
                  <span>{profile.email}</span>
                </CopyButton>

                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Open email client"
                  className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-line bg-bg px-4 text-xs font-semibold text-ink transition-colors hover:border-line-strong"
                >
                  <Mail className="size-3.5" aria-hidden />
                  <span>Email</span>
                </a>
              </div>

              {/* Secondary Contact Channels */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-between rounded-xl border border-line bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-between rounded-xl border border-line bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3.5 text-muted" aria-hidden />
                </a>

                <a
                  href={profile.phoneHref}
                  className="col-span-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line bg-bg px-3.5 font-mono text-xs tabular-nums text-ink transition-colors hover:border-line-strong sm:col-span-1"
                >
                  <Phone className="size-3.5 text-muted" aria-hidden />
                  <span>{profile.phone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => openWith("How can I contact or hire Nahid?")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-subtle/70 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
              >
                <Sparkles className="size-3.5 text-signal-ink" aria-hidden />
                <span>Or ask Nahid&apos;s AI assistant a quick question first (⌘K)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
