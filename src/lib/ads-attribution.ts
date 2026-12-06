import { WHATSAPP_NUMBER } from "./whatsapp";

const storageKey = "sc_ads_ref_v1";
const refPattern = /^[A-Za-z0-9_-]{45,400}$/;
const lifetime = 7 * 24 * 60 * 60 * 1000;
let captured = "";
let pending: Promise<void> | null = null;

function allowedPath(path: string) {
  return !/^\/(?:c|dashboard|admin|login|api)(?:\/|$)/.test(path);
}

function trackingAllowed() {
  return typeof window !== "undefined" && allowedPath(window.location.pathname) &&
    navigator.doNotTrack !== "1" && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}

export function withAdsReference(href: string, ref: string): string {
  if (!refPattern.test(ref)) return href;
  try {
    const url = new URL(href);
    const isCompany = (url.protocol === "https:" && url.hostname === "wa.me" && url.pathname.replace(/^\//, "") === WHATSAPP_NUMBER) ||
      (url.protocol === "https:" && url.hostname === "api.whatsapp.com" && url.searchParams.get("phone") === WHATSAPP_NUMBER) ||
      (url.protocol === "whatsapp:" && url.searchParams.get("phone") === WHATSAPP_NUMBER);
    if (!isCompany) return href;
    const message = url.searchParams.get("text") ?? "";
    if (/\[SC-Ads:[A-Za-z0-9_-]+\]/.test(message)) return href;
    url.searchParams.set("text", message + "\n\n[SC-Ads:" + ref + "]");
    return url.toString();
  } catch { return href; }
}

export function captureAdsReference() {
  if (!trackingAllowed()) return;
  const gclid = new URLSearchParams(window.location.search).get("gclid");
  if (!gclid || !/^[A-Za-z0-9_-]{8,180}$/.test(gclid) || captured === gclid) return;
  captured = gclid;
  try { sessionStorage.removeItem(storageKey); } catch { return; }
  pending = fetch("/api/ads-attribution", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ gclid }), cache: "no-store" })
    .then(async response => {
      if (!response.ok) return;
      const data = await response.json() as { ref?: unknown };
      if (captured === gclid && typeof data.ref === "string" && refPattern.test(data.ref)) {
        sessionStorage.setItem(storageKey, JSON.stringify({ ref: data.ref, until: Date.now() + lifetime }));
      }
    }).catch(() => { /* attribution must never interrupt contact navigation */ });
  void pending;
}

export function attachAdsReference(anchor: HTMLAnchorElement) {
  if (!trackingAllowed()) return;
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey) ?? "null") as { ref?: string; until?: number } | null;
    if (!stored?.ref || typeof stored.until !== "number" || stored.until < Date.now()) return;
    const original = anchor.getAttribute("href");
    if (!original) return;
    const next = withAdsReference(anchor.href, stored.ref);
    if (next === anchor.href) return;
    anchor.setAttribute("href", next);
    window.setTimeout(() => { if (anchor.getAttribute("href") === next) anchor.setAttribute("href", original); }, 0);
  } catch { /* do not disrupt WhatsApp */ }
}
