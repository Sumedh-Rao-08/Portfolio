/**
 * Web Audio API synthesizer for short, quiet, professional interface clicks.
 * Uses native Web Audio API with zero external dependencies.
 */

let audioCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = localStorage.getItem("portfolio_sound_enabled");
    // Default sound ON for the first user interaction
    return stored === null ? true : stored === "true";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem("portfolio_sound_enabled", String(enabled));
  } catch {
    // Ignore storage quota or security errors in private browsing
  }
  window.dispatchEvent(new CustomEvent("sound-toggle", { detail: { enabled } }));
}

/**
 * Plays a short (22ms), quiet (gain 0.035), organic, professional tactile click.
 * No audio is initialized on page load.
 */
export function playPrimaryClick(): void {
  if (typeof window === "undefined") return;
  if (!isSoundEnabled()) return;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (!AudioContextClass) return;

    // Lazily instantiate AudioContext on user interaction
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const ctx = audioCtx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Sine wave with a quick micro-pitch glide (680Hz -> 280Hz) creates an organic switch tick
    osc.type = "sine";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.022);

    // Lowpass filter at 1200Hz eliminates harsh treble clicks
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, now);

    // Very quiet, gentle envelope (peak ~0.038)
    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.linearRampToValueAtTime(0.038, now + 0.002);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.025);
  } catch {
    // Fail silently if browser audio policies prevent playback
  }
}
