"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
}

/** Reusable animated section header */
export default function SectionHeader({ tag, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="text-center mb-16">
      <motion.p
        variants={fadeInUp}
        className="text-xs font-mono tracking-[0.3em] uppercase text-[var(--accent)] mb-4"
      >
        {tag}
      </motion.p>
      <motion.h2
        variants={fadeInUp}
        className="font-display font-bold text-4xl md:text-5xl text-[var(--text-primary)] mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className="text-[var(--text-secondary)] max-w-xl mx-auto text-base leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
