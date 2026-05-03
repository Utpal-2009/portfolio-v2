"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, useMotionValueEvent, useSpring } from "framer-motion";

const TOTAL_FRAMES = 136;
const FRAME_PATH = (i: number) =>
  `/sequence/frame_${String(i).padStart(3, "0")}.webp`;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // Use floats for smooth interpolation
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring-smoothed scroll progress for ultra-smooth frame transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.0001,
  });

  // Draw frame on canvas with cover logic
  const drawFrame = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas || !img?.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const ox = (cw - sw) / 2;
    const oy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, ox, oy, sw, sh);
  }, []);

  // Smooth animation loop — lerps between frames
  const startAnimLoop = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const loop = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.01) {
        // Snap to final frame and stop loop
        currentFrameRef.current = target;
        const finalIdx = Math.round(target);
        const img = imagesRef.current[finalIdx];
        if (img) drawFrame(img);
        isAnimatingRef.current = false;
        return;
      }

      // Lerp with easing
      currentFrameRef.current += diff * 0.18;

      const frameIdx = Math.max(
        0,
        Math.min(TOTAL_FRAMES - 1, Math.round(currentFrameRef.current))
      );
      const img = imagesRef.current[frameIdx];
      if (img?.complete) drawFrame(img);

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
  }, [drawFrame]);

  // Handle resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const idx = Math.round(currentFrameRef.current);
      const img = imagesRef.current[idx];
      if (img) drawFrame(img);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  // Preload all frames — prioritize first 20 eagerly
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    imagesRef.current = images;

    // Load first frame immediately
    const first = new window.Image();
    first.src = FRAME_PATH(0);
    first.onload = () => { images[0] = first; drawFrame(first); };
    images[0] = first;

    // Load rest sequentially to not block bandwidth
    let i = 1;
    const loadNext = () => {
      if (i >= TOTAL_FRAMES) return;
      const img = new window.Image();
      const idx = i;
      img.src = FRAME_PATH(idx);
      img.onload = () => {
        images[idx] = img;
        loadNext();
      };
      img.onerror = loadNext;
      i++;
    };
    // Kick off 8 parallel loaders
    for (let k = 0; k < 8; k++) loadNext();
  }, [drawFrame]);

  // Scroll → smooth target frame
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const target = Math.min(TOTAL_FRAMES - 1, latest * TOTAL_FRAMES);
    targetFrameRef.current = target;
    startAnimLoop();
  });

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ background: "#0a0a0a" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 45%, rgba(10,10,10,0.65) 100%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(10,10,10,0.95))",
          }}
        />
      </div>
    </div>
  );
}
