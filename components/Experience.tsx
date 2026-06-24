"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, Sparkles } from "lucide-react";
import { useRef } from "react";
import Section from "./Section";
import Spotlight from "./Spotlight";
import { experience } from "@/lib/data";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section
      id="experience"
      eyebrow="03 · Experience"
      title="Where I've worked"
      subtitle="Roles, responsibilities, and the systems I shipped."
    >
      <div ref={containerRef} className="relative">
        <div className="absolute left-4 md:left-8 top-2 bottom-2 w-px">
          <div className="absolute inset-0 bg-border" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute inset-0 bg-gradient-to-b from-primary via-primary-glow to-transparent"
          />
        </div>

        <div className="space-y-7 sm:space-y-10 lg:space-y-12">
          {experience.map((exp, idx) => (
            <ExperienceCard key={`${exp.role}-${idx}`} exp={exp} idx={idx} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function ExperienceCard({
  exp,
  idx,
}: {
  exp: (typeof experience)[number];
  idx: number;
}) {
  const initials = exp.companyShort
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
      className="relative pl-12 sm:pl-16 md:pl-24"
    >
      <div className="absolute left-4 md:left-8 top-6 sm:top-7 -translate-x-1/2 z-10">
        <div className="relative">
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: idx * 0.08 + 0.2 }}
            className="block w-4 h-4 rounded-full bg-primary ring-4 ring-bg shadow-[0_0_18px_rgba(239,26,45,0.55)]"
          />
          {exp.current && (
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
          )}
        </div>
      </div>

      <Spotlight className="rounded-2xl">
        <div className="relative glass rounded-2xl overflow-hidden border-transparent hover:border-primary/40 transition-colors duration-300">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <div className="p-4 sm:p-6 md:p-7">
            <div className="flex flex-wrap items-start gap-3 sm:gap-5 mb-5">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-xl bg-primary/30 blur-lg" />
                <div className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-primary to-accent2 flex items-center justify-center font-display font-bold text-white text-sm sm:text-lg shadow-lg">
                  {initials}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                  {exp.current && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Current
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5 text-foreground/90">
                    <Briefcase size={13} className="text-primary-glow" />
                    {exp.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} /> {exp.location}
                  </span>
                </div>
              </div>

              <span className="font-mono text-[11px] px-3 py-1.5 rounded-full bg-primary-soft border border-primary/30 text-primary-glow whitespace-nowrap">
                {exp.period}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5 sm:mb-6">
              {exp.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 + 0.25 + i * 0.06, duration: 0.4 }}
                  className="rounded-lg p-2.5 sm:p-3 bg-bg-soft/70 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="font-display text-base sm:text-lg font-bold text-foreground leading-none">
                    {m.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-mute-dim mt-1 sm:mt-1.5 leading-tight">
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={13} className="text-primary-glow" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-mute-dim">
                What I shipped
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <ul className="space-y-2.5">
              {exp.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 + 0.4 + i * 0.05, duration: 0.4 }}
                  className="group/li flex gap-2.5 sm:gap-3 text-[13px] sm:text-sm md:text-[15px] text-muted leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary-glow shrink-0 transition-all group-hover/li:scale-150 group-hover/li:bg-primary" />
                  <span className="group-hover/li:text-foreground transition-colors">{h}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-mute-dim mr-1">Stack</span>
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-soft border border-border text-muted hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Spotlight>
    </motion.div>
  );
}
