"use client";

import { useEffect } from "react";
import { playPrimaryClick } from "@/utils/sound";

export function SoundEffects() {
  useEffect(() => {
    // Listen for primary mouse clicks
    // Pointerdown on mouse/pen fires only for hardware pointer devices.
    // Keyboard activations (Enter/Space) dispatch synthetic 'click' events, never 'pointerdown'.
    // Therefore keyboard interactions remain entirely usable without sound.
    const handlePointerDown = (e: PointerEvent) => {
      // Primary mouse button only
      if (e.button !== 0) return;

      // Filter to mouse/pen pointing devices; do not play for touch taps or synthetic keyboard events
      if (e.pointerType === "mouse" || e.pointerType === "pen") {
        playPrimaryClick();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return null;
}
