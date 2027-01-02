import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTestDb } from '@/lib/db/test-db';
import { makeDbRateLimitStore } from './rate-limit-store-db';

const t0 = new Date('2026-04-01T00:00:00Z');
const windowMs = 60_000;

test('hit opens a window, then counts up within it', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  assert.deepEqual(await store.hit('k', { windowMs, now: t0 }), { count: 1, windowStart: t0 });
  const later = new Date(t0.getTime() + windowMs - 1);
  assert.deepEqual(await store.hit('k', { windowMs, now: later }), { count: 2, windowStart: t0 });
});

test('hit starts again once the window is over', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  await store.hit('k', { windowMs, now: t0 });
  await store.hit('k', { windowMs, now: t0 });
  const after = new Date(t0.getTime() + windowMs);
  assert.deepEqual(await store.hit('k', { windowMs, now: after }), { count: 1, windowStart: after });
});

test('hits at the same moment are all counted', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  const records = await Promise.all(Array.from({ length: 10 }, () => store.hit('k', { windowMs, now: t0 })));
  assert.deepEqual(records.map(r => r.count).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('different keys are independent rows', async () => {
  const store = makeDbRateLimitStore(await createTestDb());
  await store.hit('a', { windowMs, now: t0 });
  await store.hit('a', { windowMs, now: t0 });
  assert.equal((await store.hit('b', { windowMs, now: t0 })).count, 1);
});
