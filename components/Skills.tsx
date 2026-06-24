"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import Spotlight from "./Spotlight";
import { skills } from "@/lib/data";

export default function Skills() {
  const entries = Object.entries(skills);

  return (
    <Section
      id="skills"
      eyebrow="02 · Skills"
      title="My toolbox"
      subtitle="Languages, frameworks, and tools I reach for to ship real software."
    >
      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
        {entries.map(([category, items], idx) => (
          <SkillCard
            key={category}
            category={category}
            items={items}
            delay={idx * 0.06}
          />
        ))}
      </div>

      {/* Tech marquee */}
      <div className="mt-10 sm:mt-12 overflow-hidden border-y border-border py-5 sm:py-6 -mx-4 sm:-mx-6">
        <div className="flex gap-8 sm:gap-12 marquee whitespace-nowrap font-display text-2xl sm:text-3xl text-mute-dim">
          {[
            ...["Spring Boot", "Next.js", "Python", "PostgreSQL", "Docker", "Kafka", "Redis", "React", "TypeScript", "FastAPI", "Laravel", "GCP"],
            ...["Spring Boot", "Next.js", "Python", "PostgreSQL", "Docker", "Kafka", "Redis", "React", "TypeScript", "FastAPI", "Laravel", "GCP"],
          ].map((t, i) => (
            <span key={i} className="hover:text-primary-glow transition-colors">
              {t} <span className="text-primary/40">·</span>
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}

function SkillCard({
  category,
  items,
  delay,
}: {
  category: string;
  items: string[];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -3 }}
      className="h-full"
    >
      <Spotlight className="h-full rounded-xl">
        <div className="glass h-full rounded-xl p-5 sm:p-6 hover:border-primary/40 transition-colors duration-300 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-primary-glow">
              {category}
            </h3>
            <span className="text-[10px] font-mono text-mute-dim">
              {String(items.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {items.map((skill, i) => (
              <SkillPill key={skill} label={skill} index={i} />
            ))}
          </div>
        </div>
      </Spotlight>
    </motion.div>
  );
}

function SkillPill({ label, index }: { label: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.08 + index * 0.02, duration: 0.3 }}
      className="text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded-md bg-bg-soft border border-border text-muted cursor-default
                 hover:text-foreground hover:border-primary/50 hover:bg-primary-soft hover:-translate-y-px transition-all duration-200 will-change-transform"
    >
      {label}
    </motion.span>
  );
}
