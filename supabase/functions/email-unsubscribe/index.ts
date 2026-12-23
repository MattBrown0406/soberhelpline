import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { emailFromUnsubscribeToken } from "../_shared/emailUnsubscribe.ts";
import { unsubscribe } from "./unsubscribe.ts";

// Unsubscribes one address from every Sober Helpline email, from the link in
// the footer of each email (page /unsubscribe, button press) or from the
// mail app's own Unsubscribe button (RFC 8058 one-click POST).
//
// Public endpoint: the encrypted token is the permission. It adds the address
// to email_suppression_list (checked before every send) and turns off weekly
// automatic Family Squares registration for that address. Nothing is deleted.
//
// GET never changes anything (mail scanners open links): it sends the person
// to the confirm page.

const SITE = "https://soberhelpline.com";
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  const url = new URL(req.url);

  if (req.method === "GET") {
    const t = url.searchParams.get("t") ?? "";
    return new Response(null, { status: 302, headers: { Location: `${SITE}/unsubscribe?t=${encodeURIComponent(t)}` } });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    // One-click from a mail app: token in the URL, form body "List-Unsubscribe=One-Click".
    // From our page: JSON body { t }.
    let token: unknown = url.searchParams.get("t");
    const type = req.headers.get("content-type") ?? "";
    if (type.includes("application/json")) {
      const body = await req.json().catch(() => null);
      token = body?.t ?? token;
    }
    const email = await emailFromUnsubscribeToken(token);
    if (!email) return json({ error: "This link is not valid." }, 400);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const result = await unsubscribe(supabase, email);
    // Counts only: no address leaves this function or reaches the logs.
    return json({ ok: true, auto_registration_stopped: result.autoRegistrationStopped });
  } catch (error: unknown) {
    console.error("email-unsubscribe error:", error instanceof Error ? error.message : "unknown");
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
});
