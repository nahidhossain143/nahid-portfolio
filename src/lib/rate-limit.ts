interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();
let lastSweep = Date.now();

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * In-memory sliding-window limiter. Per serverless instance, which is enough
 * to blunt casual abuse of a portfolio chatbot without external storage.
 */
export function rateLimit(id: string, limit = 20, windowMs = 10 * 60 * 1000): RateLimitResult {
  const now = Date.now();

  if (now - lastSweep > windowMs) {
    for (const [k, b] of buckets) {
      if (b.hits.every((t) => now - t > windowMs)) buckets.delete(k);
    }
    lastSweep = now;
  }

  const bucket = buckets.get(id) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    buckets.set(id, bucket);
    const retry = Math.ceil((windowMs - (now - bucket.hits[0])) / 1000);
    return { ok: false, remaining: 0, retryAfterSeconds: Math.max(retry, 1) };
  }

  bucket.hits.push(now);
  buckets.set(id, bucket);
  return { ok: true, remaining: limit - bucket.hits.length, retryAfterSeconds: 0 };
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "anonymous";
}
