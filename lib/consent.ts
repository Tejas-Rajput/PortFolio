/**
 * Lightweight, self-contained cookie consent + analytics store.
 * Mirrors the 3-category model from the reference site:
 *   - necessary  (always on, cannot be disabled)
 *   - analytics  (opt-in; enables anonymous Visitor/Session IDs)
 *   - preferences (opt-in; stores theme / language choices)
 *
 * Storage is browser-local only:
 *   localStorage:
 *     tr_consent     -> JSON {necessary, analytics, preferences, decidedAt}
 *     tr_consent_v   -> schema version
 *     tr_vid         -> anonymous visitor id (only if analytics accepted)
 *     tr_sid         -> session id (only if analytics accepted)
 *     tr_first_visit -> ISO timestamp of first visit (only if analytics accepted)
 *
 * No external service, no registration, no third-party calls.
 */

export const CONSENT_VERSION = 1;
export const STORAGE_KEYS = {
  consent: "tr_consent",
  version: "tr_consent_v",
  vid: "tr_vid",
  sid: "tr_sid",
  firstVisit: "tr_first_visit",
} as const;

export type ConsentCategories = {
  necessary: true; 
  analytics: boolean;
  preferences: boolean;
};

export type ConsentRecord = ConsentCategories & {
  decidedAt: string; 
};

export function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.consent);
    const v = localStorage.getItem(STORAGE_KEYS.version);
    if (!raw || Number(v) !== CONSENT_VERSION) return null;
    return JSON.parse(raw) as ConsentRecord;
  } catch {
    return null;
  }
}

export function writeConsent(c: Omit<ConsentCategories, "necessary"> & { necessary?: true }) {
  if (typeof window === "undefined") return;
  const record: ConsentRecord = {
    necessary: true,
    analytics: !!c.analytics,
    preferences: !!c.preferences,
    decidedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEYS.consent, JSON.stringify(record));
    localStorage.setItem(STORAGE_KEYS.version, String(CONSENT_VERSION));
    if (record.analytics) {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
    
    window.dispatchEvent(new CustomEvent("tr:consent-changed", { detail: record }));
  } catch {}
}

function randomId(len = 16) {
  const arr = new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

function enableAnalytics() {
  if (typeof window === "undefined") return;
  try {
    if (!localStorage.getItem(STORAGE_KEYS.vid)) {
      localStorage.setItem(STORAGE_KEYS.vid, randomId(8));
    }
    localStorage.setItem(STORAGE_KEYS.sid, randomId(8));
    if (!localStorage.getItem(STORAGE_KEYS.firstVisit)) {
      localStorage.setItem(STORAGE_KEYS.firstVisit, new Date().toISOString());
    }
  } catch {}
}

function disableAnalytics() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEYS.vid);
    localStorage.removeItem(STORAGE_KEYS.sid);
    localStorage.removeItem(STORAGE_KEYS.firstVisit);
  } catch {}
}


export function sendPreConsentEvent() {
  if (typeof window === "undefined") return;
  const event = {
    tier: "pre-consent",
    url: window.location.pathname,
    referrer: document.referrer || null,
    userAgent: navigator.userAgent,
    language: navigator.language,
    timestamp: new Date().toISOString(),
  };
  // eslint-disable-next-line no-console
  console.debug("[analytics] pre-consent", event);
}

/**
 * Post-consent richer event — only call after analytics consent.
 */
export function sendPostConsentEvent() {
  if (typeof window === "undefined") return;
  const consent = readConsent();
  if (!consent?.analytics) return;
  const event = {
    tier: "post-consent",
    vid: localStorage.getItem(STORAGE_KEYS.vid),
    sid: localStorage.getItem(STORAGE_KEYS.sid),
    firstVisit: localStorage.getItem(STORAGE_KEYS.firstVisit),
    url: window.location.pathname,
    referrer: document.referrer || null,
    screen: { w: window.screen.width, h: window.screen.height },
    viewport: { w: window.innerWidth, h: window.innerHeight },
    colorScheme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    timestamp: new Date().toISOString(),
  };
  // eslint-disable-next-line no-console
  console.debug("[analytics] post-consent", event);
}
