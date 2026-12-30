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

const statusStyles: Record<PaperStatus, { dot: string; text: string; bg: string }> = {
  accepted: { dot: "bg-signal", text: "text-signal-ink", bg: "bg-signal-soft" },
  conditional: { dot: "bg-[#d97706]", text: "text-warn-ink", bg: "bg-warn-soft" },
  review: { dot: "bg-muted", text: "text-muted", bg: "bg-subtle" },
};

export function StatusPill({ status, children, className }: { status: PaperStatus; children: React.ReactNode; className?: string }) {
  const s = statusStyles[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium",
        s.bg,
        s.text,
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
        "inline-flex items-center rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] tabular-nums text-ink",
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
    <div className="mb-10 grid gap-4 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted md:col-span-3">
        <span className="tabular-nums text-ink">{index}</span> / {eyebrow}
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="font-display text-3xl font-semibold tracking-tight text-ink text-balance md:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 max-w-2xl text-pretty text-muted">{description}</p>}
      </div>
    </div>
  );
}
