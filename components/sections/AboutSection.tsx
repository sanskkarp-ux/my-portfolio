"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { staggerContainer, fadeInUp, slideInLeft, slideInRight } from "@/lib/animations";
import SectionHeader from "@/components/ui/SectionHeader";
import { Code2, Database, Brain, Rocket } from "lucide-react";

const traits = [
  { icon: Code2, label: "Clean Code Advocate", desc: "Writing maintainable, scalable software" },
  { icon: Database, label: "Data Science Learner", desc: "Statistical modeling & ML fundamentals" },
  { icon: Brain, label: "Continuous Learner", desc: "Always curious, always building" },
  { icon: Rocket, label: "Fast Executor", desc: "From idea to production quickly" },
];

const skillBadges = [
  "Python", "TypeScript", "React", "Next.js", "Node.js",
  "SQL", "Machine Learning", "Git", "REST APIs", "System Design",
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative z-10 py-32 section-padding">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <SectionHeader
          tag="// about me"
          title="Who I Am"
          subtitle="A passionate student engineer who loves building things that matter."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text content */}
          <motion.div variants={slideInLeft} className="space-y-6">
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              Hey! I'm{" "}
              <span className="text-[var(--text-primary)] font-semibold">Sanskar Pandey</span>, a
              dual-degree student pursuing{" "}
              <span className="text-[var(--accent)]">BTech in Computer Science</span> at Graphic Era
              University while simultaneously completing a{" "}
              <span className="text-[var(--accent)]">BS in Data Science</span> from IIT Madras.
            </p>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              I thrive at the intersection of <strong className="text-[var(--text-primary)]">software engineering</strong> and{" "}
              <strong className="text-[var(--text-primary)]">data intelligence</strong> — building
              full-stack applications while applying data-driven thinking to solve real-world
              problems.
            </p>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              Currently seeking internship opportunities where I can contribute meaningfully, grow
              rapidly, and work alongside exceptional engineers.
            </p>

            {/* Skill badges */}
            <div className="flex flex-wrap gap-2 pt-4">
              {skillBadges.map((badge) => (
                <motion.span
                  key={badge}
                  whileHover={{ scale: 1.05, y: -1 }}
                  className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg glass-light dark:glass text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 border border-[var(--bg-border)] transition-colors cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right — Trait cards */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {traits.map(({ icon: Icon, label, desc }) => (
              <motion.div
                key={label}
                variants={fadeInUp}
                whileHover={{ scale: 1.04, y: -4 }}
                className="glass-light dark:glass rounded-2xl p-5 border border-[var(--bg-border)] hover:border-[var(--accent)]/30 transition-colors group cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--accent)]/20 transition-colors">
                  <Icon size={18} className="text-[var(--accent)]" />
                </div>
                <p className="font-display font-semibold text-sm text-[var(--text-primary)] mb-1">
                  {label}
                </p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
