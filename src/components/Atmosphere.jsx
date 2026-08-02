import { useEffect, useRef } from "react";

/** Particle field + grid background + ambient orbs + hardware-accelerated cursor light. */
export function Atmosphere() {
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    let mouseX = -1000;
    let mouseY = -1000;
    let currentX = -1000;
    let currentY = -1000;
    let frameId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const updatePosition = () => {
      // High-performance lerp for instant responsive tracking without lag
      currentX += (mouseX - currentX) * 0.4;
      currentY += (mouseY - currentY) * 0.4;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      frameId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    updatePosition();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let particles = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.round((width * height) / 20000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random() * 0.45 + 0.1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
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
        ctx.fillStyle = isDark
          ? `rgba(180, 200, 255, ${p.a})`
          : `rgba(99, 102, 241, ${p.a * 0.6})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-background transition-colors duration-500 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-lines opacity-100" />
      
      {/* Upper Left Ambient Gradient Orb */}
      <div className="absolute -top-36 -left-36 h-[40rem] w-[40rem] rounded-full opacity-40 blur-[130px] bg-gradient-to-br from-blue-600/40 via-purple-600/35 to-transparent dark:from-blue-600/50 dark:via-purple-600/40" />

      {/* Bottom Right Ambient Gradient Orb */}
      <div className="absolute -bottom-36 -right-36 h-[40rem] w-[40rem] rounded-full opacity-35 blur-[140px] bg-gradient-to-tl from-purple-600/40 via-indigo-600/30 to-transparent dark:from-purple-600/45 dark:via-blue-600/35" />

      {/* Hardware-Accelerated Instant Cursor Light Glow */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 h-[24rem] w-[24rem] rounded-full opacity-35 dark:opacity-45 blur-[80px] bg-gradient-to-r from-blue-500/40 via-indigo-500/35 to-purple-500/40 will-change-transform"
      />

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}



