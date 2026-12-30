"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ChatMessage } from "@/types";

interface ChatContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  openWith: (prompt?: string) => void;
  messages: ChatMessage[];
  isStreaming: boolean;
  error: string | null;
  source: "gemini" | "fallback" | null;
  sendMessage: (prompt: string) => Promise<void>;
  clearChat: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside ChatProvider");
  return ctx;
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"gemini" | "fallback" | null>(null);

  const messagesRef = useRef<ChatMessage[]>([]);
  const streamingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  const clearChat = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    streamingRef.current = false;
    setIsStreaming(false);
    setError(null);
    setMessages([]);
  }, []);

  const sendMessage = useCallback(async (rawPrompt: string) => {
    const content = rawPrompt.trim().slice(0, 500);
    if (!content || streamingRef.current) return;

    setError(null);
    streamingRef.current = true;
    setIsStreaming(true);

    const userMsg: ChatMessage = { role: "user", content };
    const assistantMsg: ChatMessage = { role: "assistant", content: "" };
    const history: ChatMessage[] = [...messagesRef.current, userMsg].slice(-12);
    const nextMessages = [...history, assistantMsg];
    messagesRef.current = nextMessages;
    setMessages(nextMessages);

    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || `Request failed (${res.status}).`);
      }

      const headerSource = res.headers.get("X-Chat-Source");
      if (headerSource === "gemini" || headerSource === "fallback") {
        setSource(headerSource);
      }

      if (!res.body) throw new Error("Empty response stream.");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        const snapshot = accumulated;
        setMessages((prev) => {
          const copy = [...prev];
          if (copy.length > 0 && copy[copy.length - 1].role === "assistant") {
            copy[copy.length - 1] = { role: "assistant", content: snapshot };
          }
          return copy;
        });
      }
    } catch (err) {
      if (ctrl.signal.aborted) return;
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
      setMessages((prev) =>
        prev.filter((m, idx) => !(idx === prev.length - 1 && m.role === "assistant" && !m.content)),
      );
    } finally {
      if (!ctrl.signal.aborted) {
        streamingRef.current = false;
        setIsStreaming(false);
      }
    }
  }, []);

  const openWith = useCallback(
    (prompt?: string) => {
      setOpen(true);
      const p = prompt?.trim();
      if (p) {
        void sendMessage(p);
      }
    },
    [sendMessage],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({
      open,
      setOpen,
      toggle,
      openWith,
      messages,
      isStreaming,
      error,
      source,
      sendMessage,
      clearChat,
    }),
    [open, toggle, openWith, messages, isStreaming, error, source, sendMessage, clearChat],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
