// The unsubscribe link added to every email the site sends through SendGrid.
//
// The link carries the address encrypted (AES-GCM) with a key made from a
// server secret, so the address never appears in a URL or a log, and nobody
// can unsubscribe someone else by editing a link. Unsubscribing adds the
// address to email_suppression_list, which _shared/suppression.ts checks
// before every send.

const PURPOSE = "email-unsubscribe:v1";
const SITE = "https://soberhelpline.com";

/** Recipients at these domains are the site's own staff (owner reports, notices): no footer. */
export const INTERNAL_DOMAINS = ["soberhelpline.com", "freedominterventions.com"];

/** Where a person can write if a link ever fails. Not personal: the site's public address. */
export const UNSUBSCRIBE_MAILTO = "mailto:matt@soberhelpline.com?subject=Unsubscribe";

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export function isInternalAddress(email: string): boolean {
  const domain = normalizeEmail(email).split("@").pop() ?? "";
  return INTERNAL_DOMAINS.includes(domain);
}

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function fromB64url(text: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return null;
  try {
    const padded = text.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((text.length + 3) % 4);
    return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

async function key(): Promise<CryptoKey | null> {
  const secret = Deno.env.get("FOLLOWUP_AUTOMATION_SECRET");
  if (!secret) return null;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${PURPOSE}:${secret}`));
  return crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}

/** An opaque token for one address, or null when no secret is configured. */
export async function unsubscribeToken(email: string): Promise<string | null> {
  const k = await key();
  const address = normalizeEmail(email);
  if (!k || !address.includes("@")) return null;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(address)));
  const out = new Uint8Array(iv.length + sealed.length);
  out.set(iv);
  out.set(sealed, iv.length);
  return b64url(out);
}

/** The address a token was made for, or null if the token is not one this server made. */
export async function emailFromUnsubscribeToken(token: unknown): Promise<string | null> {
  if (typeof token !== "string" || token.length < 40 || token.length > 600) return null;
  const bytes = fromB64url(token);
  const k = await key();
  if (!bytes || bytes.length < 29 || !k) return null;
  try {
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes.slice(0, 12) }, k, bytes.slice(12));
    const address = new TextDecoder().decode(plain);
    return address.includes("@") ? address : null;
  } catch {
    return null;
  }
}

/** The page link (shows a confirm button) and the one-click link (RFC 8058 POST) for an address. */
export async function unsubscribeLinks(email: string): Promise<{ page: string; oneClick: string } | null> {
  const token = await unsubscribeToken(email);
  const base = Deno.env.get("SUPABASE_URL");
  if (!token || !base) return null;
  return {
    page: `${SITE}/unsubscribe?t=${token}`,
    oneClick: `${base.replace(/\/$/, "")}/functions/v1/email-unsubscribe?t=${token}`,
  };
}

export const UNSUBSCRIBE_TAG = "-shl_unsubscribe_url-";

/** The footer added to the bottom of each HTML email. The link is filled in per recipient. */
export const UNSUBSCRIBE_FOOTER_HTML =
  `<div style="margin:24px auto 8px;max-width:600px;padding:12px 16px;border-top:1px solid #e5e7eb;` +
  `font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#6b7280;text-align:center;">` +
  `You are getting this email from Sober Helpline. ` +
  `<a href="${UNSUBSCRIBE_TAG}" clicktracking="off" style="color:#6b7280;text-decoration:underline;">Unsubscribe from all Sober Helpline emails</a>` +
  `</div>`;

export const UNSUBSCRIBE_FOOTER_TEXT = `\n\n---\nUnsubscribe from all Sober Helpline emails: ${UNSUBSCRIBE_TAG}\n`;

/** Adds the footer to one content part (once). */
export function withFooter(part: { type?: unknown; value?: unknown }) {
  if (typeof part?.value !== "string" || part.value.includes(UNSUBSCRIBE_TAG)) return part;
  if (part.type === "text/html") {
    const value = /<\/body>/i.test(part.value)
      ? part.value.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${UNSUBSCRIBE_FOOTER_HTML}</body>`)
      : part.value + UNSUBSCRIBE_FOOTER_HTML;
    return { ...part, value };
  }
  if (part.type === "text/plain") return { ...part, value: part.value + UNSUBSCRIBE_FOOTER_TEXT };
  return part;
}
