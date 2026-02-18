"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import SectionHeader from "@/components/ui/SectionHeader";

/** Dummy project data — replace with your real projects */
const PROJECTS = [
  {
    title: "DataPulse Analytics",
    description:
      "Real-time data visualization dashboard built with Next.js and Python FastAPI. Processes 100k+ data points with live charts, anomaly detection, and predictive insights.",
    tags: ["Next.js", "Python", "FastAPI", "PostgreSQL", "Chart.js"],
    gradient: "from-emerald-500/20 to-cyan-500/20",
    accent: "#6EE7B7",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: true,
  },
  {
    title: "CodeCollab — IDE",
    description:
      "A real-time collaborative code editor supporting 20+ languages with WebSocket sync, syntax highlighting, and integrated AI code suggestions.",
    tags: ["React", "Node.js", "WebSockets", "Monaco Editor", "Redis"],
    gradient: "from-blue-500/20 to-violet-500/20",
    accent: "#38bdf8",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: true,
  },
  {
    title: "SentimentAI",
    description:
      "NLP model achieving 94% accuracy on multi-class sentiment analysis. Trained on 500k tweets with BERT fine-tuning, deployed as a REST API.",
    tags: ["Python", "PyTorch", "BERT", "FastAPI", "Hugging Face"],
    gradient: "from-violet-500/20 to-pink-500/20",
    accent: "#a78bfa",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: false,
  },
  {
    title: "TaskFlow Pro",
    description:
      "Full-stack project management app with kanban boards, time tracking, team collaboration, and AI-powered task prioritization.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
    gradient: "from-orange-500/20 to-yellow-500/20",
    accent: "#fb923c",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: false,
  },
  {
    title: "CampusConnect",
    description:
      "University social platform connecting 5,000+ students for events, clubs, and study groups. Built with real-time notifications and smart recommendations.",
    tags: ["React", "Firebase", "Node.js", "Express", "Tailwind"],
    gradient: "from-rose-500/20 to-pink-500/20",
    accent: "#f43f5e",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: false,
  },
  {
    title: "StockSense ML",
    description:
      "Stock price prediction system using LSTM neural networks with 87% directional accuracy. Includes backtesting, portfolio simulation, and real-time alerts.",
    tags: ["Python", "TensorFlow", "Pandas", "Streamlit", "yfinance"],
    gradient: "from-cyan-500/20 to-teal-500/20",
    accent: "#22d3ee",
    github: "https://github.com/sanskkarp-ux",
    live: "https://example.com/",
    featured: false,
  },
];

interface ProjectCardProps {
  project: (typeof PROJECTS)[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      variants={fadeInUp}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className="group relative glass-light dark:glass rounded-2xl overflow-hidden border border-[var(--bg-border)] hover:shadow-2xl transition-shadow"
      style={{ "--card-accent": project.accent } as React.CSSProperties}
    >
      {/* Gradient header */}
      <div
        className={`h-36 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="font-mono text-8xl font-bold text-white">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>
        {/* Hover overlay with links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4"
        >
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur text-white text-sm font-semibold hover:bg-white/20 transition-colors border border-white/20"
          >
            <Github size={14} />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors"
            style={{ background: project.accent, color: "#0a0a0f" }}
          >
            <ExternalLink size={14} />
            Live
          </a>
        </motion.div>

        {project.featured && (
          <div className="absolute top-3 left-3">
            <span
              className="text-[10px] font-mono font-bold px-2 py-1 rounded-md"
              style={{ background: project.accent, color: "#0a0a0f" }}
            >
              FEATURED
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded-md border border-[var(--bg-border)] text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="relative z-10 py-32 section-padding">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <SectionHeader
          tag="// projects"
          title="What I've Built"
          subtitle="A curated selection of projects that demonstrate my engineering range."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div variants={fadeInUp} className="text-center mt-12">
          <a
            href="https://github.com/sanskkarp-ux"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors text-sm font-medium"
          >
            <Github size={16} />
            View all projects on GitHub →
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
