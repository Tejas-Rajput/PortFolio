"use client";

import { motion } from "framer-motion";
import { Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import Section from "./Section";
import { personal, education } from "@/lib/data";

const stats = [
  { icon: Briefcase, label: "Years of experience", value: "2+" },
  { icon: Code2, label: "Production systems", value: "4+" },
  { icon: Sparkles, label: "Smart SKUs searched in <5s", value: "660K+" },
  { icon: GraduationCap, label: "CGPA", value: "8.6" },
];

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About"
      title="A bit about me"
      subtitle="What I do, where I do it, and why."
    >
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-10">
        <div className="space-y-5 text-muted text-base sm:text-lg leading-relaxed">
          <p>{personal.summary}</p>
          <p>
            Currently shipping production AI systems at{" "}
            <span className="text-foreground">AutoDukan</span> in Pune — search
            engines, ERP integrations, OCR pipelines, payment platforms — the
            systems that businesses actually run on. Outside of work I&apos;m
            usually tinkering with side projects like{" "}
            <span className="text-primary-glow">Sync</span> and{" "}
            <span className="text-primary-glow">Citadel</span>.
          </p>
          <div className="pt-4 border-t border-border">
            <div className="flex items-center gap-3 text-foreground">
              <GraduationCap size={20} className="text-primary-glow" />
              <div>
                <p className="font-medium">{education.degree}</p>
                <p className="text-sm text-muted">
                  {education.school} · {education.period} · CGPA{" "}
                  <span className="text-foreground">{education.cgpa}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass rounded-xl p-4 sm:p-5 hover:border-primary/40 transition-colors"
            >
              <s.icon size={18} className="text-primary-glow mb-2 sm:mb-3" />
              <div className="font-display text-xl sm:text-2xl font-bold text-foreground">
                {s.value}
              </div>
              <div className="text-[11px] sm:text-xs text-mute-dim mt-1 leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
