"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import Section from "./Section";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="05 · Certifications"
      title="Verified credentials"
      subtitle="Courses and certifications I've completed along the way."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {certifications.map((c, idx) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06, duration: 0.45 }}
            className="glass rounded-xl p-5 hover:border-primary/40 transition-colors group"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary-soft border border-primary/30 text-primary-glow group-hover:bg-primary/20 transition-colors">
                <Award size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground text-sm leading-snug">
                  {c.name}
                </h3>
                <p className="text-xs text-muted mt-1">{c.issuer}</p>
                {c.credentialId && (
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] font-mono text-mute-dim">
                    <BadgeCheck size={11} className="text-emerald-400" />
                    {c.credentialId}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
