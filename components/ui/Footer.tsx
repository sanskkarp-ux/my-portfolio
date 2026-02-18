"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--bg-border)] py-10 section-padding">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-[var(--text-primary)]">
            Sanskar Pandey
          </p>
          <p className="text-xs text-[var(--text-secondary)] font-mono mt-0.5">
            BTech CSE · IIT Madras BS · Aspiring SWE
          </p>
        </div>

        <div className="flex items-center gap-4 text-[var(--text-secondary)]">
          {[
            { icon: Github, href: "https://github.com/sanskkarp-ux" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/sanskar-pandey-591710380/" },
            { icon: Twitter, href: "https://x.com/Sanxkar" },
          ].map(({ icon: Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, y: -2 }}
              className="hover:text-[var(--accent)] transition-colors"
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>

        <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 font-mono">
          Built with
          <Heart size={12} className="text-rose-500 fill-rose-500" />
          &amp; Next.js
        </p>
      </div>
    </footer>
  );
}
