import { lte, sql } from 'drizzle-orm';
import type { DB } from '@/lib/db/client';
import { rateLimits } from '@/lib/db/schema';
import type { RateLimitStore } from './rate-limit';

export function makeDbRateLimitStore(db: DB): RateLimitStore {
  return {
    // One statement, so requests made at the same moment are each counted.
    async hit(key, { windowMs, now }) {
      const windowOver = lte(rateLimits.windowStart, new Date(now.getTime() - windowMs));
      const [record] = await db
        .insert(rateLimits)
        .values({ key, count: 1, windowStart: now })
        .onConflictDoUpdate({
          target: rateLimits.key,
          set: {
            count: sql`case when ${windowOver} then 1 else ${rateLimits.count} + 1 end`,
            windowStart: sql`case when ${windowOver} then ${sql.param(now, rateLimits.windowStart)} else ${rateLimits.windowStart} end`,
          },
        })
        .returning({ count: rateLimits.count, windowStart: rateLimits.windowStart });
      return record;
    },
  };
}
