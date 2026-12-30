"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  value: string;
  toast: string;
  label: string;
  className?: string;
  children?: ReactNode;
  iconClassName?: string;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for insecure contexts or denied permissions.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

export function CopyButton({ value, toast, label, className, children, iconClassName }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const show = useToast();

  async function onCopy() {
    const ok = await writeClipboard(value);
    show(ok ? toast : "Copy failed. Select the text manually.");
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <button type="button" onClick={onCopy} aria-label={label} className={cn("inline-flex items-center gap-2", className)}>
      <Icon className={cn("size-3.5 shrink-0", copied && "text-signal-ink", iconClassName)} aria-hidden />
      {children}
    </button>
  );
}
