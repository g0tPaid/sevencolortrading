/** "NewPixel", owned by the Seven Color Trade Co Ltd Meta business. */
export const META_PIXEL_ID = "857731287004883";

export const PIXEL_CHOICE_KEY = "sc_fb_choice";
export const PIXEL_CHOICE_EVENT = "sc-fb-choice";
export type PixelChoice = "yes" | "no";
export type PixelMode = "on" | "off";

/** EU, EEA, UK and Switzerland need consent first, so the pixel stays off unless turned on. */
const OFF_BY_DEFAULT = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" "),
);
const OFF_BY_DEFAULT_ZONES =
  /^(?:Europe\/|Atlantic\/(?:Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(?:Nicosia|Famagusta)|Africa\/Ceuta|Arctic\/)/;

export function pixelMode(opts: {
  choice?: string | null;
  privacySignal?: boolean;
  country?: string | null;
  timeZone?: string | null;
}): PixelMode {
  if (opts.choice === "yes") return "on";
  if (opts.choice === "no" || opts.privacySignal) return "off";
  if (opts.country && OFF_BY_DEFAULT.has(opts.country)) return "off";
  // Also off when the browser's time zone is European or unknown.
  if (!opts.timeZone || OFF_BY_DEFAULT_ZONES.test(opts.timeZone)) return "off";
  return "on";
}

const SAFE_QUERY = /^(?:utm_[a-z]+|gclid|gbraid|wbraid|gad_[a-z]+|fbclid|rdt_cid)$/;

/**
 * The pixel sends the full page address to Meta, so skip pages whose address can
 * hold a tracking number, a typed message or a sign-in code.
 */
export function canTrackAddress(pathname: string, search: string): boolean {
  if (/^\/(?:track|shopify-connect|shopifyConnect)(?:\/|$)/.test(pathname)) return false;
  return [...new URLSearchParams(search).keys()].every((key) => SAFE_QUERY.test(key));
}

export function readPixelMode(): PixelMode {
  let choice: string | null = null;
  try {
    choice = window.localStorage.getItem(PIXEL_CHOICE_KEY);
  } catch {
    // Storage blocked: fall back to the visitor's region.
  }
  return pixelMode({
    choice,
    privacySignal: (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    country: /(?:^|; )sc_cc=([A-Z]{2})/.exec(document.cookie)?.[1],
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
}

export function savePixelChoice(choice: PixelChoice): void {
  try {
    window.localStorage.setItem(PIXEL_CHOICE_KEY, choice);
  } catch {
    // The choice still applies until the page is closed.
  }
  window.dispatchEvent(new CustomEvent<PixelChoice>(PIXEL_CHOICE_EVENT, { detail: choice }));
}

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Fbq;
  loaded?: boolean;
  version?: string;
  disablePushState?: boolean;
  allowDuplicatePageViews?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

/** Hold everything back while the visitor is on an excluded page or has said no. */
export function pauseMetaPixel(): void {
  const fbq = window.fbq;
  if (!fbq) return;
  // Not loaded yet: drop waiting events, or they would be sent with this page's address.
  if (!fbq.callMethod) fbq.queue = fbq.queue.filter((args) => args[0] !== "track");
  fbq("consent", "revoke");
}

/** Meta's standard loader, with its automatic button and form collection turned off. */
export function loadMetaPixel(): void {
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  // Page views are sent by us, so excluded addresses stay excluded.
  fbq.disablePushState = true;
  // Menu links change the page without a reload; without this Meta drops later page views.
  fbq.allowDuplicatePageViews = true;
  window.fbq = fbq;
  window._fbq = fbq;
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}
