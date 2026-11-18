"use client";

import { useEffect, useState, useRef } from "react";
import { personalInfo } from "@/data/portfolioData";

interface IntroAnimationProps {
  onIntroStateChange?: (isRunning: boolean) => void;
}

export function IntroAnimation({ onIntroStateChange }: IntroAnimationProps) {
  const [stage, setStage] = useState<"checking" | "centered" | "moving" | "fading" | "done">("checking");
  const [targetTransform, setTargetTransform] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);

  const centeredRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check reduced motion or previous session view
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("portfolio_intro_seen") === "true";
    } catch {
      // Ignore sessionStorage errors
    }

    if (prefersReducedMotion || alreadySeen) {
      setStage("done");
      if (onIntroStateChange) onIntroStateChange(false);
      return;
    }

    // Start intro in centered stage
    setStage("centered");
    if (onIntroStateChange) onIntroStateChange(true);

    // After brief display centered (240ms), measure target heading and transition
    const moveTimer = setTimeout(() => {
      const headingEl = document.getElementById("hero-heading");
      const centerEl = centeredRef.current;

      if (headingEl && centerEl) {
        const headingRect = headingEl.getBoundingClientRect();
        const centerRect = centerEl.getBoundingClientRect();

        const deltaX = headingRect.left + headingRect.width / 2 - (centerRect.left + centerRect.width / 2);
        const deltaY = headingRect.top + headingRect.height / 2 - (centerRect.top + centerRect.height / 2);
        const scale = centerRect.height > 0 ? headingRect.height / centerRect.height : 1;

        setTargetTransform({ x: deltaX, y: deltaY, scale: Math.max(scale, 0.4) });
        setStage("moving");
      } else {
        // Fallback if elements are missing
        setStage("done");
        if (onIntroStateChange) onIntroStateChange(false);
      }
    }, 240);

    // Start fading overlay as text reaches destination (~880ms)
    const fadeTimer = setTimeout(() => {
      setStage("fading");
    }, 880);

    // Complete intro at ~1020ms
    const completeTimer = setTimeout(() => {
      setStage("done");
      try {
        sessionStorage.setItem("portfolio_intro_seen", "true");
      } catch {
        // Ignore storage errors
      }
      if (onIntroStateChange) onIntroStateChange(false);
    }, 1020);

    return () => {
      clearTimeout(moveTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onIntroStateChange]);

  if (stage === "checking" || stage === "done") {
    return null;
  }

  // Calculate dynamic transform for the centered element
  const isMoving = stage === "moving" || stage === "fading";
  const isFading = stage === "fading";

  const transformStyle =
    isMoving && targetTransform
      ? {
          transform: `translate3d(${targetTransform.x}px, ${targetTransform.y}px, 0) scale(${targetTransform.scale})`,
          transition: "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease",
        }
      : {
          transform: "translate3d(0, 0, 0) scale(1)",
          transition: "transform 0.25s ease-out",
        };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-200 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Ambient soft glow that fades as name moves into hero */}
      <div
        className={`pointer-events-none absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[var(--accent-leaf-subtle)] via-transparent to-[var(--accent-warm-subtle)] blur-3xl transition-opacity duration-600 ${
          isMoving ? "opacity-0" : "opacity-75"
        }`}
      />

      {/* Floating Centered Focal Name that transitions smoothly into hero */}
      <div
        ref={centeredRef}
        style={transformStyle}
        className="font-serif font-extrabold tracking-tight leading-none text-center select-none text-[clamp(4rem,14vw,11.5rem)] text-[var(--text-main)] will-change-transform"
      >
        <span className="hero-focal-name">{personalInfo.name}</span>
      </div>
    </div>
  );
}
