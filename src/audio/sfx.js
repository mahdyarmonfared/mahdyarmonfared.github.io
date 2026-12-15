const LS_SOUND_KEY = "monfared_sfx_v5";

/**
 * Single-shot, per-action glitch sound synthesizer (no repetitive hover ticks).
 * Zero external audio files — 100% Web Audio API.
 */
class WebGlitchSfx {
  constructor() {
    this.ctx = null;
    this.muted =
      typeof window !== "undefined" && localStorage.getItem(LS_SOUND_KEY) === "muted";
  }

  isMuted() {
    return this.muted;
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    if (typeof window !== "undefined") {
      localStorage.setItem(LS_SOUND_KEY, this.muted ? "muted" : "on");
    }
  }

  ensureCtx() {
    if (this.muted || typeof window === "undefined") return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    } catch {
      return null;
    }
  }

  tone(fromHz, toHz, dur, type = "triangle", vol = 0.1) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(24, fromHz), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(24, toHz), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.01);
  }

  noiseSlice(fromHz, toHz, dur, vol = 0.12, q = 2.0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const frames = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = q;
    const t = ctx.currentTime;
    filter.frequency.setValueAtTime(Math.max(60, fromHz), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(60, toHz), t + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(t);
  }

  // Single clean glitch click for mute toggle / simple UI buttons
  click() {
    this.noiseSlice(2400, 1100, 0.045, 0.07, 2.5);
  }

  // Single clean glitch sound dedicated to each specific website action
  playFx(name) {
    if (this.muted) return;
    switch (name) {
      case "nav":
        // Quick chromatic section zip
        this.noiseSlice(900, 3200, 0.09, 0.09, 1.8);
        this.tone(360, 740, 0.08, "triangle", 0.06);
        break;
      case "filter":
        // Single crisp filter tear
        this.noiseSlice(2800, 1400, 0.06, 0.08, 2.8);
        break;
      case "open":
        // Opening a repo dossier modal
        this.noiseSlice(1400, 4600, 0.14, 0.11, 1.6);
        this.tone(240, 620, 0.12, "triangle", 0.09);
        break;
      case "close":
        // Closing modal / drawer
        this.noiseSlice(2600, 480, 0.09, 0.08, 1.8);
        break;
      case "copy":
        // Single crisp clone/email copy lock-in
        this.noiseSlice(2200, 5200, 0.08, 0.09, 2.4);
        this.tone(720, 1180, 0.09, "sine", 0.08);
        break;
      case "scan":
        // Single repo radar sweep
        this.noiseSlice(320, 4200, 0.36, 0.14, 1.5);
        break;
      case "jump":
        // Portal jump to GitHub or web-shoot click
        this.tone(160, 38, 0.35, "sine", 0.2);
        this.noiseSlice(1100, 220, 0.24, 0.14, 1.3);
        break;
      case "reset":
        // Filter reset rewind
        this.noiseSlice(3200, 420, 0.22, 0.11, 1.6);
        break;
      case "err":
        // Single error static buzz
        this.tone(175, 95, 0.18, "sawtooth", 0.09);
        this.noiseSlice(650, 260, 0.15, 0.1, 2.0);
        break;
      case "drawer":
        this.noiseSlice(480, 2400, 0.12, 0.09, 1.7);
        break;
      default:
        this.click();
        break;
    }
  }

  dispose() {}
}

export const sfx = new WebGlitchSfx();
