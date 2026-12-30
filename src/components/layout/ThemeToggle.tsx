"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { m } from "motion/react";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
/** True after hydration, without a setState-in-effect. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

const options = [
  { value: "light", label: "Light theme", Icon: Sun },
  { value: "system", label: "System theme", Icon: Monitor },
  { value: "dark", label: "Dark theme", Icon: Moon },
] as const;

type ThemeValue = (typeof options)[number]["value"];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const active = mounted ? (theme as ThemeValue | undefined) : undefined;

  function choose(next: ThemeValue) {
    const apply = () => flushSync(() => setTheme(next));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && typeof document.startViewTransition === "function") {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={cn("relative flex items-center rounded-full border border-line bg-surface p-0.5", className)}
    >
      {options.map(({ value, label, Icon }) => {
        const selected = active === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={label}
            title={label}
            onClick={() => choose(value)}
            className={cn(
              "relative grid size-7 place-items-center rounded-full transition-colors",
              selected ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {selected && (
              <m.span
                layoutId="theme-pill"
                className="absolute inset-0 rounded-full bg-subtle ring-1 ring-line-strong"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            )}
            <Icon className="relative size-3.5" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
