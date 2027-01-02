export interface RateLimitRecord {
  count: number;
  windowStart: Date;
}

export interface RateLimitStore {
  /**
   * Counts a request and returns the key's record, starting a new window if the
   * last one is over. Must be atomic, or a burst of requests could all pass.
   */
  hit(key: string, opts: { windowMs: number; now: Date }): Promise<RateLimitRecord>;
}

export interface CheckResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

/**
 * Sliding-window-by-reset rate limiter. The window is a fixed `windowMs`
 * starting at the first request; subsequent requests within the window count
 * toward the limit. Once the window expires, the next request resets it.
 */
export async function checkRateLimit(
  store: RateLimitStore,
  opts: { key: string; max: number; windowMs: number; now?: Date }
): Promise<CheckResult> {
  const now = opts.now ?? new Date();
  const { count, windowStart } = await store.hit(opts.key, { windowMs: opts.windowMs, now });
  const allowed = count <= opts.max;
  return {
    allowed,
    remaining: Math.max(0, opts.max - count),
    retryAfterMs: allowed ? 0 : opts.windowMs - (now.getTime() - windowStart.getTime()),
  };
}

/**
 * Extract the client IP from a Next.js Request. Vercel sets x-forwarded-for
 * to a comma-separated list; the first entry is the original client.
 */
export function getClientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  const real = req.headers.get('x-real-ip');
  if (real) return real.trim();
  return 'unknown';
}
