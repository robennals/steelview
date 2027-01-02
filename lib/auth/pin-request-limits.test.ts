import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTestDb } from '@/lib/db/test-db';
import { checkPinRequestLimits, inboxFor, PIN_REQUESTS_PER_INBOX_PER_DAY, PIN_REQUESTS_PER_IP_PER_HOUR } from './pin-request-limits';
import { makeDbRateLimitStore } from './rate-limit-store-db';

const now = new Date('2026-04-01T00:00:00Z');

test('inboxFor ignores case, +tags and Gmail dots', () => {
  assert.equal(inboxFor(' R.ob+news@Gmail.com '), 'rob@gmail.com');
  assert.equal(inboxFor('a.b+x@example.com'), 'a.b@example.com');
});

test('one inbox gets a limited number of PINs a day, however many IPs ask', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  for (let i = 0; i < PIN_REQUESTS_PER_INBOX_PER_DAY; i++) {
    assert.equal((await checkPinRequestLimits(store, { email: `rob+${i}@example.com`, ip: `ip-${i}`, now })).allowed, true);
  }
  const refused = await checkPinRequestLimits(store, { email: 'rob@example.com', ip: 'another', now });
  assert.equal(refused.allowed, false);
  assert.equal(refused.retryAfterMs, 24 * 60 * 60 * 1000);

  assert.equal((await checkPinRequestLimits(store, { email: 'someone@example.com', ip: 'another', now })).allowed, true);
  const nextDay = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  assert.equal((await checkPinRequestLimits(store, { email: 'rob@example.com', ip: 'another', now: nextDay })).allowed, true);
});

test('one IP can ask for a limited number of PINs an hour', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  for (let i = 0; i < PIN_REQUESTS_PER_IP_PER_HOUR; i++) {
    assert.equal((await checkPinRequestLimits(store, { email: `person${i}@example.com`, ip: 'ip', now })).allowed, true);
  }
  assert.equal((await checkPinRequestLimits(store, { email: 'last@example.com', ip: 'ip', now })).allowed, false);
});
