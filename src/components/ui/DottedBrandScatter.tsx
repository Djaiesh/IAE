"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface DottedBrandScatterProps {
  text?: string;
  className?: string;
}

interface Particle {
  originX: number;
  originY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
}

export function DottedBrandScatter({
  text = "ATLANTA IMPORT AND EXPORT",
  className = "",
}: DottedBrandScatterProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const particlesRef = useRef<Particle[]>([]);
  const mousePosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const animFrameId = useRef<number | null>(null);

  // ─── Generate Particle Grid from Offscreen Text Render ────────────────────
  const generateParticles = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth;
    if (!width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const fontFamily = "'Oxanium', 'Space Grotesk', -apple-system, sans-serif";
    const offscreen = document.createElement("canvas");
    const octx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!octx) return;

    // Calculate responsive font size & verify rendered text width fits container cleanly
    let fontSize = Math.round((width * dpr) / (text.length * 0.68));
    fontSize = Math.max(12 * dpr, Math.min(130 * dpr, fontSize));

    octx.font = `900 ${fontSize}px ${fontFamily}`;
    const maxTargetWidth = Math.max(80, width - 16) * dpr;
    const measuredWidth = octx.measureText(text).width;
    if (measuredWidth > maxTargetWidth && measuredWidth > 0) {
      fontSize = Math.max(10 * dpr, Math.floor(fontSize * (maxTargetWidth / measuredWidth)));
    }

    const fontCssSize = fontSize / dpr;
    // Tight canvas height matching the text bounding box (generous enough on small screens)
    const cssHeight = Math.max(28, Math.round(fontCssSize * 1.18));
    const canvasHeight = Math.round(cssHeight * dpr);

    canvas.width = Math.round(width * dpr);
    canvas.height = canvasHeight;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${cssHeight}px`;

    // Resize offscreen canvas, then set text styles (resizing resets canvas context state)
    offscreen.width = Math.round(width * dpr);
    offscreen.height = canvasHeight;

    octx.fillStyle = "#ffffff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.font = `900 ${fontSize}px ${fontFamily}`;

    const textX = (width * dpr) / 2;
    const textY = canvasHeight / 2;
    octx.fillText(text, textX, textY);

    // Read rasterized alpha values
    const imgData = octx.getImageData(0, 0, offscreen.width, offscreen.height);
    const data = imgData.data;

    // Sampling step & dot size scale proportionally so small mobile text stays razor-sharp
    const cssStep = Math.max(1.8, Math.min(5, fontCssSize * 0.08));
    const step = Math.max(2, Math.round(cssStep * dpr));
    const sizeScale = Math.max(0.58, Math.min(1, fontCssSize / 48));
    const newParticles: Particle[] = [];

    for (let y = 0; y < offscreen.height; y += step) {
      for (let x = 0; x < offscreen.width; x += step) {
        const index = (y * offscreen.width + x) * 4;
        const alpha = data[index + 3];

        if (alpha > 110) {
          // Normalize to CSS display coordinates
          const cssX = x / dpr;
          const cssY = y / dpr;

          newParticles.push({
            originX: cssX,
            originY: cssY,
            x: cssX,
            y: cssY,
            vx: 0,
            vy: 0,
            radius: ((alpha / 255) * 1.35 + 0.35) * sizeScale,
            baseAlpha: Math.min(0.75, (alpha / 255) * 0.68 + 0.16),
          });
        }
      }
    }

    particlesRef.current = newParticles;
  }, [text]);

  // ─── Initialize & Resize Observer ─────────────────────────────────────────
  useEffect(() => {
    generateParticles();

    // Small delay & font-ready hook to ensure web fonts have loaded
    const fontTimer = setTimeout(generateParticles, 300);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(generateParticles).catch(() => {});
    }

    const handleResize = () => {
      generateParticles();
    };

    window.addEventListener("resize", handleResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      observer = new ResizeObserver(handleResize);
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(fontTimer);
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [generateParticles]);

  // ─── Physics Simulation & Render Loop ─────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mouse = mousePosRef.current;

    const repulsionRadius = 90; // Interaction radius (matching the circular cursor)
    const repulsionStrength = 13.5;
    const springStrength = 0.085;
    const friction = 0.81;

    const animate = () => {
      animFrameId.current = requestAnimationFrame(animate);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.scale(dpr, dpr);

      const particles = particlesRef.current;
      const count = particles.length;

      for (let i = 0; i < count; i++) {
        const p = particles[i];

        // 1. Repulsion from Mouse Cursor (Scatter Effect)
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < repulsionRadius && dist > 0) {
            const force = (repulsionRadius - dist) / repulsionRadius;
            const angle = Math.atan2(dy, dx);
            const push = force * repulsionStrength;

            p.vx -= Math.cos(angle) * push;
            p.vy -= Math.sin(angle) * push;
          }
        }

        // 2. Spring force returning to original matrix coordinates
        const homeDx = p.originX - p.x;
        const homeDy = p.originY - p.y;
        p.vx += homeDx * springStrength;
        p.vy += homeDy * springStrength;

        // 3. Velocity damping / friction
        p.vx *= friction;
        p.vy *= friction;

        // 4. Update position
        p.x += p.vx;
        p.y += p.vy;

        // 5. Render particle dot
        // Warm orangish copper color brightening when scattered
        const isDisplaced = Math.abs(homeDx) > 2 || Math.abs(homeDy) > 2;
        ctx.fillStyle = isDisplaced
          ? "rgba(193, 123, 88, 0.95)"
          : `rgba(255, 255, 255, ${p.baseAlpha})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  // ─── Mouse & Touch Interaction Listeners ─────────────────────────────────
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mousePosRef.current.x = e.clientX - rect.left;
    mousePosRef.current.y = e.clientY - rect.top;
    mousePosRef.current.active = true;
  };

  const handleMouseLeave = () => {
    mousePosRef.current.active = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mousePosRef.current.x = e.touches[0].clientX - rect.left;
      mousePosRef.current.y = e.touches[0].clientY - rect.top;
      mousePosRef.current.active = true;
    }
  };

  const handleTouchEnd = () => {
    mousePosRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full overflow-hidden select-none cursor-pointer py-1 touch-pan-y ${className}`}
      title="Hover or drag across letters to scatter dots"
    >
      <canvas
        ref={canvasRef}
        aria-label={`${text} interactive dotted particle graphic`}
        className="block mx-auto will-change-transform pointer-events-none"
      />
    </div>
  );
}
