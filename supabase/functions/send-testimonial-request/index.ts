import "../_shared/suppression.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// One-time admin send: asks Family Squares registrants from the last 3 months
// for a testimonial. Exactly one email per normalized address; a site_settings
// marker blocks any second run.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const MARKER = "testimonial_request_2026_12_sent";
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const esc = (t: string) => t.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]!));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const token = (req.headers.get("Authorization") ?? "").replace("Bearer ", "");
  const { data: u } = await sb.auth.getUser(token);
  if (!u?.user) return json({ error: "Unauthorized" }, 401);
  const { data: isAdmin } = await sb.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
  if (!isAdmin) return json({ error: "Forbidden" }, 403);

  const { data: done } = await sb.from("site_settings").select("key").eq("key", MARKER).maybeSingle();
  if (done) return json({ error: "Already sent" }, 409);
  const { error: mErr } = await sb.from("site_settings").insert({ key: MARKER, value: new Date().toISOString(), is_public: false });
  if (mErr) return json({ error: "Could not claim send" }, 409);

  const since = new Date(Date.now() - 92 * 864e5).toISOString();
  const rows: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from("zoom_meeting_registrations").select("email, first_name, created_at")
      .gte("created_at", since).order("created_at", { ascending: false }).range(from, from + 999);
    if (error) return json({ error: error.message }, 500);
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const people = new Map<string, string>();
  for (const r of rows) {
    const e = (r.email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || people.has(e)) continue;
    people.set(e, (r.first_name ?? "").trim());
  }
  let sent = 0, failed = 0, skipped = 0;
  for (const [email, name] of people) {
    const { data: blocked } = await sb.rpc("is_email_meeting_blocked", { _email: email });
    if (blocked) { skipped++; continue; }
    const html = `<div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;color:#1f2937;">
<p>Hi ${esc(name || "there")},</p>
<p>Thank you for being part of "The Family Squares." If our Monday meetings have helped you or your family, would you take two minutes to leave a short review? Your words help other families find support.</p>
<p style="text-align:center;margin:28px 0;"><a href="https://soberhelpline.com/testimonials" style="display:inline-block;padding:14px 32px;background:#2563eb;color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">Write Your Review</a></p>
<p>With gratitude,<br/>Matt Brown<br/>Sober Helpline<br/>(458) 298-8008</p></div>`;
    try {
      const r = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: { Authorization: `Bearer ${Deno.env.get("SENDGRID_API_KEY")}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          tracking_settings: { subscription_tracking: { enable: true } },
          personalizations: [{ to: [{ email }] }],
          from: { email: "matt@soberhelpline.com", name: "Matt Brown | Sober Helpline" },
          subject: "Would you share your Family Squares experience?",
          content: [{ type: "text/html", value: html }],
        }),
      });
      if (r.ok) sent++; else { failed++; console.error("send failed", r.status); }
    } catch (e) { const m = String(e); if (/suppress/i.test(m)) skipped++; else { failed++; console.error(m); } }
  }
  return json({ unique: people.size, sent, failed, skipped });
});
