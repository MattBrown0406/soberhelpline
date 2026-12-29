// Enable the public listing only after it is available outside a test track.
export const playLive = import.meta.env.VITE_GOOGLE_PLAY_LIVE === "true";
export const playUrl = "https://play.google.com/store/apps/details?id=com.soberhelplineapp";
export const isAndroid = () => typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
