import { GoogleGenAI } from "@google/genai";
import { buildSystemInstruction } from "@/data/nahid-knowledge";
import { fallbackAnswer } from "@/lib/chatbot-fallback";
import { getPortfolioData, summariseForPrompt } from "@/lib/projects";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import type { ChatMessage, PortfolioData } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"] as const;
const MAX_PROMPT_CHARS = 500;
const MAX_ASSISTANT_CHARS = 4000;
const MAX_MESSAGES = 12;

function isChatMessage(v: unknown): v is ChatMessage {
  if (!v || typeof v !== "object") return false;
  const m = v as Record<string, unknown>;
  return (m.role === "user" || m.role === "assistant") && typeof m.content === "string";
}

function validate(body: unknown): { messages: ChatMessage[] } | { error: string } {
  if (!body || typeof body !== "object" || !Array.isArray((body as { messages?: unknown }).messages)) {
    return { error: "Expected a JSON body with a messages array." };
  }
  const raw = (body as { messages: unknown[] }).messages;
  if (raw.length === 0) return { error: "Messages cannot be empty." };
  if (!raw.every(isChatMessage)) return { error: "Each message needs a role and text content." };

  const messages = raw.slice(-MAX_MESSAGES).map((m) => ({ role: m.role, content: m.content.trim() }));
  const last = messages[messages.length - 1];
  if (last.role !== "user" || !last.content) return { error: "The last message must be a non-empty question." };

  for (const m of messages) {
    if (m.role === "user" && m.content.length > MAX_PROMPT_CHARS) {
      return { error: `Questions are limited to ${MAX_PROMPT_CHARS} characters.` };
    }
    if (m.role === "assistant" && m.content.length > MAX_ASSISTANT_CHARS) {
      m.content = m.content.slice(0, MAX_ASSISTANT_CHARS);
    }
  }
  return { messages };
}

const encoder = new TextEncoder();

function textStream(text: string): ReadableStream<Uint8Array> {
  // Emit word by word so the local fallback feels like the live model.
  const tokens = text.match(/\S+\s*|\s+/g) ?? [text];
  let i = 0;
  return new ReadableStream({
    async pull(controller) {
      if (i >= tokens.length) {
        controller.close();
        return;
      }
      const chunk = tokens.slice(i, i + 3).join("");
      i += 3;
      controller.enqueue(encoder.encode(chunk));
      await new Promise((r) => setTimeout(r, 18));
    },
  });
}

function streamHeaders(source: "gemini" | "fallback", remaining: number): HeadersInit {
  return {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store, no-transform",
    "X-Chat-Source": source,
    "X-RateLimit-Remaining": String(remaining),
  };
}

async function loadData(): Promise<PortfolioData | null> {
  try {
    return await getPortfolioData();
  } catch {
    return null;
  }
}

export async function POST(request: Request): Promise<Response> {
  const limit = rateLimit(clientIp(request.headers));
  if (!limit.ok) {
    return Response.json(
      { error: `Too many questions. Please try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = validate(body);
  if ("error" in parsed) return Response.json({ error: parsed.error }, { status: 400 });

  const { messages } = parsed;
  const question = messages[messages.length - 1].content;
  const data = await loadData();
  const projects = data?.projects ?? [];

  const fallback = () =>
    new Response(textStream(fallbackAnswer(question, projects)), {
      headers: streamHeaders("fallback", limit.remaining),
    });

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return fallback();

  const ai = new GoogleGenAI({ apiKey });
  let iterator: AsyncGenerator<{ text?: string }> | null = null;
  let first: IteratorResult<{ text?: string }> | null = null;

  for (const model of MODELS) {
    try {
      const candidate = await ai.models.generateContentStream({
        model,
        contents: messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        config: {
          systemInstruction: buildSystemInstruction(
            data ? summariseForPrompt(data) : "Live GitHub data unavailable.",
          ),
          temperature: 0.35,
          maxOutputTokens: 700,
        },
      });
      // Pull the first chunk before committing, so model/quota errors cascade cleanly.
      const firstChunk = await candidate.next();
      iterator = candidate;
      first = firstChunk;
      break;
    } catch (error) {
      console.warn(`[chat] Gemini model ${model} unavailable:`, error instanceof Error ? error.message : error);
    }
  }

  if (!iterator || !first) {
    return fallback();
  }

  const activeIterator = iterator;
  const firstResult = first;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        if (!firstResult.done && firstResult.value.text) {
          controller.enqueue(encoder.encode(firstResult.value.text));
        }
        if (!firstResult.done) {
          for await (const chunk of activeIterator) {
            if (chunk.text) controller.enqueue(encoder.encode(chunk.text));
          }
        }
      } catch (error) {
        console.error("[chat] stream interrupted:", error instanceof Error ? error.message : error);
        controller.enqueue(
          encoder.encode("\n\n_The connection was interrupted. Please ask again, or email nahidhoss143@gmail.com._"),
        );
      } finally {
        controller.close();
      }
    },
    cancel() {
      void activeIterator.return?.(undefined);
    },
  });

  return new Response(stream, { headers: streamHeaders("gemini", limit.remaining) });
}
