"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionHeader from "@/components/ui/SectionHeader";

const skillCategories = [
  {
    label: "Languages",
    color: "#6EE7B7",
    skills: [
      { name: "Python", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 85 },
      { name: "C++", level: 72 },
      { name: "SQL", level: 78 },
      { name: "Java", level: 65 },
    ],
  },
  {
    label: "Frameworks & Libraries",
    color: "#38bdf8",
    skills: [
      { name: "React / Next.js", level: 85 },
      { name: "Node.js / Express", level: 78 },
      { name: "Pandas / NumPy", level: 82 },
      { name: "scikit-learn", level: 75 },
      { name: "TailwindCSS", level: 90 },
      { name: "FastAPI", level: 70 },
    ],
  },
  {
    label: "Tools & Platforms",
    color: "#a78bfa",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "Docker", level: 68 },
      { name: "PostgreSQL", level: 76 },
      { name: "Firebase", level: 72 },
      { name: "VS Code", level: 95 },
      { name: "Linux / Shell", level: 74 },
    ],
  },
];

interface SkillBarProps {
  name: string;
  level: number;
  color: string;
  delay: number;
}

function SkillBar({ name, level, color, delay }: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-[var(--text-primary)]">{name}</span>
        <span className="text-xs font-mono text-[var(--text-secondary)]">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[var(--bg-border)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative z-10 py-32 section-padding">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <SectionHeader
          tag="// skills"
          title="Tech Stack"
          subtitle="Technologies and tools I work with to bring ideas to life."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="glass-light dark:glass rounded-2xl p-6 border border-[var(--bg-border)] hover:border-opacity-60 transition-all"
              style={{ borderColor: `${cat.color}20` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-2 h-6 rounded-full"
                  style={{ background: cat.color }}
                />
                <h3 className="font-display font-semibold text-[var(--text-primary)]">
                  {cat.label}
                </h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    delay={si * 0.08 + ci * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
