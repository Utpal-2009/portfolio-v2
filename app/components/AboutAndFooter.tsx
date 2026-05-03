"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  { label: "HTML & CSS", level: 72, note: "Responsive layouts, Flexbox, Grid" },
  { label: "JavaScript", level: 55, note: "DOM, events, interactivity" },
  { label: "Python", level: 60, note: "Scripting, automation" },
  { label: "Web Development", level: 65, note: "Full-stack journey" },
  { label: "Android Dev", level: 35, note: "Exploring mobile fundamentals" },
  { label: "Problem Solving", level: 80, note: "Logical step-by-step thinking" },
];

const goals = [
  "Build a career in Information Technology",
  "Launch my own technology-based company",
  "Become a full-stack developer",
  "Ship real products that help real people",
];

const stats = [
  { value: "5+", label: "Technologies" },
  { value: "∞", label: "Curiosity" },
  { value: "01", label: "Dream: Own Co." },
  { value: "24/7", label: "Learning Mode" },
];

export default function AboutAndFooter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const goalsRef = useRef<HTMLDivElement>(null);
  const goalsInView = useInView(goalsRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* About */}
      <section
        id="about"
        ref={ref}
        className="relative py-32 px-6 md:px-12 lg:px-20 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-16"
          >
            <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
              — Who I Am
            </p>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-wide" style={{ color: "var(--text-primary)" }}>
              UTPAL
              <br />
              <span style={{ color: "var(--accent)" }}>TANK</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="space-y-4 text-base leading-relaxed mb-8" style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
                <p>
                  Hey! I&apos;m a <span style={{ color: "var(--text-primary)" }}>Diploma IT Engineering student</span> from Surat, Gujarat, India. I build things with code — web interfaces, Python scripts, anything that solves a real problem.
                </p>
                <p>
                  I believe the best code is written with purpose. Every project teaches me something new, and I embrace breaking things just to understand how to build them back better.
                </p>
                <p>
                  My future goal is to launch my own <span style={{ color: "var(--accent)" }}>technology-based company</span> — and every single line of code I write today is a step toward that vision.
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {["Surat, Gujarat 🇮🇳", "IT Engineering", "Future Founder", "Open to Work"].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-dm text-xs px-3 py-1.5 rounded-full tracking-wider"
                    style={{
                      background: "rgba(200,255,0,0.06)",
                      border: "1px solid rgba(200,255,0,0.15)",
                      color: "var(--accent)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mt-10 pt-10 border-t" style={{ borderColor: "var(--border)" }}>
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                  >
                    <div className="font-display text-3xl leading-none mb-1" style={{ color: "var(--accent)" }}>
                      {s.value}
                    </div>
                    <div className="font-mono-dm text-[10px] tracking-wider uppercase" style={{ color: "var(--text-secondary)" }}>
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-8" style={{ color: "var(--text-secondary)" }}>
                Skills & Stack
              </p>
              <div className="space-y-7">
                {skills.map((skill, i) => (
                  <div key={skill.label}>
                    <div className="flex justify-between mb-1.5">
                      <div>
                        <span className="font-mono-dm text-sm" style={{ color: "var(--text-primary)" }}>{skill.label}</span>
                        <span className="font-mono-dm text-[10px] ml-3" style={{ color: "var(--text-secondary)" }}>{skill.note}</span>
                      </div>
                      <span className="font-mono-dm text-xs" style={{ color: "var(--text-secondary)" }}>{skill.level}%</span>
                    </div>
                    <div className="h-[2px] w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "var(--accent)" }}
                        initial={{ scaleX: 0, originX: 0 }}
                        animate={inView ? { scaleX: skill.level / 100 } : {}}
                        transition={{ duration: 1.3, delay: 0.35 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Goals terminal */}
          <motion.div
            ref={goalsRef}
            initial={{ opacity: 0, y: 40 }}
            animate={goalsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Terminal bar */}
            <div className="flex items-center gap-2 px-5 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
              <div className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
              <span className="font-mono-dm text-xs ml-3" style={{ color: "var(--text-secondary)" }}>utpal@portfolio ~ — zsh</span>
            </div>
            <div className="p-6 font-mono-dm text-sm space-y-3" style={{ color: "var(--text-secondary)" }}>
              <p><span style={{ color: "var(--accent)" }}>utpal@dev:~$</span> cat goals.txt</p>
              {goals.map((g, i) => (
                <motion.p
                  key={g}
                  initial={{ opacity: 0, x: -10 }}
                  animate={goalsInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  style={{ color: "var(--text-primary)" }}
                >
                  <span style={{ color: "var(--accent)" }}>▶</span> {g}
                </motion.p>
              ))}
              <p className="mt-4"><span style={{ color: "var(--accent)" }}>utpal@dev:~$</span> <span className="animate-pulse">_</span></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 text-center border-t" style={{ borderColor: "var(--border)" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "var(--accent)" }}>
            — Get in Touch
          </p>
          <h2 className="font-display text-[clamp(4rem,12vw,10rem)] leading-none tracking-wide mb-12" style={{ color: "var(--text-primary)" }}>
            LET&apos;S
            <br />
            TALK
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 flex-wrap">
            {[
              { label: "Email", value: "successmr65@gmail.com", href: "mailto:successmr65@gmail.com" },
              { label: "WhatsApp", value: "+91 94298 95554", href: "tel:+919429895554" },
              { label: "GitHub", value: "Utpal-2009", href: "https://github.com/Utpal-2009" },
              { label: "LinkedIn", value: "ut-tank", href: "https://www.linkedin.com/in/ut-tank/" },
            ].map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 px-6 py-4 rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  cursor: "none",
                  minWidth: "160px",
                }}
                whileHover={{ y: -4, borderColor: "rgba(200,255,0,0.3)", transition: { duration: 0.2 } }}
              >
                <span className="font-mono-dm text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)" }}>{c.label}</span>
                <span className="font-mono-dm text-sm" style={{ color: "var(--text-secondary)" }}>{c.value}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className="px-6 md:px-12 lg:px-20 py-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="font-mono-dm text-xs tracking-widest" style={{ color: "var(--text-secondary)" }}>
          © 2026 Utpal Tank — All rights reserved
        </span>
        <div className="flex gap-6">
          {[
            { label: "GitHub", href: "https://github.com/Utpal-2009" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/ut-tank/" },
            { label: "Email", href: "mailto:successmr65@gmail.com" },
          ].map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
              className="font-mono-dm text-xs tracking-widest uppercase hover:text-accent transition-colors"
              style={{ color: "var(--text-secondary)", cursor: "none" }}
            >
              {s.label}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}
