"use client";

import { useEffect, useRef } from "react";

const GLYPHS =
  "01<>/{}[]()=>;:~!@#$%&*?+=-_λ∑∆√∫∞#$&constfnretrunimpfromstaticvowhileifelsetruefalse".split(
    "",
  );

/**
 * Matrix-style rain of code glyphs rendered on a canvas. Purely decorative,
 * respects `prefers-reduced-motion` (renders a single static frame), and
 * pauses when off-screen via IntersectionObserver.
 */
export function CodeRain({
  className,
  density = 0.0018,
  speed = 1,
  colors = ["--accent", "--success", "--fg-faint"],
}: {
  className?: string;
  density?: number;
  speed?: number;
  colors?: string[];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let drops: { x: number; y: number; speed: number; glyph: string }[] = [];
    let cols = 0;
    let fontSize = 14;

    const cssVar = (name: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = Math.max(11, Math.min(16, Math.floor(rect.width / 110)));
      cols = Math.max(1, Math.floor(rect.width / (fontSize * 0.9)));
      const count = Math.max(
        Math.floor(rect.width * rect.height * density),
        cols,
      );
      drops = Array.from({ length: count }, () => ({
        x: Math.floor(Math.random() * cols) * fontSize,
        y: Math.random() * rect.height,
        speed: (0.4 + Math.random() * 0.9) * speed,
        glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      }));
    };

    let last = 0;
    const draw = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.font = `${fontSize}px monospace`;

      const colorMap = colors.map((c) => cssVar(c) || c);
      const dt = time - last;
      last = time;

      for (const drop of drops) {
        const alpha = 0.18 + Math.random() * 0.3;
        ctx.fillStyle = `rgba(0,0,0,0)`;
        ctx.fillStyle = colorMap[Math.floor(Math.random() * colorMap.length)];
        ctx.globalAlpha = alpha;
        ctx.fillText(drop.glyph, drop.x, drop.y);
        if (!reduce) {
          drop.y += drop.speed * (dt / 16.6);
          if (drop.y > rect.height + 16) {
            drop.y = -16;
            drop.x = Math.floor(Math.random() * cols) * fontSize;
            drop.glyph =
              GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reduce) {
        raf = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (raf === 0 && !reduce) {
            last = 0;
            raf = requestAnimationFrame(draw);
          } else if (reduce) {
            last = 0;
            draw(0);
          }
        } else if (raf !== 0) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 },
    );

    resize();
    observer.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    if (reduce) {
      last = 0;
      draw(0);
    } else {
      last = 0;
      raf = requestAnimationFrame(draw);
    }

    return () => {
      observer.disconnect();
      ro.disconnect();
      if (raf !== 0) cancelAnimationFrame(raf);
    };
  }, [colors, density, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
