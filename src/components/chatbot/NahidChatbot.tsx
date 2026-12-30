"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BookOpen, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { useChat } from "@/components/chatbot/ChatProvider";
import { cn } from "@/lib/utils";

const starterQuestions = [
  "Tell me about Nahid's research",
  "Explain TrustStream",
  "What is his contribution to Bengali RAG?",
  "What are his research interests?",
  "Is he available for research collaboration?",
];

export function NahidChatbot() {
  const { open, setOpen, messages, isStreaming, error, source, sendMessage, clearChat } = useChat();
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isStreaming]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;
    setInput("");
    void sendMessage(trimmed);
  }

  return (
    <>
      {/* Floating Research Assistant Trigger */}
      <AnimatePresence>
        {!open && (
          <m.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onClick={() => setOpen(true)}
            aria-label="Open Research & Portfolio AI Assistant"
            className="spot fixed right-4 bottom-4 z-40 inline-flex h-11 items-center gap-2.5 rounded-full border border-line px-4 text-xs font-semibold text-ink shadow-panel transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
          >
            <span className="size-2 rounded-full bg-signal animate-pulse-dot" aria-hidden />
            <Sparkles className="size-3.5 text-signal-ink" aria-hidden />
            <span>Ask Research AI</span>
            <kbd className="hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
              ⌘K
            </kbd>
          </m.button>
        )}
      </AnimatePresence>

      {/* Floating Panel (390px desktop, accessible bottom sheet mobile) */}
      <AnimatePresence>
        {open && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs sm:hidden"
              aria-hidden
            />

            <m.section
              role="dialog"
              aria-modal="false"
              aria-label="Research and portfolio AI assistant"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-line bg-surface shadow-panel sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[560px] sm:max-h-[calc(100dvh-3rem)] sm:w-[390px] sm:rounded-2xl"
            >
              {/* Clean Editorial Header */}
              <div className="spot flex items-center justify-between gap-2 border-b border-line px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-7 items-center justify-center rounded-lg border border-line bg-surface text-signal-ink">
                    <BookOpen className="size-3.5" aria-hidden />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-xs font-bold text-ink">Research Assistant</span>
                      <span className="rounded bg-signal-soft px-1.5 py-0.5 font-mono text-[9px] font-medium text-signal-ink">
                        {source === "fallback" ? "VERIFIED KB" : "GEMINI AI"}
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-muted">Grounded in papers, CVs &amp; live GitHub</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={clearChat}
                      title="Clear conversation"
                      aria-label="Clear chat history"
                      className="inline-flex h-7 items-center gap-1 rounded-lg border border-line bg-surface px-2 font-mono text-[10px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                    >
                      <RotateCcw className="size-3" aria-hidden />
                      <span>Clear</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close assistant"
                    className="inline-flex size-7 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <X className="size-3.5" aria-hidden />
                  </button>
                </div>
              </div>

              {/* Message Feed */}
              <div ref={scrollRef} className="scrollbar-thin flex-1 space-y-3 overflow-y-auto bg-bg p-4">
                {messages.length === 0 ? (
                  <div className="space-y-3.5">
                    <div className="rounded-xl border border-line bg-surface p-3.5">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-signal-ink">
                        <Sparkles className="size-3" aria-hidden />
                        <span>English · বাংলা · Banglish</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink">
                        Ask about Md Nahid Hossain&apos;s IEEE ICCIT 2026 publications, active manuscripts, research methodology, GitHub systems, or MSc/engineering availability.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        Suggested Inquiries
                      </div>
                      {starterQuestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void sendMessage(q)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-left text-xs text-ink transition-colors hover:border-line-strong hover:bg-subtle"
                        >
                          <span>{q}</span>
                          <span className="font-mono text-muted" aria-hidden>
                            →
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg, idx) => {
                    const isUser = msg.role === "user";
                    const waiting = !isUser && !msg.content && isStreaming;

                    return (
                      <div
                        key={`${idx}-${msg.role}`}
                        className={cn("flex", isUser ? "justify-end" : "justify-start")}
                      >
                        <div
                          className={cn(
                            "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs",
                            isUser
                              ? "spot rounded-br-sm border border-line text-ink"
                              : "rounded-bl-sm border border-line bg-surface text-ink",
                          )}
                        >
                          {waiting ? (
                            <div className="flex items-center gap-1 py-1" aria-label="Assistant is composing a reply">
                              <span className="size-1.5 rounded-full bg-muted animate-typing" />
                              <span
                                className="size-1.5 rounded-full bg-muted animate-typing"
                                style={{ animationDelay: "150ms" }}
                              />
                              <span
                                className="size-1.5 rounded-full bg-muted animate-typing"
                                style={{ animationDelay: "300ms" }}
                              />
                            </div>
                          ) : isUser ? (
                            <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                          ) : (
                            <div className="prose-md prose-chat text-xs">
                              <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                  a: ({ href, children, ...props }) => (
                                    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
                                      {children}
                                    </a>
                                  ),
                                }}
                              >
                                {msg.content}
                              </ReactMarkdown>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}

                {error && (
                  <div role="alert" className="rounded-xl border border-line bg-warn-soft px-3 py-2 text-xs text-warn-ink">
                    {error}
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={onSubmit} className="border-t border-line bg-surface p-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-line bg-bg px-3 py-1.5 focus-within:border-line-strong">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={500}
                    disabled={isStreaming}
                    placeholder="Ask in English, বাংলা, or Banglish..."
                    aria-label="Ask Research Assistant"
                    className="w-full bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isStreaming}
                    aria-label="Send question"
                    className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink text-bg transition-opacity hover:opacity-90 disabled:opacity-35"
                  >
                    <Send className="size-3.5" aria-hidden />
                  </button>
                </div>
              </form>
            </m.section>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
