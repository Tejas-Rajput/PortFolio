"use client";

import { Analytics } from "@vercel/analytics/react";
import { useEffect, useState } from "react";
import { readConsent, STORAGE_KEYS } from "@/lib/consent";

/**
 * Vercel Analytics, gated behind the user's "Analytics" consent toggle.
 * Only mounts after the user accepts the Analytics category — fully
 * consistent with the cookie banner. Locally / during dev it's a no-op
 * (Vercel only collects on deployed environments).
 */
export default function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const update = () => {
      const c = readConsent();
      setEnabled(!!c?.analytics);
    };
    update();

    // Re-evaluate when consent changes within the same tab
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.consent) update();
    };
    window.addEventListener("storage", onStorage);

    // Custom event the consent UI dispatches after saving — listen so the
    // toggle takes effect immediately without a refresh.
    const onConsentChanged = () => update();
    window.addEventListener("tr:consent-changed", onConsentChanged);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("tr:consent-changed", onConsentChanged);
    };
  }, []);

  if (!enabled) return null;
  return <Analytics />;
}
