"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  MoreHorizontal,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { personal } from "@/lib/data";

type LinkDef = { href: string; label: string; icon: LucideIcon };

// Full set — shown in the side drawer
const allLinks: LinkDef[] = [
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Code2 },
  { href: "#experience", label: "Experience", icon: Briefcase },
  { href: "#projects", label: "Projects", icon: FolderKanban },
  { href: "#certifications", label: "Certifications", icon: Award },
  { href: "#contact", label: "Contact", icon: Mail },
];

// Quick-access subset — shown directly in the bottom pill
const primaryLinks: LinkDef[] = [
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Code2 },
  { href: "#projects", label: "Projects", icon: FolderKanban },
  { href: "#contact", label: "Contact", icon: Mail },
];

/**
 * Bottom floating navbar for mobile & tablet (< lg).
 * Mirrors the desktop pill (brand + links + theme) but anchored at the
 * bottom. Overflow links and socials live in a slide-in side drawer
 * opened by the "More" button.
 */
export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="lg:hidden">
      {/* Floating bottom pill */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        className="fixed bottom-4 inset-x-0 z-50 pointer-events-none flex justify-center px-3"
      >
        <nav className="pointer-events-auto relative flex items-center gap-0.5 px-1.5 py-1.5 rounded-full glass shadow-2xl max-w-[96vw]">
          {/* Brand */}
          <a
            href="#top"
            aria-label="Top"
            className="flex items-center gap-2 pl-2 pr-2 py-1.5 rounded-full hover:bg-foreground/5 transition-colors"
          >
            <span className="relative inline-flex w-7 h-7 items-center justify-center rounded-full bg-primary text-white text-xs font-bold font-display">
              T
              <span className="absolute -inset-0.5 rounded-full bg-primary blur opacity-40 -z-10" />
            </span>
            <span className="hidden sm:inline font-display text-sm font-semibold text-foreground">
              Tejas<span className="text-primary">.</span>
            </span>
          </a>

          <div className="w-px h-5 bg-border mx-0.5" />

          {/* Primary icon links */}
          <div className="flex items-center gap-0.5">
            {primaryLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-label={l.label}
                title={l.label}
                className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-2 rounded-full text-muted hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                <l.icon size={16} />
                <span className="hidden sm:inline text-xs font-medium">{l.label}</span>
              </a>
            ))}
          </div>

          <div className="w-px h-5 bg-border mx-0.5" />

          {/* Right cluster */}
          <div className="flex items-center gap-0.5">
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              aria-label="More"
              title="More"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border bg-bg-card text-muted hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <MoreHorizontal size={16} />
            </button>
          </div>
        </nav>
      </motion.div>

      {/* Side drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="absolute right-0 top-0 bottom-0 w-[82vw] max-w-sm bg-bg-card border-l border-border flex flex-col"
              role="dialog"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="relative inline-flex w-8 h-8 items-center justify-center rounded-full bg-primary text-white text-xs font-bold font-display">
                    T
                  </span>
                  <span className="font-display font-bold text-foreground">
                    Tejas<span className="text-primary">.</span>
                  </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border text-muted hover:text-foreground"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto p-3">
                <p className="px-3 pt-2 pb-2 text-[10px] uppercase tracking-[0.18em] text-mute-dim">
                  Navigate
                </p>
                <ul className="flex flex-col gap-1">
                  {allLinks.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                    >
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-3 px-3 py-3 rounded-lg text-foreground hover:bg-bg-soft transition-colors"
                      >
                        <span className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-primary-soft border border-primary/30 text-primary-glow group-hover:bg-primary/20 transition-colors">
                          <l.icon size={16} />
                        </span>
                        <span className="text-sm font-medium">{l.label}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <p className="px-3 pt-6 pb-2 text-[10px] uppercase tracking-[0.18em] text-mute-dim">
                  Find me
                </p>
                <ul className="flex flex-col gap-1">
                  <li>
                    <a
                      href={personal.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-bg-soft transition-colors"
                    >
                      <Github size={16} />
                      <span className="text-sm">GitHub</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-bg-soft transition-colors"
                    >
                      <Linkedin size={16} />
                      <span className="text-sm">LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${personal.email}`}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-bg-soft transition-colors"
                    >
                      <Mail size={16} />
                      <span className="text-sm">Email</span>
                    </a>
                  </li>
                </ul>
              </nav>

              <a
                href="/Tejas_Rajput_Resume.pdf"
                download="Tejas_Rajput_Resume.pdf"
                onClick={() => setOpen(false)}
                className="mx-3 mb-4 inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold bg-primary text-white"
              >
                Download CV
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
