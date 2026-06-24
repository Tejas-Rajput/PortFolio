"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  readConsent,
  sendPostConsentEvent,
  sendPreConsentEvent,
  writeConsent,
} from "@/lib/consent";

type View = "banner" | "settings" | null;

export default function CookieConsent() {
  const [view, setView] = useState<View>(null);
  const [analytics, setAnalytics] = useState(false);
  const [preferences, setPreferences] = useState(true);

  useEffect(() => {
    // Always send the minimal pre-consent event — no storage writes.
    sendPreConsentEvent();
    const existing = readConsent();
    if (!existing) {
      // tiny delay so the page renders first
      const t = setTimeout(() => setView("banner"), 600);
      return () => clearTimeout(t);
    }
    if (existing.analytics) sendPostConsentEvent();
  }, []);

  const close = () => setView(null);

  const acceptAll = () => {
    writeConsent({ analytics: true, preferences: true });
    sendPostConsentEvent();
    close();
  };
  const rejectAll = () => {
    writeConsent({ analytics: false, preferences: false });
    close();
  };
  const saveSelection = () => {
    writeConsent({ analytics, preferences });
    if (analytics) sendPostConsentEvent();
    close();
  };

  return (
    <AnimatePresence>
      {view === "banner" && (
        <motion.div
          key="banner"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-24 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-auto lg:max-w-md z-[55]"
        >
          <div className="glass rounded-2xl p-5 shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary-soft border border-primary/30 text-primary-glow shrink-0">
                <Cookie size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-foreground">
                  Cookies & privacy
                </h3>
                <p className="text-sm text-muted mt-1 leading-relaxed">
                  This site uses a small set of browser storage to remember your
                  preferences and — only with your consent — record anonymous
                  visit statistics. Nothing is sent to a third-party service.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={acceptAll}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-white hover:opacity-90 transition-opacity"
                  >
                    Accept all
                  </button>
                  <button
                    onClick={rejectAll}
                    className="px-4 py-2 rounded-full text-sm font-medium border border-border bg-bg-card hover:bg-bg-soft text-foreground transition-colors"
                  >
                    Reject all
                  </button>
                  <button
                    onClick={() => setView("settings")}
                    className="px-4 py-2 rounded-full text-sm font-medium border border-border bg-bg-card hover:border-primary/40 text-muted hover:text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    <Settings2 size={14} /> Customize
                  </button>
                </div>
              </div>
              <button
                onClick={rejectAll}
                aria-label="Dismiss"
                className="p-1 rounded-md text-mute-dim hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {view === "settings" && (
        <motion.div
          key="settings"
          className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg glass rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary-soft border border-primary/30 text-primary-glow">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Cookie preferences
                  </h3>
                  <p className="text-xs text-muted mt-0.5">
                    Choose which categories to enable. You can change this
                    anytime.
                  </p>
                </div>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                className="p-1.5 rounded-md text-mute-dim hover:text-foreground"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <CategoryRow
                title="Necessary"
                description="Required for the site to function — auth, security, and consent itself. Cannot be disabled."
                checked={true}
                disabled
              />
              <CategoryRow
                title="Analytics"
                description="Anonymous visitor & session IDs to count visits. No personal data leaves your browser."
                checked={analytics}
                onChange={setAnalytics}
              />
              <CategoryRow
                title="Preferences"
                description="Remembers small choices like theme and language for future visits."
                checked={preferences}
                onChange={setPreferences}
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-2 justify-end">
              <button
                onClick={rejectAll}
                className="px-4 py-2 rounded-full text-sm font-medium border border-border bg-bg-card hover:bg-bg-soft text-foreground transition-colors"
              >
                Reject all
              </button>
              <button
                onClick={saveSelection}
                className="px-4 py-2 rounded-full text-sm font-medium border border-border bg-bg-card hover:border-primary/40 text-foreground transition-colors"
              >
                Save selection
              </button>
              <button
                onClick={acceptAll}
                className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-white hover:opacity-90 transition-opacity"
              >
                Accept all
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CategoryRow({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-bg-soft border border-border">
      <div className="flex-1">
        <p className="font-medium text-foreground text-sm">{title}</p>
        <p className="text-xs text-muted mt-1 leading-relaxed">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        className={`relative shrink-0 mt-0.5 w-10 h-6 rounded-full transition-colors ${
          checked ? "bg-primary" : "bg-border"
        } ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-4" : ""
          }`}
        />
      </button>
    </div>
  );
}
