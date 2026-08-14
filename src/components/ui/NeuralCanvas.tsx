"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface NeuralCanvasProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  pulsePhase: number;
  pulseSpeed: number;
}

function initParticles(w: number, h: number, count: number): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.28,
    radius: Math.random() * 1.6 + 0.8,
    opacity: Math.random() * 0.45 + 0.2,
    pulsePhase: Math.random() * Math.PI * 2,
    pulseSpeed: Math.random() * 0.018 + 0.008,
  }));
}

function getColors(dark: boolean) {
  return dark
    ? { particle: "99, 120, 255", line: "99, 120, 255", glow: "139, 92, 246" }
    : { particle: "67, 97, 238", line: "67, 97, 238", glow: "124, 58, 237" };
}

export function NeuralCanvas({ className = "" }: NeuralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 });

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const rawCtx = el.getContext("2d");
    if (!rawCtx) return;

    // Capture non-null references for use in closures
    const cvs: HTMLCanvasElement = el;
    const ctx: CanvasRenderingContext2D = rawCtx;

    const MAX_CONNECT_DIST = 170;
    const MOUSE_REPEL_DIST = 110;
    const PARTICLE_COUNT = prefersReduced ? 20 : 56;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      cvs.width = cvs.offsetWidth * dpr;
      cvs.height = cvs.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
      particlesRef.current = initParticles(cvs.offsetWidth, cvs.offsetHeight, PARTICLE_COUNT);
    }

    resize();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = cvs.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    cvs.addEventListener("mousemove", onMouseMove);
    cvs.addEventListener("mouseleave", onMouseLeave);

    function draw() {
      const w = cvs.offsetWidth;
      const h = cvs.offsetHeight;
      const dark = document.documentElement.classList.contains("dark");
      const colors = getColors(dark);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const now = performance.now() * 0.001;

      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        const g1 = ctx.createRadialGradient(w * 0.3, h * 0.35, 0, w * 0.3, h * 0.35, w * 0.38);
        g1.addColorStop(0, `rgba(${colors.particle}, 0.07)`);
        g1.addColorStop(1, "transparent");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        const g2 = ctx.createRadialGradient(w * 0.75, h * 0.55, 0, w * 0.75, h * 0.55, w * 0.32);
        g2.addColorStop(0, `rgba(${colors.glow}, 0.05)`);
        g2.addColorStop(1, "transparent");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
      }

      particles.forEach((p) => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_REPEL_DIST && dist > 0.5) {
          const force = (MOUSE_REPEL_DIST - dist) / MOUSE_REPEL_DIST;
          p.vx += (dx / dist) * force * 0.04;
          p.vy += (dy / dist) * force * 0.04;
        }

        p.vx *= 0.994;
        p.vy *= 0.994;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        p.pulsePhase += p.pulseSpeed;
        const pulse = Math.sin(p.pulsePhase + now) * 0.18 + 0.82;
        const op = Math.min(p.opacity * pulse, 1);

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.5);
        gradient.addColorStop(0, `rgba(${colors.particle}, ${op})`);
        gradient.addColorStop(1, `rgba(${colors.particle}, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors.particle}, ${op * 0.9})`;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const ddx = a.x - b.x;
          const ddy = a.y - b.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < MAX_CONNECT_DIST) {
            const lineOp = (1 - d / MAX_CONNECT_DIST) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${colors.line}, ${lineOp})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    if (!prefersReduced) {
      rafRef.current = requestAnimationFrame(draw);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      cvs.removeEventListener("mousemove", onMouseMove);
      cvs.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
