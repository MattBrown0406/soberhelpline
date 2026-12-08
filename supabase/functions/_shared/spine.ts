// Ecosystem Spine hub: sends each lead to the shared contact hub (which syncs HubSpot and
// Mailchimp) the moment it happens. Callers: lead-magnet-signup, process-consultation-booking,
// public-register-monday-zoom.
//
// It sends directly instead of through a queue table and scheduled job (both were retired in
// July), so nothing depends on a Vault secret or a cron job. The send runs in the background
// (EdgeRuntime.waitUntil) so the visitor never waits on it, retries once on a network error or
// a 5xx, and never throws into the caller.
//
// Needs the secret HUB_INGEST_KEY (Lovable: Cloud → Secrets). HUB_INGEST_URL is optional.
// If the key is missing the hub turns the request away and records "missing key" for
// property "soberhelpline", which is how to tell from the hub's side.

export type SpineEventName =
  | "assessment_completed"
  | "session_booked"
  | "payment"
  | "contract_sent"
  | "contract_signed"
  | "cart_abandoned"
  | "lead_captured"
  | "checklist_downloaded";

export interface SpineUtm {
  source?: string | null;
  medium?: string | null;
  campaign?: string | null;
  term?: string | null;
  content?: string | null;
}

export interface SpinePayment {
  processor: string;
  amount_cents: number;
  kind: string;
}

export interface SpinePayload {
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  property: "soberhelpline";
  utm?: SpineUtm | null;
  props?: Record<string, unknown>;
  payment?: SpinePayment;
}

/** No-op: spine hub retired. Always returns true so callers treat it as success. */
const HUB_URL_DEFAULT = "https://jputymrlujnpwhsmhxnm.supabase.co/functions/v1/ingest";
const HUB_TIMEOUT_MS = 8_000;

async function postToHub(body: Record<string, unknown>): Promise<void> {
  const url = Deno.env.get("HUB_INGEST_URL") || HUB_URL_DEFAULT;
  const key = Deno.env.get("HUB_INGEST_KEY") ?? "";
  if (!key) console.error("[spine] HUB_INGEST_KEY is not set: the hub will refuse this lead");
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(HUB_TIMEOUT_MS),
      });
      if (resp.ok) return;
      const text = await resp.text().catch(() => "");
      console.error(`[spine] hub answered ${resp.status}: ${text.slice(0, 300)}`);
      if (resp.status < 500) return; // a 4xx won't change on retry
    } catch (err) {
      console.error("[spine] hub unreachable:", err instanceof Error ? err.message : err);
    }
  }
}

/**
 * Send one event to the hub. Returns true once the send is started (it finishes in the
 * background). Never throws.
 */
export async function enqueueSpineEvent(
  event_name: SpineEventName,
  payload: Omit<SpinePayload, "property"> & { property?: "soberhelpline" },
): Promise<boolean> {
  try {
    const body = {
      event: event_name,
      occurred_at: new Date().toISOString(),
      ...payload,
      property: "soberhelpline",
    };
    const job = postToHub(body).catch(() => {});
    // deno-lint-ignore no-explicit-any
    const runtime = (globalThis as any).EdgeRuntime;
    if (runtime?.waitUntil) runtime.waitUntil(job);
    else await job;
    return true;
  } catch (err) {
    console.error("[spine] send exception:", err instanceof Error ? err.message : err);
    return false;
  }
}

/** Convenience: pull utm_* fields from an arbitrary object. */
export function extractUtm(src: Record<string, any> | null | undefined): SpineUtm | null {
  if (!src) return null;
  const utm: SpineUtm = {
    source: src.utm_source ?? src.utmSource ?? null,
    medium: src.utm_medium ?? src.utmMedium ?? null,
    campaign: src.utm_campaign ?? src.utmCampaign ?? null,
    term: src.utm_term ?? src.utmTerm ?? null,
    content: src.utm_content ?? src.utmContent ?? null,
  };
  const hasAny = Object.values(utm).some((v) => v !== null && v !== undefined && v !== "");
  return hasAny ? utm : null;
}
