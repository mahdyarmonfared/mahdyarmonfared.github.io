const LS_SOUND_KEY = "monfared_sfx_v4";

/**
 * Custom Web Audio Synthesizer designed specifically for the
 * Mahdyar Monfared Spider-Verse Open-Source Website UI/UX.
 * Zero external audio assets — 100% procedural synthesis.
 */
class WebGlitchSfx {
  constructor() {
    this.ctx = null;
    this.timers = [];
    this.lastHoverAt = 0;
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

  osc(fromFreq, toFreq, dur, type = "sine", vol = 0.12, delay = 0) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(24, fromFreq), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(24, toFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.01, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.01);
  }

  sprayNoise(fromHz, toHz, dur, vol = 0.14, q = 1.4, delay = 0) {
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
    const t = ctx.currentTime + delay;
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

  sparkBurst(count, gapMs, minHz, maxHz, vol = 0.08) {
    for (let i = 0; i < count; i++) {
      const id = setTimeout(() => {
        const f = minHz + Math.random() * (maxHz - minHz);
        this.sprayNoise(f, f * 0.45, 0.045, vol, 2.2);
        if (i % 2 === 0) {
          this.osc(f * 0.25, f * 0.12, 0.04, "triangle", vol * 0.45);
        }
      }, i * gapMs);
      this.timers.push(id);
    }
  }

  // Soft tactile switch click
  click() {
    this.osc(720, 1480, 0.045, "triangle", 0.09);
    this.sprayNoise(2200, 4800, 0.03, 0.04, 3.0);
  }

  // Subtle throttled card hover micro-snap
  hoverCard() {
    const now = performance.now();
    if (now - this.lastHoverAt < 95) return;
    this.lastHoverAt = now;
    this.osc(440, 880, 0.035, "sine", 0.045);
    this.sprayNoise(3400, 5600, 0.025, 0.025, 4.0);
  }

  // Navbar section scroll zip
  navZip() {
    this.osc(320, 920, 0.09, "triangle", 0.09);
    this.sprayNoise(900, 3200, 0.08, 0.07, 1.8);
  }

  // Filter pill tactile pop
  filterPop() {
    this.osc(580, 1180, 0.06, "sine", 0.09);
    this.osc(870, 1420, 0.05, "triangle", 0.05, 0.025);
  }

  // Modal open (Spider-Verse chromatic portal snap)
  openRepo() {
    this.osc(180, 62, 0.16, "sine", 0.2);
    this.osc(523.25, 659.25, 0.09, "triangle", 0.09, 0.02);
    this.osc(783.99, 1046.5, 0.12, "triangle", 0.08, 0.07);
    this.sprayNoise(1800, 5200, 0.11, 0.08, 1.8);
  }

  // Modal close reverse zip
  closeModal() {
    this.osc(520, 140, 0.09, "triangle", 0.09);
    this.sprayNoise(2400, 480, 0.07, 0.06, 2.0);
  }

  // Copy git clone or email shimmer
  copySuccess() {
    this.osc(659.25, 987.77, 0.08, "triangle", 0.12);
    this.osc(987.77, 1318.5, 0.11, "sine", 0.1, 0.055);
    this.sparkBurst(2, 55, 2400, 5400, 0.06);
  }

  // CLI Drawer slide-open/close swoosh
  drawerWhoosh(opening = true) {
    if (opening) {
      this.sprayNoise(350, 2900, 0.14, 0.11, 1.5);
      this.osc(240, 640, 0.11, "sawtooth", 0.05);
    } else {
      this.sprayNoise(2400, 320, 0.12, 0.09, 1.5);
      this.osc(520, 200, 0.09, "sawtooth", 0.04);
    }
  }

  // Sequential radar step tick while scanning repos
  scanStep(index) {
    const base = 540 + index * 115;
    this.osc(base, base * 1.45, 0.06, "square", 0.055);
    this.sprayNoise(1800 + index * 300, 4400, 0.035, 0.035, 3.0);
  }

  // Full FX sound mapper
  playFx(name) {
    if (this.muted) return;
    switch (name) {
      case "jump":
        // Deep comic sub drop + chromatic static crackle
        this.osc(170, 34, 0.52, "sine", 0.28);
        this.osc(440, 1240, 0.14, "sawtooth", 0.07, 0.04);
        this.sprayNoise(950, 140, 0.34, 0.2, 1.1);
        this.sparkBurst(6, 75, 1100, 4400, 0.12);
        break;
      case "scan":
        this.sprayNoise(280, 4200, 0.38, 0.16, 1.4);
        this.osc(300, 960, 0.22, "sawtooth", 0.06);
        this.sparkBurst(3, 70, 1500, 4800, 0.09);
        break;
      case "open":
        this.openRepo();
        break;
      case "copy":
        this.copySuccess();
        break;
      case "reset":
        this.osc(780, 210, 0.28, "sawtooth", 0.1);
        this.sprayNoise(2600, 360, 0.24, 0.12, 1.5);
        this.sparkBurst(4, 65, 600, 2600, 0.08);
        break;
      case "err":
        this.osc(210, 150, 0.13, "square", 0.1);
        this.osc(145, 95, 0.18, "square", 0.1, 0.14);
        this.sparkBurst(3, 65, 320, 1350, 0.11);
        break;
      case "nav":
        this.navZip();
        break;
      case "filter":
        this.filterPop();
        break;
      default:
        this.click();
        break;
    }
  }

  dispose() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }
}

export const sfx = new WebGlitchSfx();
