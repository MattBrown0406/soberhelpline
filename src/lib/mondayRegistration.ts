// Shared by the Monday meeting registration page and the sign-up inside the Monday invitation.

export const REGISTRATION_FAILED_MESSAGE = "Registration could not be completed. Please try again.";

// What to tell the visitor when the request fails. The function sends its own
// plain sentence in the response body; the error object itself only carries an
// internal sentence, which is never shown.
export async function registrationFailureMessage(err: unknown): Promise<string> {
  const context = (err as { context?: unknown } | null)?.context;
  if (typeof Response !== "undefined" && context instanceof Response) {
    try {
      const body = await context.clone().json();
      if (typeof body?.error === "string" && body.error.trim()) return body.error.trim();
    } catch {
      // No readable body: fall through to the plain sentence.
    }
  }
  return REGISTRATION_FAILED_MESSAGE;
}

/** The Monday people are registering for (YYYY-MM-DD, Pacific): today until 8 PM on a Monday, else the next one. */
export function getNextMeetingDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit",
    day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  const date = new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)));
  const day = date.getUTCDay();
  const days = day === 1 && Number(values.hour) < 20 ? 0 : (8 - day) % 7 || 7;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}
