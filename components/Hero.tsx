"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { personal } from "@/lib/data";
import StatusBadge from "./StatusBadge";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[88vh] lg:min-h-screen flex items-center pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-12 items-center"
        >
          <div>
            <motion.div variants={item} className="mb-6">
              <StatusBadge />
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">{personal.name}</span>
              <br />
              <span className="text-muted text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium">
                I build things for the web.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 sm:mt-6 max-w-xl text-base sm:text-lg text-muted leading-relaxed"
            >
              {personal.tagline}. Full-stack engineer specializing in{" "}
              <span className="text-primary-glow">AI-powered systems</span>,
              backend architecture, and production-grade web applications.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-primary text-white text-sm sm:text-base font-medium glow hover:scale-[1.03] transition-transform"
              >
                View my work
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="/Tejas_Rajput_Resume.pdf"
                download="Tejas_Rajput_Resume.pdf"
                className="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-border bg-bg-card hover:border-primary/40 hover:bg-bg-soft transition-colors text-foreground text-sm sm:text-base font-medium"
              >
                <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-full text-muted hover:text-foreground text-sm sm:text-base font-medium transition-colors"
              >
                Get in touch →
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-5 text-muted"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-foreground transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-foreground transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="hover:text-foreground transition-colors"
              >
                <Mail size={20} />
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm">
                <MapPin size={14} /> {personal.location}
              </span>
            </motion.div>
          </div>

          <motion.div variants={item} className="hidden lg:block">
            <CodeCard />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <motion.div
      animate={{ y: [-10, 10] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut"
      }}
      className="relative"
    >
      <div 
          className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary via-accent2 to-accent3 opacity-30 blur-xl will-change-transform"
       />
      <div className="relative glass rounded-2xl p-6 font-mono text-sm shadow-2xl">
        <div className="flex items-center gap-1.5 mb-4">
          <span className="w-3 h-3 rounded-full bg-red-400/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-xs text-mute-dim">tejas.ts</span>
        </div>
        <pre className="text-muted leading-relaxed">
{`const tejas = {
  role: `}<span className="text-primary-glow">{`"Software Engineer"`}</span>{`,
  stack: [`}<span className="text-emerald-300">{`"Next.js"`}</span>{`, `}<span className="text-emerald-300">{`"Spring"`}</span>{`, `}<span className="text-emerald-300">{`"Python"`}</span>{`,
          `}<span className="text-emerald-300">{`"PostgreSQL"`}</span>{`, `}<span className="text-emerald-300">{`"MongoDB"`}</span>{`, `}<span className="text-emerald-300">{`"AI"`}</span>{`],
  focus: `}<span className="text-amber-300">{`"production systems"`}</span>{`,
  shipping: `}<span className="text-primary">{`true`}</span>{`,
};`}
        </pre>
      </div>
    </motion.div>
  );
}
