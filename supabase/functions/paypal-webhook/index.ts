import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import {
  centsToPayPalValue,
  COACHING_MEMBER_CENTS,
  COACHING_STANDARD_CENTS,
  isAllowedCoachingCents,
} from "../_shared/coachingToken.ts";
import { notifyMembershipApproved } from "../_shared/membershipApprovedNotice.ts";

/** Rows an administrator revoked (admin panel / member warnings) must stay revoked. */
async function hasAdminRevokedRow(
  client: SupabaseClient,
  paypalSubscriptionId: string,
): Promise<boolean> {
  const { data, error } = await client
    .from('provider_subscriptions')
    .select('status, cancellation_source')
    .eq('paypal_subscription_id', paypalSubscriptionId);
  if (error) throw new Error(`revocation lookup failed: ${error.message}`);
  return ((data ?? []) as { status: string; cancellation_source: string | null }[]).some((r) =>
    (r.status === 'cancelled' || r.status === 'expired') &&
    typeof r.cancellation_source === 'string' && r.cancellation_source.startsWith('admin')
  );
}

// PayPal amount strings a coaching capture can carry ($150 standard, $125 member price).
const COACHING_CAPTURE_VALUES = new Set([
  centsToPayPalValue(COACHING_STANDARD_CENTS),
  centsToPayPalValue(COACHING_MEMBER_CENTS),
]);

const WebhookSchema = z.object({
  id: z.string().min(1),
  event_type: z.string().min(1),
  resource: z.record(z.any()),
}).passthrough();

// PayPal webhook event types we care about
const SUBSCRIPTION_ACTIVATED = 'BILLING.SUBSCRIPTION.ACTIVATED';
const SUBSCRIPTION_CANCELLED = 'BILLING.SUBSCRIPTION.CANCELLED';
const SUBSCRIPTION_SUSPENDED = 'BILLING.SUBSCRIPTION.SUSPENDED';
const SUBSCRIPTION_EXPIRED = 'BILLING.SUBSCRIPTION.EXPIRED';
const PAYMENT_COMPLETED = 'PAYMENT.SALE.COMPLETED';

// PayPal API base URL — sandbox when PAYPAL_MODE=sandbox, live otherwise
const PAYPAL_API_BASE = Deno.env.get('PAYPAL_MODE') === 'sandbox'
  ? 'https://api-m.sandbox.paypal.com'
  : 'https://api-m.paypal.com';

async function getPayPalAccessToken(): Promise<string> {
  const clientId = Deno.env.get('PAYPAL_CLIENT_ID');
  const clientSecret = Deno.env.get('PAYPAL_SECRET_KEY');

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials not configured');
  }

  const auth = btoa(`${clientId}:${clientSecret}`);
  
  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('Failed to get PayPal access token:', error);
    throw new Error('Failed to get PayPal access token');
  }

  const data = await response.json();
  return data.access_token;
}

