"use client";

import { motion } from "framer-motion";

/**
 * Sleek availability pill.
 *  - smooth linear-gradient sweep across the surface
 *  - soft outer halo that breathes
 *  - subtle border tint
 *  - pulsing dot + blinking arrow
 *
 * No conic-gradient rotation (which can look choppy on some GPUs) —
 * everything animates background-position or transform/opacity for
 * silky smooth motion.
 */
export default function StatusBadge({
  label = "Available for opportunities",
}: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative inline-flex"
    >
      {/* Outer breathing halo */}
      <motion.span
        aria-hidden
        className="absolute -inset-2 rounded-full blur-xl bg-primary/30"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.96, 1.04, 0.96] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative inline-flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full border border-primary/30 bg-bg-card/90 backdrop-blur-md text-xs overflow-hidden">
        {/* Smooth gradient sheen — animates background-position */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full opacity-60"
          style={{
            background:
              "linear-gradient(110deg, transparent 0%, transparent 35%, rgba(239,26,45,0.18) 50%, transparent 65%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPositionX: ["200%", "-100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Dot — layered ping */}
        <span className="relative inline-flex items-center justify-center w-2.5 h-2.5 shrink-0">
          <motion.span
            className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/70"
            animate={{ scale: [1, 2.3, 1], opacity: [0.55, 0, 0.55] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        </span>

        <span className="relative font-medium tracking-wide text-foreground/90">
          {label}
        </span>

        {/* Trailing chevron */}
        <motion.span
          aria-hidden
          className="relative text-primary-glow font-bold"
          animate={{ x: [0, 3, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          →
        </motion.span>
      </div>
    </motion.div>
  );
}
