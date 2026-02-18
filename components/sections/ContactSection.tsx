"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, Github, Linkedin, Twitter, CheckCircle } from "lucide-react";
import { staggerContainer, fadeInUp, slideInLeft, slideInRight } from "@/lib/animations";
import SectionHeader from "@/components/ui/SectionHeader";

const SOCIALS = [
  {
    icon: Github,
    label: "GitHub",
    handle: "@sanskkarp-ux",
    href: "https://github.com/sanskkarp-ux",
    color: "#e2e8f0",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "in/sanskar-pandey",
    href: "https://www.linkedin.com/in/sanskar-pandey-591710380/",
    color: "#38bdf8",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    handle: "@Sanxkar",
    href: "https://x.com/Sanxkar",
    color: "#6EE7B7",
  },
  {
    icon: Mail,
    label: "Email",
    handle: "sanskkarp@gmail.com",
    href: "mailto:sanskkarp@gmail.com",
    color: "#a78bfa",
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" ref={ref} className="relative z-10 py-32 section-padding">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <SectionHeader
          tag="// contact"
          title="Let's Work Together"
          subtitle="Open to internships, collaborations, and exciting projects. Let's talk."
        />

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — CTA & Socials */}
          <motion.div variants={slideInLeft} className="space-y-8">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                Available for Opportunities
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                I'm actively looking for internship and entry-level software engineering roles. If
                you're building something interesting or have an opening, I'd love to connect.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Response time: usually within 24 hours.
              </p>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {SOCIALS.map(({ icon: Icon, label, handle, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 6, scale: 1.01 }}
                  className="flex items-center gap-4 p-4 rounded-2xl glass-light dark:glass border border-[var(--bg-border)] hover:border-[var(--accent)]/30 transition-colors group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{ background: `${color}15` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{label}</p>
                    <p className="text-xs text-[var(--text-secondary)] font-mono">{handle}</p>
                  </div>
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-[var(--text-secondary)]">
                    →
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div variants={slideInRight}>
            <div className="glass-light dark:glass rounded-2xl p-8 border border-[var(--bg-border)]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <CheckCircle size={48} className="text-[var(--accent)]" />
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    Message Sent!
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Thanks for reaching out. I'll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[var(--text-secondary)]">
                        Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--bg-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/40 text-sm focus:outline-none focus:border-[var(--accent)]/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-[var(--text-secondary)]">
                        Email
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--bg-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/40 text-sm focus:outline-none focus:border-[var(--accent)]/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[var(--text-secondary)]">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Internship Opportunity / Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--bg-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/40 text-sm focus:outline-none focus:border-[var(--accent)]/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-[var(--text-secondary)]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about the opportunity or project..."
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--bg-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/40 text-sm focus:outline-none focus:border-[var(--accent)]/50 transition-colors resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { scale: 1.02 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    className="w-full py-3.5 rounded-xl bg-[var(--accent)] text-[#0a0a0f] font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-70 transition-opacity hover:shadow-[0_0_30px_var(--accent-glow)]"
                  >
                    {loading ? (
                      <span className="animate-spin rounded-full w-4 h-4 border-2 border-[#0a0a0f] border-t-transparent" />
                    ) : (
                      <Send size={15} />
                    )}
                    {loading ? "Sending..." : "Send Message"}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
