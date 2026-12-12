import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { transformWithEsbuild } from 'vite';
import { z } from 'zod';

// Execute the real handler with synthetic PayPal responses and database rows.
// No network, emails, credentials, live subscriptions, or charges are used.
const source = await fs.readFile('supabase/functions/paypal-webhook/index.ts', 'utf8');
const stripped = source.replace(/^import[\s\S]*?;\s*$/gm, '');
const compiled = await transformWithEsbuild(stripped, 'webhook.ts', { loader: 'ts' });
async function run({ event = 'PAYMENT.SALE.COMPLETED', paypalStatus = 'ACTIVE', nextBilling = '2027-12-09T10:00:00Z', dbError = false, missing = false, revoked = false, lookupStatus = 200, verified = true } = {}) {
  let handler;
  const updates = [];
  const rows = revoked ? [{ status: 'cancelled', cancellation_source: 'admin_revoked' }] : [{ status: 'pending', cancellation_source: null }];
  const client = { from() {
    let writing = false;
    const query = {
      select: () => query, eq: () => query, limit: () => query,
      update: (payload) => { writing = true; updates.push(payload); return query; },
      then: (resolve) => Promise.resolve(writing
        ? { data: missing ? [] : [{ id: 'synthetic', provider_submission_id: null }], error: dbError ? { message: 'synthetic write failure' } : null }
        : { data: rows, error: null }).then(resolve),
    };
    return query;
  } };
  vm.runInNewContext(compiled.code, {
    z, createClient: () => client, Response, console: { log() {}, error() {} },
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : ['2026-12-12T20:00:00Z'])); } },
    corsHeaders: { 'Access-Control-Allow-Origin': '*' },
    centsToPayPalValue: n => (n / 100).toFixed(2), COACHING_MEMBER_CENTS: 12500, COACHING_STANDARD_CENTS: 15000,
    isAllowedCoachingCents: () => false, notifyMembershipApproved: async () => {},
    btoa: value => Buffer.from(value).toString('base64'),
    Deno: { serve: fn => { handler = fn; }, env: { get: () => 'synthetic' } },
    fetch: async url => {
      if (url.endsWith('/oauth2/token')) return Response.json({ access_token: 'synthetic' });
      if (url.endsWith('/verify-webhook-signature')) return Response.json({ verification_status: verified ? 'SUCCESS' : 'FAILURE' });
      if (url.includes('/billing/subscriptions/')) return Response.json({ status: paypalStatus, start_time: '2026-12-09T20:00:00Z', billing_info: { next_billing_time: nextBilling } }, { status: lookupStatus });
      throw new Error('Unexpected network request');
    },
  });
  const resource = event === 'PAYMENT.SALE.COMPLETED' ? { billing_agreement_id: 'I-SYNTHETIC' } : { id: 'I-SYNTHETIC', start_time: '2026-12-09T20:00:00Z' };
  const response = await handler(new Request('https://example.invalid', {
    method: 'POST', headers: Object.fromEntries(['paypal-transmission-id', 'paypal-transmission-time', 'paypal-transmission-sig', 'paypal-cert-url', 'paypal-auth-algo'].map(k => [k, 'synthetic'])),
    body: JSON.stringify({ id: 'event-synthetic', event_type: event, resource }),
  }));
  return { status: response.status, updates: JSON.parse(JSON.stringify(updates)) };
}

const paid = await run();
assert.equal(paid.status, 200);
assert.equal(paid.updates[0].status, 'active', 'Verified payment on ACTIVE agreement activates membership');
assert.equal(paid.updates[0].access_ends_at, null);
assert.equal(paid.updates[0].next_billing_date, '2027-12-09T10:00:00Z');
assert.equal(paid.updates[0].start_date, '2026-12-09T20:00:00Z');
const noRenewal = await run({ nextBilling: null });
assert.equal(noRenewal.status, 200);
assert.equal(noRenewal.updates[0].status, 'active', 'Active agreement need not have a next billing timestamp');
for (const options of [{ dbError: true }, { missing: true }, { lookupStatus: 503 }, { event: 'BILLING.SUBSCRIPTION.ACTIVATED', missing: true }]) {
  assert.equal((await run(options)).status, 503, JSON.stringify(options));
}
for (const options of [{ revoked: true }, { paypalStatus: 'CANCELLED' }]) {
  const result = await run(options);
  assert.equal(result.status, 200);
  assert.equal(result.updates[0].status, undefined, 'Never reopen revoked or cancelled membership');
}
const rejected = await run({ verified: false });
assert.equal(rejected.status, 401);
assert.equal(rejected.updates.length, 0, 'Unverified events cannot modify membership');
const repeat = await run();
assert.deepEqual(repeat.updates, paid.updates, 'Redelivery applies the same membership state, without creating another subscription');
console.log('PASS PayPal membership webhook: activation, missing renewal date, retryable failures/races, revocation, cancellation, signature rejection, redelivery; no network or payments');