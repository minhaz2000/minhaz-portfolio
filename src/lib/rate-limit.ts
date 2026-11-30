/**
 * Very small in-memory rate limiter (per IP, sliding window).
 * Good enough for a personal site. Note: on Vercel each server instance
 * keeps its own memory, so the limit is "per instance", not global.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  // keep the map from growing forever
  if (hits.size > 5000) hits.clear();
  return true;
}
