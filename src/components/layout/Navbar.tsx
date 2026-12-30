"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-bg/70 backdrop-blur-sm",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink"
            aria-label={`${profile.name} home`}
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-line bg-surface font-mono text-sm font-semibold tracking-tighter transition-colors group-hover:border-line-strong">
              {profile.monogram}
            </span>
            <span className="hidden text-sm font-semibold sm:inline">{profile.name}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-subtle hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openWith()}
            className="inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-3 pr-2 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle"
            aria-label="Open Ask Nahid AI assistant (Command or Control K)"
          >
            <Sparkles className="size-3.5 text-signal-ink" aria-hidden />
            <span>Ask AI</span>
            <kbd className="hidden rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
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
            className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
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
            className="overflow-hidden border-t border-line bg-surface md:hidden"
          >
            <div className="container-page space-y-4 py-4">
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-line bg-bg px-3 py-2 text-xs font-medium text-ink"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="col-span-2 rounded-lg border border-line bg-bg px-3 py-2 text-center text-xs font-medium text-ink"
                >
                  Contact
                </a>
              </nav>

              <div className="border-t border-line pt-3">
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Download Resume (PDF)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {resumes.map((r) => (
                    <a
                      key={r.file}
                      href={`/resumes/${r.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-line bg-bg px-2.5 py-2 text-xs font-medium text-ink"
                    >
                      <span className="truncate">{r.label}</span>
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
