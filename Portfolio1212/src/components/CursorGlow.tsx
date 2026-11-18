"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad) and hover capability
    const finePointerMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointerMedia.matches || reducedMotionMedia.matches) {
      return;
    }

    const glowEl = glowRef.current;
    if (!glowEl) return;

    let rafId: number | null = null;
    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let isVisible = false;

    const handlePointerMove = (e: PointerEvent) => {
      // Ignore touch events
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        glowEl.style.opacity = "1";
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      glowEl.style.opacity = "0";
    };

    const animate = () => {
      // Smooth subtle interpolation
      const ease = 0.12;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      glowEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 -z-0 w-[420px] h-[420px] rounded-full blur-[85px] opacity-0 transition-opacity duration-300 will-change-transform cursor-glow-spot hidden md:block"
    />
  );
}
