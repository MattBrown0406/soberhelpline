const NOINDEX_ROUTES = new Set([
  "/auth",
  "/sso",
  "/provider-application",
  "/provider-info",
  "/consultation-provider-dashboard",
  "/join-meeting",
  "/family-squares-kiosk",
  "/coaching-checkout",
  "/coaching-onboarding",
  "/onboarding-quiz",
  "/subscription/success",
  "/subscription/cancel",
  "/stop-weekly-registration",
  "/member-billing",
  "/membership/billing",
  "/cancel-membership",
  "/cancel",
  "/family-education",
  "/family-education/tracks",
  "/family-forum",
  "/family-webinars",
  "/survey",
  "/zoom-recordings",
  "/member-home",
  "/workbook",
  "/member-qa",
  "/communication-guide",
  // Universal links into the iOS app (pages/AppLinkFallback).
  "/app",
]);

const NOINDEX_PREFIXES = ["/admin/", "/family-forum/", "/poll/", "/app/", "/workbook/"];

const normalizeRoutePath = (pathname: string) => {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
};

export function isNoIndexRoute(pathname: string): boolean {
  const normalized = normalizeRoutePath(pathname);
  return normalized === "/admin"
    || NOINDEX_ROUTES.has(normalized)
    || NOINDEX_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}
