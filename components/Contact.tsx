"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/15 blur-[150px]" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft border border-primary/30 text-xs font-mono text-primary-glow mb-6">
            <span className="w-1 h-1 rounded-full bg-primary-glow" /> 06 · Contact
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-4 sm:mb-5 text-foreground">
            Let&apos;s build <span className="text-gradient">something</span>.
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10">
            Got a role, a project, or just want to chat about engineering? My
            inbox is always open — I&apos;ll get back to you within a day.
          </p>

          <a
            href={`mailto:${personal.email}`}
            className="group inline-flex max-w-full items-center gap-2 sm:gap-3 px-4 sm:px-7 py-3 sm:py-4 rounded-full bg-primary text-white text-xs sm:text-base font-medium glow hover:scale-[1.03] transition-transform mb-8 sm:mb-10 break-all"
          >
            <Mail size={16} className="shrink-0" />
            <span className="break-all">{personal.email}</span>
            <ArrowUpRight
              size={14}
              className="shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href={`tel:${personal.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone size={16} /> {personal.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} /> {personal.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