async function verifyWebhookSignature(req: Request, bodyText: string): Promise<boolean> {
  const webhookId = Deno.env.get('PAYPAL_WEBHOOK_ID');
  
  if (!webhookId) {
    console.error('PAYPAL_WEBHOOK_ID not configured');
    return false;
  }

  const transmissionId = req.headers.get('paypal-transmission-id');
  const transmissionTime = req.headers.get('paypal-transmission-time');
  const transmissionSig = req.headers.get('paypal-transmission-sig');
  const certUrl = req.headers.get('paypal-cert-url');
  const authAlgo = req.headers.get('paypal-auth-algo');

  if (!transmissionId || !transmissionTime || !transmissionSig || !certUrl || !authAlgo) {
    console.error('Missing required PayPal webhook headers');
    return false;
  }

  try {
    const accessToken = await getPayPalAccessToken();
    
    const verifyResponse = await fetch(`${PAYPAL_API_BASE}/v1/notifications/verify-webhook-signature`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        transmission_id: transmissionId,
        transmission_time: transmissionTime,
        cert_url: certUrl,
        auth_algo: authAlgo,
        transmission_sig: transmissionSig,
        webhook_id: webhookId,
        webhook_event: JSON.parse(bodyText),
      }),
    });

    if (!verifyResponse.ok) {
      const error = await verifyResponse.text();
      console.error('PayPal signature verification request failed:', error);
      return false;
    }

    const result = await verifyResponse.json();
    console.log('PayPal signature verification result:', result.verification_status);
    
    return result.verification_status === 'SUCCESS';
  } catch (error) {
    console.error('Error verifying webhook signature:', error);
    return false;
  }
}

Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Track which handled event type we entered so the outer catch can decide
  // between retryable 5xx (recognized payment-processing failure) and 200
  // (unrelated / already committed).
  let handledEventType: string | null = null;

  try {
    // Read body as text first for signature verification
    const bodyText = await req.text();
    
    // Verify the webhook signature
    const isValid = await verifyWebhookSignature(req, bodyText);
    
    if (!isValid) {
      console.error('Invalid PayPal webhook signature - rejecting request');
      return new Response(
        JSON.stringify({ error: 'Invalid webhook signature' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('PayPal webhook signature verified successfully');

    const parsed = WebhookSchema.safeParse(JSON.parse(bodyText));
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: 'Invalid webhook payload' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const body = parsed.data;
    const eventType = body.event_type;
    const resource = body.resource;
    handledEventType = typeof eventType === 'string' ? eventType : null;

    // Log event type + safe identifiers only. Never log the full resource
    // (it can contain payer name/email and other customer details).
    console.log('PayPal webhook received:', eventType, 'resource_id:', resource?.id ?? null);

    // Create Supabase client with service role for database operations
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );


    switch (eventType) {
      case SUBSCRIPTION_ACTIVATED: {
        const subscriptionId = resource.id;
        const startTime = resource.start_time;
        const nextBillingTime = resource.billing_info?.next_billing_time;

        console.log(`Activating subscription: ${subscriptionId}`);

        if (await hasAdminRevokedRow(supabaseClient, subscriptionId)) {
          console.log('Subscription was revoked by an administrator; not reactivating', subscriptionId);
          break;
        }

        // Was it already active (the browser usually gets back from PayPal
        // first)? Only used to decide whether the owner still needs telling.
        let alreadyActive = true;
        try {
          const { data: before } = await supabaseClient
            .from('provider_subscriptions')
            .select('status')
            .eq('paypal_subscription_id', subscriptionId)
            .limit(1);
          alreadyActive = !before || before.length === 0 || before[0].status === 'active';
        } catch (lookupError) {
          console.error('Prior status lookup failed (notice skipped):', lookupError);
        }

        // Update subscription status to active. A live PayPal agreement has no
        // access end date, so clear any stale one (membership checks treat an
        // active row with a past access_ends_at as ended).
        const { data, error } = await supabaseClient
          .from('provider_subscriptions')
          .update({
            status: 'active',
            start_date: startTime,
            next_billing_date: nextBillingTime,
            access_ends_at: null,
            updated_at: new Date().toISOString(),
          })
          .eq('paypal_subscription_id', subscriptionId)
          .select();

        if (error) {
          console.error('Error activating subscription:', error);
          return new Response(
            JSON.stringify({ error: 'Failed to activate subscription' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        if (!data || data.length === 0) {
          // The notification can beat the checkout row insert. Ask PayPal to
          // redeliver instead of permanently acknowledging an unapplied event.
          throw new Error('Subscription row not yet available');
        }

        console.log('Subscription activated successfully:', data);

        // Tell the owner once, when a family membership first becomes active.
        if (!alreadyActive && data && data.length > 0 && !data[0].provider_submission_id) {
          await notifyMembershipApproved(supabaseClient, data[0], nextBillingTime);
        }

        // If this is a provider subscription, auto-approve the provider
        if (data && data.length > 0 && data[0].provider_submission_id) {
          const { error: approveError } = await supabaseClient
            .from('provider_submissions')
            .update({ status: 'approved' })
            .eq('id', data[0].provider_submission_id);

          if (approveError) {
            console.error('Error auto-approving provider:', approveError);
          } else {
            console.log('Provider auto-approved via webhook');
          }
        }

        break;
      }

      case SUBSCRIPTION_CANCELLED:
      case SUBSCRIPTION_SUSPENDED:
      case SUBSCRIPTION_EXPIRED: {
        const subscriptionId = resource.id;
        const newStatus = eventType === SUBSCRIPTION_CANCELLED ? 'cancelled'
          : eventType === SUBSCRIPTION_SUSPENDED ? 'suspended'
          : 'expired';

        console.log(`Updating subscription ${subscriptionId} to ${newStatus}`);

        // Preserve paid-through access for cancellations that arrive via webhook
        // (e.g. member cancelled directly in PayPal).
        const nowIso = new Date().toISOString();
        const updatePayload: Record<string, unknown> = {
          status: newStatus,
          updated_at: nowIso,
        };
        const { data: existingRows, error: existingError } = await supabaseClient
          .from('provider_subscriptions')
          .select('next_billing_date, access_ends_at, cancellation_source')
          .eq('paypal_subscription_id', subscriptionId);
        if (existingError) {
          // Not knowing whether an administrator revoked this member, do not
          // write over the row. PayPal sends the notice again.
          console.error(`Lookup before updating subscription to ${newStatus} failed:`, existingError);
          return new Response(
            JSON.stringify({ error: 'Subscription lookup failed' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        const rowsOnFile = (existingRows ?? []) as { next_billing_date: string | null; access_ends_at: string | null; cancellation_source: string | null }[];
        const existing = rowsOnFile[0] ?? null;

        // A member an administrator revoked stays revoked, whatever PayPal says
        // next (cancelled, suspended or expired): the status and the 'admin…'
        // mark are what keep the membership from being switched back on by a
        // later payment, sync or app sign-in.
        const adminRevoked = rowsOnFile.some((r) =>
          typeof r.cancellation_source === 'string' && r.cancellation_source.startsWith('admin'));
        if (adminRevoked) delete updatePayload.status;

        if (newStatus === 'cancelled') {
          updatePayload.paypal_cancel_confirmed_at = nowIso;
          if (!adminRevoked) {
            updatePayload.cancelled_at = nowIso;
            updatePayload.cancellation_source = 'paypal_webhook';
          }
        }

        if (newStatus === 'cancelled' && existing && !existing.access_ends_at) {
          updatePayload.access_ends_at = existing.next_billing_date || null;
        }

        const { error } = await supabaseClient
          .from('provider_subscriptions')
          .update(updatePayload)
          .eq('paypal_subscription_id', subscriptionId);

        if (error) {
          console.error(`Error updating subscription to ${newStatus}:`, error);
          return new Response(
            JSON.stringify({ error: `Failed to update subscription to ${newStatus}` }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        console.log(`Subscription ${subscriptionId} updated to ${newStatus}`);
        break;
      }

      case PAYMENT_COMPLETED: {
        // A payment notice is also a safety net for a missed activation notice.
        const billingAgreementId = resource.billing_agreement_id;
        if (billingAgreementId) {
          console.log(`Payment completed for subscription: ${billingAgreementId}`);
          
          // Fetch latest subscription details from PayPal to get updated next_billing_time
            const accessToken = await getPayPalAccessToken();
            const subResponse = await fetch(
              `${PAYPAL_API_BASE}/v1/billing/subscriptions/${billingAgreementId}`,
              {
                headers: {
                  'Authorization': `Bearer ${accessToken}`,
                  'Content-Type': 'application/json',
                },
              }
            );

            if (subResponse.ok) {
              const subDetails = await subResponse.json();
              const nextBillingTime = subDetails.billing_info?.next_billing_time;

                // Only (re)activate when PayPal itself reports the agreement ACTIVE.
                // A late sale on an agreement that was already cancelled must not
                // reopen an open-ended membership; it only refreshes the billing date.
                // ...and never when an administrator revoked the membership.
                const paypalActive = String(subDetails.status ?? '').toUpperCase() === 'ACTIVE' &&
                  !(await hasAdminRevokedRow(supabaseClient, billingAgreementId));
                const saleUpdate: Record<string, unknown> = {
                  updated_at: new Date().toISOString(),
                };
                if (nextBillingTime) saleUpdate.next_billing_date = nextBillingTime;
                if (paypalActive) {
                  saleUpdate.status = 'active';
                  saleUpdate.access_ends_at = null;
                  if (subDetails.start_time) saleUpdate.start_date = subDetails.start_time;
                }
                const { data: updatedRows, error: updateError } = await supabaseClient
                  .from('provider_subscriptions')
                  .update(saleUpdate)
                  .eq('paypal_subscription_id', billingAgreementId)
                  .select('id');

                if (updateError) {
                  throw new Error(`Payment membership update failed: ${updateError.message}`);
                } else if (!updatedRows || updatedRows.length === 0) {
                  throw new Error('Subscription row not yet available');
                } else {
                  console.log(`Updated next_billing_date to ${nextBillingTime} for ${billingAgreementId}`);
                }
            } else {
              throw new Error(`PayPal subscription lookup failed: ${subResponse.status}`);
            }
        }
        break;
      }

      case 'PAYMENT.CAPTURE.COMPLETED': {
        // Coaching-payment safety net: recover a captured order if the browser
        // closed before coaching-order-capture finalized locally.
        const eventBriefC = `PAYMENT.CAPTURE.COMPLETED:${body?.id ?? 'no-event-id'}`;
        const capId: string | undefined = resource?.id;
        const capStatus: string | undefined = resource?.status;
        const amtValue: string | undefined = resource?.amount?.value;
        const amtCur: string | undefined = resource?.amount?.currency_code;
        const customId: string | undefined = resource?.custom_id ?? resource?.invoice_id;
        const captureCreateTime: string | undefined = resource?.create_time;
        const orderIdFromLinks: string | undefined = (() => {
          const links: any[] = Array.isArray(resource?.links) ? resource.links : [];
          const up = links.find((l: any) => l?.rel === 'up')?.href;
          if (typeof up === 'string' && up.includes('/checkout/orders/')) {
            return up.split('/').pop();
          }
          return resource?.supplementary_data?.related_ids?.order_id;
        })();
        const paypalEventIdC = typeof body?.id === 'string' ? body.id : null;

        if (!capId) {
          console.error('COMPLETED missing capture id', eventBriefC);
          return new Response(
            JSON.stringify({ error: 'missing_capture_id' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        if (
          capStatus !== 'COMPLETED' || amtCur !== 'USD' ||
          typeof amtValue !== 'string' || !COACHING_CAPTURE_VALUES.has(amtValue)
        ) {
          // Not a coaching capture ($150 / $125 member price), or not completed yet. Ignore quietly.
          console.log('COMPLETED not a coaching USD capture; ignoring', eventBriefC);
          break;
        }

        // Correlate to coaching_checkout_orders. Prefer custom_id (session id we set on the order).
        // We must validate coaching correlation before treating a $150 USD capture as coaching:
        // the website has other payment flows and only rows persisted by coaching-order-create
        // count as coaching. A clean lookup with no row -> unrelated capture, ACK 200.
        let coachingRowC: any = null;
        let dbLookupFailed = false;
        if (customId) {
          const { data, error } = await supabaseClient
            .from('coaching_checkout_orders')
            .select('id, app_booking_ref, paypal_order_id, service_type, status, amount_cents')
            .eq('id', customId)
            .maybeSingle();
          if (error) {
            console.error('COMPLETED lookup by custom_id failed', eventBriefC, error.message);
            dbLookupFailed = true;
          } else {
            coachingRowC = data ?? null;
          }
        }
        if (!coachingRowC && !dbLookupFailed && orderIdFromLinks) {
          const { data, error } = await supabaseClient
            .from('coaching_checkout_orders')
            .select('id, app_booking_ref, paypal_order_id, service_type, status, amount_cents')
            .eq('paypal_order_id', orderIdFromLinks)
            .maybeSingle();
          if (error) {
            console.error('COMPLETED lookup by order_id failed', eventBriefC, error.message);
            dbLookupFailed = true;
          } else {
            coachingRowC = data ?? null;
          }
        }

        // Only DB errors are retryable; a successful "no match" means the capture
        // belongs to another website payment flow (consultation/subscription/etc.).
        if (dbLookupFailed) {
          return new Response(
            JSON.stringify({ error: 'db_lookup_failed' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        if (!coachingRowC) {
          console.log('COMPLETED: no coaching row for this capture; acknowledging as unrelated', eventBriefC);
          break;
        }
        if (coachingRowC.service_type !== 'plan_review_coaching') {
          console.log('COMPLETED: not plan_review_coaching; ignoring', eventBriefC);
          break;
        }
        if (orderIdFromLinks && coachingRowC.paypal_order_id !== orderIdFromLinks) {
          // Mismatched event for a real coaching row; ignore.
          console.log('COMPLETED: order id mismatch; ignoring', eventBriefC);
          break;
        }
        // The captured amount must be exactly the amount this order was created for.
        const rowCentsC = coachingRowC.amount_cents;
        if (!isAllowedCoachingCents(rowCentsC) || centsToPayPalValue(rowCentsC) !== amtValue) {
          console.log('COMPLETED: captured amount does not match the coaching order; ignoring', eventBriefC);
          break;
        }

        // Canonical event id — identical to the browser capture path so retries
        // from either side deduplicate at the outbox and app-side event log.
        const eventUidC = `capture.${coachingRowC.id}.${capId}`;
        const capturedAtIso = captureCreateTime || body?.create_time || new Date().toISOString();
        const payloadC = {
          event: 'payment.captured',
          booking_id: coachingRowC.app_booking_ref,
          order_id: coachingRowC.paypal_order_id,
          capture_id: capId,
          amount_cents: rowCentsC,
          currency: 'USD',
          status: 'captured',
          captured_at: capturedAtIso,
          event_id: eventUidC,
        };

        const { data: rpcC, error: rpcCErr } = await supabaseClient.rpc('finalize_coaching_capture', {
          p_session_id: coachingRowC.id,
          p_paypal_order_id: coachingRowC.paypal_order_id,
          p_capture_id: capId,
          p_service_type: 'plan_review_coaching',
          p_amount_cents: rowCentsC,
          p_currency: 'USD',
          p_captured_at: capturedAtIso,
          p_event_id: eventUidC,
          p_payload: payloadC,
        });
        if (rpcCErr || !rpcC || (rpcC as any).ok !== true) {
          console.error('COMPLETED finalize failed', eventBriefC, (rpcC as any)?.code ?? rpcCErr?.message);
          return new Response(
            JSON.stringify({ error: 'coaching_finalize_failed' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        console.log(`COMPLETED finalized coaching capture ${capId} (already=${(rpcC as any).already})`);
        break;
      }


      case 'PAYMENT.CAPTURE.REFUNDED':
      case 'PAYMENT.CAPTURE.REVERSED':
      case 'PAYMENT.CAPTURE.DENIED': {
        // Correlate to the ORIGINAL capture id (not the refund/reversal id).
        const links: any[] = Array.isArray(resource?.links) ? resource.links : [];
        const upHref: string | undefined = links.find((l: any) => l?.rel === 'up')?.href;
        const upId = upHref ? upHref.split('/').pop() : undefined;
        const resourceId: string | undefined = resource?.id;

        let originalCaptureId: string | undefined;
        if (eventType === 'PAYMENT.CAPTURE.REFUNDED') {
          originalCaptureId = upId;
        } else {
          originalCaptureId = resourceId ?? upId;
        }

        const eventBrief = `${eventType}:${body?.id ?? 'no-event-id'}`;
        if (!originalCaptureId) {
          console.error('Cannot determine original capture id for', eventBrief);
          return new Response(
            JSON.stringify({ error: 'missing_original_capture_id' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        const newStatus = eventType === 'PAYMENT.CAPTURE.REFUNDED' ? 'refunded'
          : eventType === 'PAYMENT.CAPTURE.REVERSED' ? 'reversed'
          : 'failed';
        const outEvent = newStatus === 'refunded' ? 'payment.refunded'
          : newStatus === 'reversed' ? 'payment.reversed' : 'payment.denied';

        // Refund amount validation (only for REFUNDED events; reversal/denial use the original amount).
        // Range-checked against the largest coaching price here and against the
        // order's own amount once the order row is loaded.
        let refundedAmountCents: number | null = null;
        if (eventType === 'PAYMENT.CAPTURE.REFUNDED') {
          const rAmtRaw = resource?.amount?.value;
          const rCur = resource?.amount?.currency_code;
          if (typeof rAmtRaw !== 'string' || rCur !== 'USD') {
            console.error('REFUNDED invalid currency or missing amount', eventBrief);
            return new Response(
              JSON.stringify({ error: 'refund_amount_invalid' }),
              { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          if (!/^\d+\.\d{2}$/.test(rAmtRaw)) {
            console.error('REFUNDED malformed amount', eventBrief);
            return new Response(
              JSON.stringify({ error: 'refund_amount_malformed' }),
              { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          const parsedCents = Math.round(parseFloat(rAmtRaw) * 100);
          if (!Number.isFinite(parsedCents) || parsedCents <= 0 || parsedCents > COACHING_STANDARD_CENTS) {
            console.error('REFUNDED amount out of range', eventBrief, parsedCents);
            return new Response(
              JSON.stringify({ error: 'refund_amount_out_of_range' }),
              { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }
          refundedAmountCents = parsedCents;
        }

        const { data: coachingRow, error: lookupErr } = await supabaseClient
          .from('coaching_checkout_orders')
          .select('id, app_booking_ref, paypal_order_id, amount_cents')
          .eq('paypal_capture_id', originalCaptureId)
          .maybeSingle();
        if (lookupErr) {
          console.error('DB lookup failed for capture', eventBrief, lookupErr.message);
          return new Response(
            JSON.stringify({ error: 'db_lookup_failed' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        if (!coachingRow) {
          console.log('No coaching order for capture; ignoring', eventBrief);
          break;
        }
        const rowCents = coachingRow.amount_cents;
        if (!isAllowedCoachingCents(rowCents)) {
          console.error('Coaching order has an unexpected amount', eventBrief);
          return new Response(
            JSON.stringify({ error: 'coaching_amount_invalid' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        if (refundedAmountCents !== null && refundedAmountCents > rowCents) {
          console.error('REFUNDED amount exceeds the coaching order amount', eventBrief, refundedAmountCents);
          return new Response(
            JSON.stringify({ error: 'refund_amount_out_of_range' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        const paypalEventId = typeof body?.id === 'string' && body.id.length > 0 ? body.id : null;
        if (!paypalEventId) {
          console.error('Missing PayPal body.id — cannot form unique event_id', eventBrief);
          return new Response(
            JSON.stringify({ error: 'missing_paypal_event_id' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        // Use PayPal immutable resource create_time (or body.create_time fallback).
        const occurredAtIso: string = resource?.create_time || body?.create_time || new Date().toISOString();
        const eventUid = `${eventType}.${coachingRow.id}.${originalCaptureId}.${paypalEventId}`;
        const payload: Record<string, unknown> = {
          event: outEvent,
          booking_id: coachingRow.app_booking_ref,
          order_id: coachingRow.paypal_order_id,
          capture_id: originalCaptureId,
          amount_cents: rowCents,
          currency: 'USD',
          status: newStatus,
          event_id: eventUid,
          occurred_at: occurredAtIso,
        };
        if (refundedAmountCents !== null) {
          payload.refunded_amount_cents = refundedAmountCents;
        }

        const { data: rpcData, error: rpcErr } = await supabaseClient.rpc(
          'finalize_coaching_refund_or_reversal',
          {
            p_original_capture_id: originalCaptureId,
            p_new_status: newStatus,
            p_event_id: eventUid,
            p_payload: payload,
            p_occurred_at: occurredAtIso,
          }
        );

        if (rpcErr || !rpcData || (rpcData as any).ok !== true) {
          const code = (rpcData as any)?.code ?? rpcErr?.message ?? 'rpc_failed';
          console.error('Coaching refund/reversal RPC failed', eventBrief, code);
          return new Response(
            JSON.stringify({ error: 'coaching_finalize_failed' }),
            { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
        console.log(`Coaching capture ${originalCaptureId} -> ${newStatus}`);
        break;
      }


      default:
        console.log(`Unhandled webhook event type: ${eventType}`);
    }


    // Always return 200 to acknowledge receipt
    return new Response(
      JSON.stringify({ received: true, event_type: eventType }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Webhook processing error:', error);
    // If the error occurred while processing a recognized payment-processing
    // event, return retryable 5xx so PayPal redelivers. Unknown/parse errors
    // still ack 200 because retrying them will not help.
    const handledPaymentEvents = new Set<string>([
      SUBSCRIPTION_ACTIVATED, SUBSCRIPTION_CANCELLED, SUBSCRIPTION_SUSPENDED,
      SUBSCRIPTION_EXPIRED, PAYMENT_COMPLETED,
      'PAYMENT.CAPTURE.COMPLETED',
      'PAYMENT.CAPTURE.REFUNDED', 'PAYMENT.CAPTURE.REVERSED', 'PAYMENT.CAPTURE.DENIED',
    ]);

    if (handledEventType && handledPaymentEvents.has(handledEventType)) {
      return new Response(
        JSON.stringify({ error: 'processing_error', retryable: true }),
        { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    return new Response(
      JSON.stringify({ received: true, error: 'Processing error' }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
