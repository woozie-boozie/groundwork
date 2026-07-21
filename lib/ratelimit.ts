// Best-effort in-memory rate limiter (per warm serverless instance). It caps
// how often a single client can reach the paid AI path; over the limit, callers
// degrade to the deterministic fallback rather than erroring. The real spend
// backstop is a usage limit set on the API key itself.
type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();
const WINDOW_MS = 60_000;
const MAX = 12; // AI calls per client per minute

export function underLimit(ip: string): boolean {
  const now = Date.now();
  const b = buckets.get(ip);
  if (!b || now > b.reset) {
    buckets.set(ip, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (b.count >= MAX) return false;
  b.count++;
  return true;
}

export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  return xff ? xff.split(",")[0].trim() : "anon";
}
