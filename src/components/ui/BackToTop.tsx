"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 560);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          initial={{ opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.94 }}
          transition={{ duration: 0.18 }}
          onClick={scrollTop}
          aria-label="Scroll back to top"
          title="Back to top"
          className="fixed bottom-4 left-4 z-30 inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-card backdrop-blur-md transition-colors hover:border-line-strong hover:bg-subtle sm:bottom-6 sm:left-6"
        >
          <ArrowUp className="size-4" aria-hidden />
        </m.button>
      )}
    </AnimatePresence>
  );
}
