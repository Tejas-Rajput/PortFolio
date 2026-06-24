"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <>
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 inset-x-0 z-[55] h-[2px] bg-gradient-to-r from-primary via-primary-glow to-accent2 pointer-events-none"
        aria-hidden
      />

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden lg:flex fixed top-6 inset-x-0 z-50 pointer-events-none justify-center px-4"
      >
        <nav className="pointer-events-auto relative flex items-center gap-1 px-2 py-1.5 rounded-full glass shadow-2xl">
          <a
            href="#top"
            className="flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full hover:bg-foreground/5 transition-colors"
          >
            <span className="relative inline-flex w-7 h-7 items-center justify-center rounded-full bg-primary text-white text-xs font-bold font-display">
              T
              <span className="absolute -inset-0.5 rounded-full bg-primary blur opacity-40 -z-10" />
            </span>
            <span className="font-display text-sm font-semibold text-foreground">
              Tejas<span className="text-primary">.</span>
            </span>
          </a>

          <div className="w-px h-5 bg-border mx-1" />

          <div className="flex items-center gap-0.5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 rounded-full text-xs font-medium text-muted hover:text-foreground hover:bg-foreground/5 transition-all whitespace-nowrap"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="w-px h-5 bg-border mx-1" />

          <div className="flex items-center gap-1 pl-1 pr-1">
            <ThemeToggle />
          </div>
        </nav>
      </motion.div>
    </>
  );
}
