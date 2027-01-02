"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import { Download, Menu, Sparkles, X } from "lucide-react";
import { navLinks, profile, resumes } from "@/data/profile";
import { useChat } from "@/components/chatbot/ChatProvider";
import { ResumeMenu } from "@/components/layout/ResumeMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { openWith } = useChat();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHash(`/#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.25, 0.5] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors",
        scrolled
          ? "border-b border-line bg-bg/88 backdrop-blur-md"
          : "border-b border-transparent bg-bg/75 backdrop-blur-sm",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <div className="flex items-center gap-6 lg:gap-8">
          <Link
            href="/#top"
            className="group inline-flex items-center gap-2.5 font-display text-base font-bold tracking-tight text-ink"
            aria-label={`${profile.name} home`}
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-surface font-mono text-xs font-semibold tracking-tighter shadow-2xs transition-colors group-hover:border-line-strong">
              {profile.monogram}
            </span>
            <div className="hidden sm:block">
              <span className="block text-sm font-semibold leading-none text-ink">{profile.name}</span>
              <span className="mt-0.5 block font-mono text-xs font-normal tracking-tight text-muted">
                Software &amp; Systems
              </span>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((item) => {
              const active = activeHash === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-subtle text-ink"
                      : "text-muted hover:bg-subtle/70 hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openWith()}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-3 pr-2 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            aria-label="Open Research AI assistant (Command or Control K)"
          >
            <Sparkles className="size-3.5 text-signal-ink" aria-hidden />
            <span className="hidden xs:inline sm:inline">Ask AI</span>
            <span className="sm:hidden">AI</span>
            <kbd className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs text-muted sm:inline-block">
              ⌘K
            </kbd>
          </button>

          <ResumeMenu className="hidden sm:block" />

          <ThemeToggle />

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-surface lg:hidden"
          >
            <div className="container-page space-y-4 py-4">
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-line bg-bg px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-line pt-3">
                <div className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  Professional CVs (PDF)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {resumes.map((r) => (
                    <a
                      key={r.id}
                      href={`/resumes/${r.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-line bg-bg px-2.5 py-2 text-xs font-medium text-ink"
                    >
                      <span className="truncate">{r.shortLabel}</span>
                      <Download className="size-3.5 shrink-0 text-muted" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
