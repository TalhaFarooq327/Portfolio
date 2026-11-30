import { useEffect, useRef } from "react";

/** Particle field + grid background + ambient orbs + GPU-friendly cursor light. */
export function Atmosphere() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let mouseX = -1000;
    let mouseY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let frameId = null;

    const updatePosition = () => {
      const dx = mouseX - currentX;
      const dy = mouseY - currentY;

      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
        currentX = mouseX;
        currentY = mouseY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        }
        frameId = null;
        return;
      }

      currentX += dx * 0.35;
      currentY += dy * 0.35;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      frameId = requestAnimationFrame(updatePosition);
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (currentX === -1000) {
        currentX = mouseX;
        currentY = mouseY;
      }
      if (frameId === null) {
        frameId = requestAnimationFrame(updatePosition);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = null;
    let width = 0;
    let height = 0;
    let isDark = document.documentElement.classList.contains("dark");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles = [];

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      if (reduced) drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(42, Math.round((width * height) / 36000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.4 + 0.4,
        a: Math.random() * 0.4 + 0.12,
      }));
      if (reduced) drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? `rgba(180, 200, 255, ${p.a})` : `rgba(99, 102, 241, ${p.a * 0.6})`;
        ctx.fill();
      }
    };

    const tick = () => {
      drawFrame();
      frame = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (reduced) return;
      if (document.hidden && frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      } else if (!document.hidden && frame === null) {
        frame = requestAnimationFrame(tick);
      }
    };

    resize();
    if (reduced) {
      drawFrame();
    } else if (!document.hidden) {
      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-background transition-colors duration-500 overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-lines opacity-100" />

      {/* Upper Left Ambient Gradient Orb (pure radial-gradient, no expensive CSS blur) */}
      <div
        className="absolute -top-44 -left-44 h-[46rem] w-[46rem] rounded-full opacity-55 dark:opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.28) 0%, rgba(168, 85, 247, 0.16) 38%, transparent 70%)",
        }}
      />

      {/* Bottom Right Ambient Gradient Orb */}
      <div
        className="absolute -bottom-44 -right-44 h-[46rem] w-[46rem] rounded-full opacity-50 dark:opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.26) 0%, rgba(99, 102, 241, 0.14) 38%, transparent 70%)",
        }}
      />

      {/* Hardware-Accelerated Cursor Light (radial-gradient, no live blur pass) */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 h-[28rem] w-[28rem] rounded-full opacity-70 dark:opacity-80 will-change-transform"
        style={{
          transform: "translate3d(-1000px, -1000px, 0)",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.1) 36%, transparent 68%)",
        }}
      />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
