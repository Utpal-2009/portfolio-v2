"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    id: "01",
    title: "Report Card Generator",
    category: "Python · CLI Tool",
    year: "2024",
    tags: ["Python", "CLI", "Automation"],
    description:
      "A Python CLI program that calculates and generates student report cards — handles multiple subjects, computes grades and averages, and produces clean formatted output.",
    accent: "#c8ff00",
    status: "Shipped",
    link: "https://github.com/Utpal-2009",
  },
  {
    id: "02",
    title: "This Portfolio",
    category: "Web · Next.js",
    year: "2025",
    tags: ["Next.js", "Framer Motion", "TypeScript"],
    description:
      "A scroll-driven cinematic portfolio with canvas image-sequence scrubbing, parallax overlays, and custom cursor — built for performance and experience.",
    accent: "#00d4ff",
    status: "Shipped",
    link: "#",
  },
  {
    id: "03",
    title: "Next Project",
    category: "In the Lab",
    year: "2025",
    tags: ["Classified", "In Progress"],
    description:
      "Currently learning and building. Something is cooking in the lab — the next release will appear here once complete.",
    accent: "#d4b3ff",
    status: "In Progress",
    link: "https://github.com/Utpal-2009",
  },
];

interface ProjectCardProps {
  project: (typeof projects)[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.025)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.06)",
        cursor: "none",
      }}
      whileHover={{ y: -6, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent}15 0%, transparent 60%)` }}
      />
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
        style={{ boxShadow: `inset 0 0 0 1px ${project.accent}30`, transition: "opacity 0.4s ease" }}
      />

      <div className="p-8 flex flex-col h-full min-h-[280px]">
        <div className="flex items-start justify-between mb-6">
          <span className="font-mono-dm text-xs tracking-widest" style={{ color: "var(--text-secondary)" }}>{project.id}</span>
          <span
            className="font-mono-dm text-[10px] px-3 py-1 rounded-full tracking-wider uppercase"
            style={{
              background: project.status === "Shipped" ? "rgba(200,255,0,0.08)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${project.status === "Shipped" ? "rgba(200,255,0,0.2)" : "rgba(255,255,255,0.08)"}`,
              color: project.status === "Shipped" ? "var(--accent)" : "var(--text-secondary)",
            }}
          >
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-4xl md:text-5xl leading-none mb-2 tracking-wide" style={{ color: "var(--text-primary)" }}>
          {project.title}
        </h3>
        <p className="font-mono-dm text-xs tracking-widest uppercase mb-4" style={{ color: project.accent }}>
          {project.category}
        </p>
        <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
          {project.description}
        </p>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-dm text-[10px] px-3 py-1 rounded-full tracking-wider uppercase"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-secondary)" }}
              >
                {tag}
              </span>
            ))}
          </div>
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-mono-dm text-xs tracking-widest uppercase"
            style={{ color: project.accent, cursor: "none" }}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
          >
            View
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="relative py-32 px-6 md:px-12 lg:px-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
            — What I&apos;ve Built
          </p>
          <h2 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none tracking-wide" style={{ color: "var(--text-primary)" }}>
            CASE
            <br />
            STUDIES
          </h2>
        </div>
        <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
          Real projects, real problems solved. Every build teaches something new.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <motion.div
        className="mt-12 flex justify-center"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <motion.a
          href="https://github.com/Utpal-2009"
          target="_blank"
          rel="noopener noreferrer"
          className="relative px-8 py-4 font-mono-dm text-sm tracking-widest uppercase overflow-hidden rounded-full inline-block"
          style={{ border: "1px solid rgba(200,255,0,0.3)", color: "var(--accent)", cursor: "none" }}
          whileHover="hover"
        >
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ background: "var(--accent)" }}
            initial={{ scaleX: 0, originX: 0 }}
            variants={{ hover: { scaleX: 1, transition: { duration: 0.3, ease: "easeInOut" } } }}
          />
          <span className="relative z-10 mix-blend-difference">GitHub →</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
