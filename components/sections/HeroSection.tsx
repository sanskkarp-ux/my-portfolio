"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Twitter, FileText } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const TYPING_STRINGS = [
  "Software Engineer.",
  "Full Stack Developer.",
  "Data Science Enthusiast.",
  "Open Source Contributor.",
  "Problem Solver.",
];

/** Typing effect hook — cycles through an array of strings */
function useTypingEffect(strings: string[], speed = 80, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [strIdx, setStrIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[strIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setDisplay(current.slice(0, charIdx + 1));
          if (charIdx + 1 === current.length) {
            setTimeout(() => setDeleting(true), pause);
          } else {
            setCharIdx((c) => c + 1);
          }
        } else {
          setDisplay(current.slice(0, charIdx - 1));
          if (charIdx - 1 === 0) {
            setDeleting(false);
            setStrIdx((s) => (s + 1) % strings.length);
            setCharIdx(0);
          } else {
            setCharIdx((c) => c - 1);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, strIdx, strings, speed, pause]);

  return display;
}

export default function HeroSection() {
  const typed = useTypingEffect(TYPING_STRINGS);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center section-padding pt-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="mb-8 inline-block">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light dark:glass text-sm font-mono text-[var(--accent)] border border-[var(--accent)]/20">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse-slow" />
            Available for Internships &amp; Opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={fadeInUp}
          className="font-display font-extrabold text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tighter mb-6"
        >
          <span className="block text-[var(--text-primary)]">Sanskar</span>
          <span className="block text-gradient">Pandey</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          className="text-[var(--text-secondary)] text-base sm:text-lg md:text-xl mb-4 font-medium tracking-wide"
        >
          BTech CSE · IIT Madras BS Data Science · Aspiring Software Engineer
        </motion.p>

        {/* Typing effect */}
        <motion.div
          variants={fadeInUp}
          className="h-12 flex items-center justify-center mb-10"
        >
          <span className="font-display text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--text-primary)]">
            {typed}
          </span>
          <span className="ml-1 w-0.5 h-8 bg-[var(--accent)] animate-pulse inline-block" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 rounded-2xl bg-[var(--accent)] text-[#0a0a0f] font-bold text-sm tracking-wide shadow-lg hover:shadow-[0_0_30px_var(--accent-glow)] transition-shadow"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 rounded-2xl glass-light dark:glass border border-[var(--bg-border)] text-[var(--text-primary)] font-bold text-sm tracking-wide hover:border-[var(--accent)]/40 transition-colors"
          >
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeInUp}
          className="flex items-center justify-center gap-5"
        >
          {[
            { icon: Github, href: "https://github.com/sanskkarp-ux", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/sanskar-pandey-591710380/", label: "LinkedIn" },
            { icon: Twitter, href: "https://x.com/Sanxkar", label: "Twitter" },
            { icon: FileText, href: "/resume.pdf", label: "Resume" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="group flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <Icon size={18} />
              <span className="text-xs font-mono hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                {label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-secondary)]"
      >
        <span className="text-xs font-mono tracking-widest uppercase opacity-60">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
