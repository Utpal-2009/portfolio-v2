"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TextSectionProps {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  visibleAt: [number, number];
  align: "center" | "left" | "right";
  children: React.ReactNode;
}

function TextSection({ progress, visibleAt, align, children }: TextSectionProps) {
  const [start, end] = visibleAt;
  const mid = (start + end) / 2;

  const opacity = useTransform(
    progress,
    [start, start + 0.07, mid, end - 0.07, end],
    [0, 1, 1, 1, 0]
  );
  const y = useTransform(
    progress,
    [start, start + 0.09, end - 0.09, end],
    [80, 0, 0, -80]
  );

  const alignClass =
    align === "center"
      ? "items-center text-center"
      : align === "left"
      ? "items-start text-left pl-[8vw]"
      : "items-end text-right pr-[8vw]";

  return (
    <motion.div
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none z-10 ${alignClass}`}
      style={{ opacity, y }}
    >
      {children}
    </motion.div>
  );
}

interface OverlayProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

export default function Overlay({ containerRef }: OverlayProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[1px] z-50 origin-left"
        style={{ scaleX, background: "var(--accent)" }}
      />

      {/* Nav */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-6">
        <span className="font-display text-xl tracking-widest" style={{ color: "var(--accent)" }}>
          UT.DEV
        </span>
        <nav className="hidden md:flex gap-8 font-mono-dm text-xs tracking-widest uppercase" style={{ color: "var(--text-secondary)" }}>
          <a href="#work" className="hover:text-accent transition-colors cursor-none" style={{"--tw-text-opacity": "1"} as React.CSSProperties}>Work</a>
          <a href="#about" className="hover:text-accent transition-colors cursor-none">About</a>
          <a href="#contact" className="hover:text-accent transition-colors cursor-none">Contact</a>
        </nav>
      </div>

      <div className="absolute top-0 left-0 w-full pointer-events-none" style={{ height: "500vh" }}>
        <div className="sticky top-0 h-screen w-full">
          
          {/* Section 1 — Hero */}
          <TextSection progress={scrollYProgress} visibleAt={[0, 0.22]} align="center">
            <div className="space-y-3">
              <motion.p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
                Developer & Builder
              </motion.p>
              <h1 className="font-display text-[clamp(4rem,12vw,11rem)] leading-[0.92] tracking-wide" style={{ color: "var(--text-primary)" }}>
                UTPAL
                <br />
                <span style={{ color: "var(--accent)" }}>TANK</span>
              </h1>
              <p className="font-mono-dm text-sm mt-4" style={{ color: "var(--text-secondary)" }}>
                Surat, India · Diploma IT Engineering
              </p>
              <motion.div
                className="flex flex-col items-center mt-8 gap-1"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              >
                <div className="w-[1px] h-10" style={{ background: "var(--accent)" }} />
                <div className="w-1 h-1 rounded-full" style={{ background: "var(--accent)" }} />
              </motion.div>
            </div>
          </TextSection>

          {/* Section 2 — What I do */}
          <TextSection progress={scrollYProgress} visibleAt={[0.25, 0.52]} align="left">
            <div className="max-w-lg">
              <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
                — What I do
              </p>
              <h2 className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.92] tracking-wide" style={{ color: "var(--text-primary)" }}>
                TURNING
                <br />
                IDEAS INTO
                <br />
                <span style={{ color: "var(--accent)" }}>REALITY</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed max-w-sm" style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
                One commit at a time. Web interfaces, Python scripts — anything that solves a real problem.
              </p>
            </div>
          </TextSection>

          {/* Section 3 — Philosophy */}
          <TextSection progress={scrollYProgress} visibleAt={[0.55, 0.82]} align="right">
            <div className="max-w-lg">
              <p className="font-mono-dm text-xs tracking-[0.3em] uppercase mb-4" style={{ color: "var(--accent)" }}>
                Philosophy —
              </p>
              <h2 className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.92] tracking-wide" style={{ color: "var(--text-primary)" }}>
                CODE
                <br />
                WITH
                <br />
                <span style={{ color: "var(--accent)" }}>PURPOSE</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed max-w-sm ml-auto" style={{ color: "var(--text-secondary)", fontWeight: 300 }}>
                Every line I write today is a step toward launching my own technology company.
              </p>
            </div>
          </TextSection>

          {/* Section 4 — Transition out */}
          <TextSection progress={scrollYProgress} visibleAt={[0.84, 1.0]} align="center">
            <div className="space-y-4">
              <p className="font-mono-dm text-xs tracking-[0.3em] uppercase" style={{ color: "var(--accent)" }}>
                — Selected Work —
              </p>
              <h2 className="font-display text-[clamp(3rem,8vw,8rem)] leading-[0.92] tracking-wide" style={{ color: "var(--text-primary)" }}>
                SEE
                <br />
                <span style={{ color: "var(--accent)" }}>WHAT&apos;S BUILT</span>
              </h2>
              <motion.div className="mt-6" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
                <div className="w-[1px] h-12 mx-auto" style={{ background: "var(--accent)" }} />
              </motion.div>
            </div>
          </TextSection>

        </div>
      </div>
    </>
  );
}
