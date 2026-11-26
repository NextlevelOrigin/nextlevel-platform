"use client";

import { useEffect, useRef } from "react";

/**
 * Fundo tecnológico da home NextLevel: malha de partículas conectadas (canvas),
 * brilho radial índigo/violeta e grade sutil.
 * Otimizado para celular: menos partículas, menos conexões, DPR limitado,
 * pausa quando a aba está oculta e respeita "prefers-reduced-motion".
 */
export default function MotionBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Particle = { x: number; y: number; vx: number; vy: number; r: number; a: number };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let linkDist = 160;
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = width < 640;
      const count = small ? 26 : 50;
      linkDist = small ? 120 : 175;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.5 + 0.8,
        a: Math.random() * 0.45 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${p.a})`;
        ctx.fill();
      }

      const all: Particle[] =
        mouse.x > -999 ? [...particles, { x: mouse.x, y: mouse.y, vx: 0, vy: 0, r: 0, a: 0 }] : particles;

      for (let i = 0; i < all.length; i++) {
        for (let j = i + 1; j < all.length; j++) {
          const dx = all[i]!.x - all[j]!.x;
          const dy = all[i]!.y - all[j]!.y;
          const dist = Math.hypot(dx, dy);
          if (dist >= linkDist) continue;
          let opacity = 1 - dist / linkDist;
          if (all[i]!.r === 0 || all[j]!.r === 0) opacity *= 0.25;
          ctx.beginPath();
          ctx.moveTo(all[i]!.x, all[i]!.y);
          ctx.lineTo(all[j]!.x, all[j]!.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${opacity * 0.3})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const step = () => {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    build();
    if (reduced) draw();
    else raf = requestAnimationFrame(step);

    const onResize = () => {
      build();
      if (reduced) draw();
    };
    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(step);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="ap-bg-glow" />
      <div className="ap-bg-grid" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="ap-bg-vignette" />
    </div>
  );
}