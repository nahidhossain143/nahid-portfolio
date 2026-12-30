"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronDown, Download, FileText } from "lucide-react";
import { resumes } from "@/data/profile";
import { cn } from "@/lib/utils";

export function ResumeMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointer(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-8 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-subtle",
          open && "border-line-strong bg-subtle",
        )}
      >
        <FileText className="size-3.5 text-muted" aria-hidden />
        <span>CVs</span>
        <ChevronDown className={cn("size-3.5 text-muted transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            role="menu"
            aria-label="Download role-tailored CV PDF"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="absolute right-0 top-full z-50 mt-2 w-74 rounded-xl border border-line bg-surface p-1.5 shadow-panel"
          >
            <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Verified Professional CVs (PDF)
            </div>
            {resumes.map((item) => (
              <a
                key={item.id}
                role="menuitem"
                href={`/resumes/${item.file}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="group flex items-start justify-between gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-subtle"
              >
                <div>
                  <div className="text-xs font-semibold text-ink group-hover:text-signal-ink">{item.label}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-muted">{item.focus}</div>
                </div>
                <Download
                  className="mt-0.5 size-3.5 shrink-0 text-muted transition-transform group-hover:translate-y-0.5 group-hover:text-ink"
                  aria-hidden
                />
              </a>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
