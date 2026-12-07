// The build puts each public page's text into the first HTML response
// (scripts/prerender-routes.mjs). createRoot clears that markup when the app
// starts, and the page's code may still be loading. Keep a copy of the page
// body so the loading state for that same address shows it instead of a
// spinner. This is our own build output, read from the page before React runs.
let captured: { path: string; html: string } | null = null;

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

export function capturePrerenderedMain(root: HTMLElement) {
  const main = root.querySelector("#main-content");
  const html = main?.innerHTML.trim();
  if (html) captured = { path: normalize(window.location.pathname), html };
}

export function prerenderedMainFor(pathname: string) {
  return captured && captured.path === normalize(pathname) ? captured.html : null;
}
