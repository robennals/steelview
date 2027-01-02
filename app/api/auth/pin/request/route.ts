import { isAuthConfigured } from '@/auth';
import { db } from '@/lib/db/client';
import { requestPin } from '@/lib/auth/pin';
import { makeDbPinStore } from '@/lib/auth/pin-store-db';
import { resendPinSender } from '@/lib/auth/pin-sender-resend';
import { isBot } from '@/lib/auth/bot-check';
import { checkPinRequestLimits } from '@/lib/auth/pin-request-limits';
import { getClientIp } from '@/lib/auth/rate-limit';
import { makeDbRateLimitStore } from '@/lib/auth/rate-limit-store-db';

/** Emails a sign-in PIN. Never returns the PIN itself. */
export async function POST(req: Request) {
  const secret = process.env.AUTH_SECRET;
  if (!isAuthConfigured || !secret) return Response.json({ error: 'not_configured' }, { status: 503 });

  const body: unknown = await req.json().catch(() => null);
  const email = body && typeof body === 'object' && 'email' in body && typeof body.email === 'string' ? body.email : '';
  if (!email) return Response.json({ error: 'invalid_email' }, { status: 400 });

  if (await isBot()) return Response.json({ error: 'bot' }, { status: 403 });

  // As well as the cooldown between PINs inside requestPin.
  const limit = await checkPinRequestLimits(makeDbRateLimitStore(db), { email, ip: getClientIp(req) });
  if (!limit.allowed) return Response.json({ error: 'rate_limited', retryAfterMs: limit.retryAfterMs }, { status: 429 });

  const result = await requestPin(makeDbPinStore(db), resendPinSender, { email, secret });
  if (result.ok) return Response.json({ ok: true });
  if (result.reason === 'cooldown') return Response.json({ error: 'cooldown', retryAfterMs: result.retryAfterMs ?? 0 }, { status: 429 });
  return Response.json({ error: result.reason }, { status: 400 });
}
