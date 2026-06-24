"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Section from "./Section";
import Spotlight from "./Spotlight";
import { projects, personal } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04 · Projects"
      title="Things I've built"
      subtitle="Side projects where I get to play with the stack I love."
    >
      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        {projects.map((p, idx) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: idx * 0.12, ease: EASE }}
            whileHover={{ y: -4, transition: { duration: 0.25, ease: "easeOut" } }}
            className="h-full"
          >
            <Spotlight className="h-full rounded-2xl">
              <article className="group relative glass rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-colors duration-300 h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-primary opacity-[0.08] group-hover:opacity-20 blur-3xl transition-opacity duration-700 pointer-events-none" />

                <div className="relative p-5 sm:p-6 md:p-7 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                        {p.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-primary-glow font-mono mt-1 break-words">
                        {p.subtitle}
                      </p>
                    </div>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 p-2 rounded-full text-muted hover:text-foreground hover:bg-bg-card transition-colors"
                      aria-label={`${p.name} on GitHub`}
                    >
                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>

                  <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                    {p.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {p.highlights.map((h, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.12 + 0.3 + i * 0.05, duration: 0.4, ease: EASE }}
                        className="flex gap-2.5 text-sm text-muted"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary-glow shrink-0" />
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-border">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-bg-soft border border-border text-muted hover:text-foreground hover:border-primary/40 transition-colors duration-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Spotlight>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-bg-card hover:border-primary/40 transition-colors text-muted hover:text-foreground"
        >
          <Github size={16} /> See more on GitHub
          <ArrowUpRight size={14} />
        </a>
      </div>
    </Section>
  );
}
