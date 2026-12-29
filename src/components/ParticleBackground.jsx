"use client";

import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const LINK_DISTANCE = 140; // koto kache hole line jurbe
    const REPEL_RADIUS = 120; // cursor theke koto dure shore jabe
    const REPEL_FORCE = 4; // shore jaowar jor

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId;
    let color = "139, 92, 246";
    let isDark = true;
    const mouse = { x: -9999, y: -9999 };

    // CSS variable (--particle) theke color ney, theme change hole update hoy
    const readColor = () => {
      isDark = document.documentElement.classList.contains("dark");
      const hex = getComputedStyle(document.documentElement)
        .getPropertyValue("--particle")
        .trim()
        .replace("#", "");
      if (hex.length === 6) {
        const n = parseInt(hex, 16);
        color = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
      }
    };

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(350, Math.floor((width * height) / 5000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1,
        r: Math.random() * 1 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // light mode e halka, dark mode e ager moto
      const dotAlpha = isDark ? 0.8 : 0.45;
      const lineAlpha = isDark ? 0.35 : 0.18;
      const lineWidth = isDark ? 0.8 : 0.6;

      for (const p of particles) {
        // cursor theke shore jabe
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL_RADIUS && dist > 0) {
          const force = 1 - dist / REPEL_RADIUS;
          p.x += (dx / dist) * force * REPEL_FORCE;
          p.y += (dy / dist) * force * REPEL_FORCE;
        }

        p.x += p.vx;
        p.y += p.vy;

        // screen-er edge e phire ashbe
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${dotAlpha})`;
        ctx.fill();
      }

      // kachakachi dot gulor moddhe line
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${color}, ${(1 - d / LINK_DISTANCE) * lineAlpha})`;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    readColor();
    init();
    draw();

    window.addEventListener("resize", init);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    // dark/light toggle hole color update
    const observer = new MutationObserver(readColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}