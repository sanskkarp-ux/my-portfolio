"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionHeader from "@/components/ui/SectionHeader";

const EDUCATION = [
  {
    degree: "BTech — Computer Science & Engineering",
    institution: "Graphic Era University",
    location: "Dehradun, Uttarakhand",
    period: "2022 — 2026",
    status: "Ongoing",
    description:
      "Core curriculum covering Data Structures, Algorithms, Operating Systems, Database Management, Computer Networks, and Software Engineering. Active in coding clubs and hackathons.",
    highlights: ["DSA & Algorithms", "DBMS", "Computer Networks", "OS", "Software Engineering"],
    color: "#6EE7B7",
    gpa: "8.6 / 10",
  },
  {
    degree: "BS — Data Science & Applications",
    institution: "IIT Madras (Online)",
    location: "Chennai, Tamil Nadu",
    period: "2023 — 2027",
    status: "Ongoing",
    description:
      "Rigorous program from India's top technical institution covering Statistics, Machine Learning, Deep Learning, Business Analytics, and programming for data-intensive applications.",
    highlights: ["Machine Learning", "Statistics", "Deep Learning", "Business Analytics", "Python"],
    color: "#38bdf8",
    gpa: "7.9 / 10",
  },
];

export default function EducationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" ref={ref} className="relative z-10 py-32 section-padding">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-4xl mx-auto"
      >
        <SectionHeader
          tag="// education"
          title="Academic Journey"
          subtitle="Dual-degree pursuit combining theoretical depth with practical expertise."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#6EE7B7]/40 via-[#38bdf8]/40 to-transparent hidden md:block" />

          <div className="space-y-8">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.degree}
                variants={fadeInUp}
                whileHover={{ x: 4 }}
                className="md:pl-20 relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-8 w-4 h-4 rounded-full border-2 hidden md:flex items-center justify-center -translate-x-1/2"
                  style={{ borderColor: edu.color, background: "var(--bg)" }}
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: edu.color }}
                  />
                </div>

                <div
                  className="glass-light dark:glass rounded-2xl p-7 border hover:shadow-xl transition-all"
                  style={{ borderColor: `${edu.color}30` }}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                    <div className="flex items-start gap-4">
                      <div
                        className="p-2.5 rounded-xl flex-shrink-0"
                        style={{ background: `${edu.color}15` }}
                      >
                        <GraduationCap size={20} style={{ color: edu.color }} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg text-[var(--text-primary)] leading-tight">
                          {edu.degree}
                        </h3>
                        <p className="font-semibold text-sm mt-0.5" style={{ color: edu.color }}>
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    {/* Status badge */}
                    <span
                      className="self-start text-xs font-mono font-bold px-2.5 py-1 rounded-lg flex-shrink-0"
                      style={{ background: `${edu.color}20`, color: edu.color }}
                    >
                      {edu.status}
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-4 text-xs text-[var(--text-secondary)]">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Award size={12} />
                      GPA: {edu.gpa}
                    </span>
                  </div>

                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg"
                        style={{ background: `${edu.color}12`, color: edu.color }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
