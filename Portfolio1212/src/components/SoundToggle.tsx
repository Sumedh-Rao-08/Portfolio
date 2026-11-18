"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isSoundEnabled, setSoundEnabled, playPrimaryClick } from "@/utils/sound";

interface SoundToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function SoundToggle({ className = "", showLabel = false }: SoundToggleProps) {
  const [enabled, setEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEnabled(isSoundEnabled());
    setMounted(true);

    const handleSync = () => {
      setEnabled(isSoundEnabled());
    };

    window.addEventListener("sound-toggle", handleSync);
    return () => window.removeEventListener("sound-toggle", handleSync);
  }, []);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    // Play subtle audio confirmation when enabling sound
    if (next) {
      playPrimaryClick();
    }
  };

  if (!mounted) {
    return (
      <button
        type="button"
        className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-main)] shadow-sm focus-ring opacity-70 ${className}`}
        aria-label="Toggle interface sound effects"
        disabled
      >
        <Volume2 className="w-4 h-4 opacity-40" />
      </button>
    );
  }

  const label = enabled ? "Mute interface sound effects" : "Enable interface sound effects";

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-active)] shadow-sm transition-all duration-200 focus-ring cursor-pointer group ${className}`}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
    >
      {enabled ? (
        <Volume2
          className="w-4 h-4 text-[var(--accent-leaf)] motion-safe:transition-transform motion-safe:group-hover:scale-110"
          aria-hidden="true"
        />
      ) : (
        <VolumeX
          className="w-4 h-4 text-[var(--text-subtle)] motion-safe:transition-transform motion-safe:group-hover:scale-110"
          aria-hidden="true"
        />
      )}
      {showLabel && (
        <span className="ml-2 text-xs font-medium text-[var(--text-muted)]">
          {enabled ? "Sound On" : "Muted"}
        </span>
      )}
      <span className="sr-only">{label}</span>
    </button>
  );
}
