import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="rounded-2xl border border-line bg-surface p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">404 · Route Not Found</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">
          This page does not exist.
        </h1>
        <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted">
          Return to {profile.name}&apos;s portfolio to explore live GitHub repositories, research papers, or ask the AI assistant.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
