import { normalizeEmail } from "../_shared/emailUnsubscribe.ts";

/** Escapes LIKE wildcards so ilike() is a case-insensitive exact match. */
const exactPattern = (value: string) => value.replace(/[\\%_]/g, "\\$&");

export async function unsubscribe(supabase: any, email: string): Promise<{ autoRegistrationStopped: number }> {
  const wanted = normalizeEmail(email);

  const { data: existing, error: findError } = await supabase
    .from("email_suppression_list").select("id, email").ilike("email", `%${exactPattern(wanted)}%`).limit(500);
  if (findError) throw findError;
  const already = ((existing ?? []) as { email: string }[]).some((row) => normalizeEmail(String(row.email)) === wanted);
  if (!already) {
    const { error: insertError } = await supabase
      .from("email_suppression_list").insert({ email: wanted, reason: "Unsubscribed with the email link" });
    // 23505: added a moment ago by another click. Anything else is a real failure.
    if (insertError && insertError.code !== "23505") throw insertError;
  }

  const { data: rows, error: rowsError } = await supabase
    .from("zoom_meeting_registrations").select("id, email")
    .ilike("email", `%${exactPattern(wanted)}%`).eq("auto_register", true);
  if (rowsError) throw rowsError;
  const ids = ((rows ?? []) as { id: string; email: string | null }[])
    .filter((row) => normalizeEmail(String(row.email ?? "")) === wanted).map((row) => row.id);
  if (ids.length === 0) return { autoRegistrationStopped: 0 };
  const { data: cleared, error: updateError } = await supabase
    .from("zoom_meeting_registrations").update({ auto_register: false }).in("id", ids).eq("auto_register", true).select("id");
  if (updateError) throw updateError;
  return { autoRegistrationStopped: (cleared ?? []).length };
}
