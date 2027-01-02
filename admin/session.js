import { read, save } from "../data.js";
export const origin = "https://aftabsheikh92.github.io/admin/";
export const email = "aftabsheikhraj92@gmail.com";
export const payload = (id, expires) =>
  origin + "#preview=" + id + "." + expires;
export async function responseCode(value) {
  // Public deterministic pairing for the demo. No secret or authorization.
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return String(new DataView(bytes).getUint32(0) % 1000000).padStart(6, "0");
}
export const isLive = (request, now = Date.now()) =>
  Boolean(request && request.until > now && request.until - now <= 60000);
export function stamp(time) {
  return new Date(time).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
export function device() {
  const ua = navigator.userAgent;
  const platform = /Android/.test(ua)
    ? "Android"
    : /iPhone|iPad/.test(ua)
      ? "iOS"
      : /Mac/.test(ua)
        ? "macOS"
        : /Win/.test(ua)
          ? "Windows"
          : /Linux/.test(ua)
            ? "Linux"
            : "Mobile";
  const browser = /Edg/.test(ua)
    ? "Edge"
    : /Firefox/.test(ua)
      ? "Firefox"
      : /Chrome/.test(ua)
        ? "Chrome"
        : /Safari/.test(ua)
          ? "Safari"
          : "Browser";
  return browser + " · " + platform;
}
export function logEvent(method, status) {
  const events = read("events", []);
  events.unshift({ method, status, time: Date.now(), device: device() });
  save("events", events.slice(0, 40));
}
export function endSession() {
  save("session", null);
  save("draft", null);
  location.replace("/admin/");
}
