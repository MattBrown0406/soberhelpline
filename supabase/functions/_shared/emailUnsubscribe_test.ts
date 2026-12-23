import { assert, assertEquals, assertStringIncludes } from "https://deno.land/std@0.190.0/testing/asserts.ts";

Deno.env.set("FOLLOWUP_AUTOMATION_SECRET", "test-secret-for-unsubscribe");
Deno.env.set("SUPABASE_URL", "https://example.supabase.co");
Deno.env.set("SUPABASE_SERVICE_ROLE_KEY", "test");

const mod = await import("./emailUnsubscribe.ts");
const { addUnsubscribe } = await import("./suppression.ts");
const { unsubscribe } = await import("../email-unsubscribe/unsubscribe.ts");

Deno.test("token round-trips the normalized address and hides it", async () => {
  const token = (await mod.unsubscribeToken("  Person@Example.com "))!;
  assert(!token.toLowerCase().includes("person"));
  assertEquals(await mod.emailFromUnsubscribeToken(token), "person@example.com");
});

Deno.test("edited or foreign tokens are refused", async () => {
  const token = (await mod.unsubscribeToken("person@example.com"))!;
  const flipped = token.slice(0, 20) + (token[20] === "A" ? "B" : "A") + token.slice(21);
  assertEquals(await mod.emailFromUnsubscribeToken(flipped), null);
  assertEquals(await mod.emailFromUnsubscribeToken("not a token"), null);
  assertEquals(await mod.emailFromUnsubscribeToken(undefined), null);
  Deno.env.set("FOLLOWUP_AUTOMATION_SECRET", "another-secret");
  assertEquals(await mod.emailFromUnsubscribeToken(token), null);
  Deno.env.set("FOLLOWUP_AUTOMATION_SECRET", "test-secret-for-unsubscribe");
});

Deno.test("footer goes before </body>, once", () => {
  const part = mod.withFooter({ type: "text/html", value: "<html><body><p>Hi</p></body></html>" });
  assertStringIncludes(String(part.value), `${mod.UNSUBSCRIBE_FOOTER_HTML}</body>`);
  assertEquals(mod.withFooter(part), part);
  const bare = mod.withFooter({ type: "text/html", value: "<p>Hi</p>" });
  assert(String(bare.value).endsWith(mod.UNSUBSCRIBE_FOOTER_HTML));
});

Deno.test("one outside recipient gets a personal link and one-click headers", async () => {
  const payload: any = {
    personalizations: [{ to: [{ email: "family@example.com" }] }],
    content: [{ type: "text/html", value: "<body>x</body>" }],
  };
  await addUnsubscribe(payload);
  const p = payload.personalizations[0];
  const link = p.substitutions[mod.UNSUBSCRIBE_TAG];
  assert(link.startsWith("https://soberhelpline.com/unsubscribe?t="));
  assertEquals(await mod.emailFromUnsubscribeToken(new URL(link).searchParams.get("t")), "family@example.com");
  assertStringIncludes(p.headers["List-Unsubscribe"], "https://example.supabase.co/functions/v1/email-unsubscribe?t=");
  assertStringIncludes(p.headers["List-Unsubscribe"], "mailto:");
  assertEquals(p.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  assertStringIncludes(payload.content[0].value, mod.UNSUBSCRIBE_TAG);
});

Deno.test("staff-only emails are left alone", async () => {
  const payload: any = {
    personalizations: [{ to: [{ email: "matt@soberhelpline.com" }] }],
    content: [{ type: "text/html", value: "<body>report</body>" }],
  };
  await addUnsubscribe(payload);
  assertEquals(payload.content[0].value, "<body>report</body>");
  assertEquals(payload.personalizations[0].headers, undefined);
});

Deno.test("shared personalization falls back to reply-by-email; staff copy still fills the tag", async () => {
  const payload: any = {
    personalizations: [
      { to: [{ email: "a@example.com" }, { email: "b@example.com" }] },
      { to: [{ email: "matt@soberhelpline.com" }] },
    ],
    content: [{ type: "text/html", value: "<p>x</p>" }],
  };
  await addUnsubscribe(payload);
  assertEquals(payload.personalizations[0].substitutions[mod.UNSUBSCRIBE_TAG], mod.UNSUBSCRIBE_MAILTO);
  assertEquals(payload.personalizations[0].headers["List-Unsubscribe-Post"], undefined);
  assertEquals(payload.personalizations[1].substitutions[mod.UNSUBSCRIBE_TAG], mod.UNSUBSCRIBE_MAILTO);
  assertEquals(payload.personalizations[1].headers, undefined);
});

function fakeDb(suppressed: string[], registrations: { id: string; email: string; auto_register: boolean }[]) {
  const inserted: any[] = [];
  const updated: string[] = [];
  const from = (table: string) => {
    const state: any = { table, filters: [] as any[] };
    const q: any = {
      select: () => q, limit: () => q, order: () => q,
      ilike: (_c: string, pattern: string) => { state.pattern = pattern; return q; },
      eq: (c: string, v: unknown) => { state.filters.push([c, v]); return q; },
      in: (_c: string, ids: string[]) => { state.ids = ids; return q; },
      insert: (row: any) => { inserted.push(row); return Promise.resolve({ error: null }); },
      update: () => { state.update = true; return q; },
      then: (resolve: any) => {
        if (table === "email_suppression_list") return resolve({ data: suppressed.map((email, i) => ({ id: String(i), email })), error: null });
        if (state.update) {
          const hit = registrations.filter((r) => state.ids.includes(r.id) && r.auto_register);
          hit.forEach((r) => { r.auto_register = false; updated.push(r.id); });
          return resolve({ data: hit.map((r) => ({ id: r.id })), error: null });
        }
        return resolve({ data: registrations.filter((r) => r.auto_register), error: null });
      },
    };
    return q;
  };
  return { db: { from }, inserted, updated };
}

Deno.test("unsubscribe adds the address once and stops weekly registration for that address only", async () => {
  const regs = [
    { id: "1", email: " Family@Example.com", auto_register: true },
    { id: "2", email: "other-family@example.com", auto_register: true },
  ];
  const { db, inserted, updated } = fakeDb([], regs);
  const result = await unsubscribe(db, "family@example.com");
  assertEquals(inserted, [{ email: "family@example.com", reason: "Unsubscribed with the email link" }]);
  assertEquals(updated, ["1"]);
  assertEquals(result.autoRegistrationStopped, 1);

  const again = fakeDb(["FAMILY@example.com "], regs);
  await unsubscribe(again.db, "family@example.com");
  assertEquals(again.inserted, []);
});
