import { normalizeEmail } from './pin';
import { checkRateLimit, type CheckResult, type RateLimitStore } from './rate-limit';

const ONE_HOUR_MS = 60 * 60 * 1000;

export const PIN_REQUESTS_PER_IP_PER_HOUR = 30;
export const PIN_REQUESTS_PER_INBOX_PER_DAY = 10;

/**
 * The inbox an address delivers to, ignoring any "+tag", so that rob+1@ and
 * rob+2@ share one limit. Only for counting: sign-in treats them as different
 * people.
 */
export function inboxFor(email: string): string {
  return normalizeEmail(email).replace(/\+[^@]*@/, '@');
}

/**
 * Counts a request for a PIN email and says whether to send it. The limit per
 * inbox stops someone who keeps changing IP address from flooding one person.
 */
export async function checkPinRequestLimits(
  store: RateLimitStore,
  { email, ip, now }: { email: string; ip: string; now?: Date }
): Promise<CheckResult> {
  const byIp = await checkRateLimit(store, {
    key: `pin_request:${ip}`,
    max: PIN_REQUESTS_PER_IP_PER_HOUR,
    windowMs: ONE_HOUR_MS,
    now,
  });
  if (!byIp.allowed) return byIp;
  return checkRateLimit(store, {
    key: `pin_request_inbox:${inboxFor(email)}`,
    max: PIN_REQUESTS_PER_INBOX_PER_DAY,
    windowMs: 24 * ONE_HOUR_MS,
    now,
  });
}
