"use client";

import { useRef } from "react";
import ScrollyCanvas from "./components/ScrollyCanvas";
import Overlay from "./components/Overlay";
import Projects from "./components/Projects";
import AboutAndFooter from "./components/AboutAndFooter";
import CustomCursor from "./components/CustomCursor";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <main className="relative" style={{ background: "var(--bg)" }}>
      <CustomCursor />
      <div ref={scrollContainerRef} className="relative">
        <ScrollyCanvas />
        <Overlay containerRef={scrollContainerRef as React.RefObject<HTMLDivElement>} />
      </div>
      <Projects />
      <AboutAndFooter />
    </main>
  );
}
