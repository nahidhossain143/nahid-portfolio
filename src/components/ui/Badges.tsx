import type { Domain, PaperStatus } from "@/types";
import { cn, domainMeta } from "@/lib/utils";

export function DomainTag({ domain, label, className }: { domain: Domain; label?: string; className?: string }) {
  const meta = domainMeta[domain];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight",
        meta.bg,
        meta.text,
        className,
      )}
    >
      {label ?? meta.label}
    </span>
  );
}

const statusStyles: Record<PaperStatus, { dot: string; text: string; bg: string; ring: string }> = {
  published: {
    dot: "bg-cobalt-ink",
    text: "text-cobalt-ink",
    bg: "bg-cobalt-soft",
    ring: "ring-cobalt-ink/20",
  },
  accepted: {
    dot: "bg-signal",
    text: "text-signal-ink",
    bg: "bg-signal-soft",
    ring: "ring-signal/25",
  },
  conditional: {
    dot: "bg-[#d97706]",
    text: "text-warn-ink",
    bg: "bg-warn-soft",
    ring: "ring-[#d97706]/25",
  },
  review: {
    dot: "bg-violet-ink",
    text: "text-violet-ink",
    bg: "bg-violet-soft",
    ring: "ring-violet-ink/20",
  },
  preparation: {
    dot: "bg-muted",
    text: "text-muted",
    bg: "bg-subtle",
    ring: "ring-line",
  },
};

export function StatusPill({
  status,
  children,
  className,
}: {
  status: PaperStatus;
  children: React.ReactNode;
  className?: string;
}) {
  const s = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ring-1 ring-inset",
        s.bg,
        s.text,
        s.ring,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", s.dot)} aria-hidden />
      {children}
    </span>
  );
}

export function MetricPill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-subtle/85 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 grid gap-4 border-t border-line pt-7 md:mb-12 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
          <span className="inline-flex h-5 items-center rounded border border-line bg-surface px-1.5 tabular-nums font-semibold text-ink">
            {index}
          </span>
          <span>{eyebrow}</span>
        </p>
      </div>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="font-display text-2xl font-semibold leading-[1.16] tracking-tight text-ink text-balance sm:text-3xl md:text-[2.35rem]"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-pretty text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
