"use client";

import { useEffect, useRef } from "react";

interface LeafParticle {
  x: number;
  y: number;
  size: number;
  rotation: number;
  rotationSpeed: number;
  speedX: number;
  speedY: number;
  swaySpeed: number;
  swayAmplitude: number;
  swayOffset: number;
  opacity: number;
  colorType: "forest" | "sage" | "amber" | "leaf";
  leafStyle: 0 | 1 | 2; // Different leaf geometries
}

interface SporeParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  pulseSpeed: number;
  pulsePhase: number;
  colorType: "spore" | "gold";
}

export function LeavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Track mouse for gentle wind breeze effect
    let targetBreezeX = 0;
    let currentBreezeX = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / width) * 2 - 1; // -1 to 1
      targetBreezeX = normalizedX * 0.8;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    // Detect dark mode
    const isDarkMode = () => document.documentElement.classList.contains("dark");

    // Colors mapping
    const getColors = () => {
      const dark = isDarkMode();
      return {
        forest: dark ? "rgba(126, 194, 151, " : "rgba(30, 61, 43, ",
        sage: dark ? "rgba(145, 181, 156, " : "rgba(83, 117, 95, ",
        amber: dark ? "rgba(232, 185, 88, " : "rgba(184, 123, 28, ",
        leaf: dark ? "rgba(74, 222, 128, " : "rgba(46, 125, 77, ",
        spore: dark ? "rgba(167, 243, 208, " : "rgba(46, 125, 77, ",
        gold: dark ? "rgba(253, 224, 71, " : "rgba(217, 119, 6, ",
      };
    };

    // Initialize leaf particles
    const leafCount = Math.min(24, Math.max(12, Math.floor(width / 70)));
    const leaves: LeafParticle[] = [];

    const leafStyles: (0 | 1 | 2)[] = [0, 1, 2];
    const colorTypes: ("forest" | "sage" | "amber" | "leaf")[] = ["forest", "sage", "amber", "leaf"];

    for (let i = 0; i < leafCount; i++) {
      leaves.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 10 + Math.random() * 14,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: 0.4 + Math.random() * 0.7,
        swaySpeed: 0.008 + Math.random() * 0.012,
        swayAmplitude: 0.8 + Math.random() * 1.4,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.35,
        colorType: colorTypes[Math.floor(Math.random() * colorTypes.length)],
        leafStyle: leafStyles[Math.floor(Math.random() * leafStyles.length)],
      });
    }

    // Initialize glowing spore / firefly particles
    const sporeCount = Math.min(32, Math.max(16, Math.floor(width / 50)));
    const spores: SporeParticle[] = [];

    for (let i = 0; i < sporeCount; i++) {
      spores.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1 + Math.random() * 2,
        speedY: -0.2 - Math.random() * 0.4, // Floating gently upward
        speedX: (Math.random() - 0.5) * 0.3,
        opacity: 0.15 + Math.random() * 0.4,
        pulseSpeed: 0.015 + Math.random() * 0.025,
        pulsePhase: Math.random() * Math.PI * 2,
        colorType: Math.random() > 0.4 ? "spore" : "gold",
      });
    }

    // Draw stylized organic leaf with veins
    const drawLeaf = (leaf: LeafParticle, colors: ReturnType<typeof getColors>) => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);

      const colorPrefix = colors[leaf.colorType];
      ctx.fillStyle = `${colorPrefix}${leaf.opacity})`;
      ctx.strokeStyle = `${colorPrefix}${Math.min(1, leaf.opacity + 0.2)})`;
      ctx.lineWidth = 1;

      const s = leaf.size;

      ctx.beginPath();
      if (leaf.leafStyle === 0) {
        // Classic pointed lanceolate leaf
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.65, -s * 0.4, s * 0.65, s * 0.4, 0, s);
        ctx.bezierCurveTo(-s * 0.65, s * 0.4, -s * 0.65, -s * 0.4, 0, -s);
      } else if (leaf.leafStyle === 1) {
        // Broad ovate leaf with stem
        ctx.moveTo(0, -s * 0.85);
        ctx.bezierCurveTo(s * 0.75, -s * 0.2, s * 0.5, s * 0.7, 0, s * 0.9);
        ctx.bezierCurveTo(-s * 0.5, s * 0.7, -s * 0.75, -s * 0.2, 0, -s * 0.85);
      } else {
        // Gentle curved birch/willow leaf
        ctx.moveTo(0, -s * 1.1);
        ctx.quadraticCurveTo(s * 0.5, -s * 0.1, 0, s * 0.8);
        ctx.quadraticCurveTo(-s * 0.35, s * 0.1, 0, -s * 1.1);
      }
      ctx.fill();

      // Delicate central vein
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8);
      ctx.lineTo(0, s * 0.85);
      ctx.stroke();

      ctx.restore();
    };

    // Draw glowing spore
    const drawSpore = (spore: SporeParticle, time: number, colors: ReturnType<typeof getColors>) => {
      const pulse = Math.sin(time * spore.pulseSpeed + spore.pulsePhase);
      const currentOpacity = Math.max(0.08, spore.opacity + pulse * 0.2);
      const colorPrefix = colors[spore.colorType];

      ctx.save();
      ctx.beginPath();
      ctx.arc(spore.x, spore.y, spore.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${colorPrefix}${currentOpacity})`;
      ctx.shadowColor = `${colorPrefix}0.8)`;
      ctx.shadowBlur = isDarkMode() ? 8 : 4;
      ctx.fill();
      ctx.restore();
    };

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const colors = getColors();

      // Smooth breeze interpolation
      currentBreezeX += (targetBreezeX - currentBreezeX) * 0.04;

      tick++;

      // Render spores
      for (let i = 0; i < spores.length; i++) {
        const s = spores[i];

        if (!prefersReducedMotion) {
          s.y += s.speedY;
          s.x += s.speedX + currentBreezeX * 0.3;

          // Wrap around screen boundaries
          if (s.y < -10) s.y = height + 10;
          if (s.y > height + 10) s.y = -10;
          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;
        }

        drawSpore(s, tick, colors);
      }

      // Render leaves
      for (let i = 0; i < leaves.length; i++) {
        const l = leaves[i];

        if (!prefersReducedMotion) {
          // Natural flutter sway
          const sway = Math.sin(tick * l.swaySpeed + l.swayOffset) * l.swayAmplitude;

          l.y += l.speedY;
          l.x += l.speedX + sway + currentBreezeX;
          l.rotation += l.rotationSpeed + sway * 0.01;

          // Wrap around edges with gentle re-entry
          if (l.y > height + 30) {
            l.y = -25;
            l.x = Math.random() * width;
          }
          if (l.x > width + 30) {
            l.x = -25;
          } else if (l.x < -30) {
            l.x = width + 25;
          }
        }

        drawLeaf(l, colors);
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // Initial render
    render();

    // Pause animation when tab is not active to save battery
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-75 transition-opacity duration-700"
    />
  );
}
