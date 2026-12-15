const LS_SOUND_KEY = "monfared_sfx_v3";

class SfxEngine {
  constructor() {
    this.ctx = null;
    this.timers = [];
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

  tone(from, to, dur, type = "sine", vol = 0.14, delay = 0) {
    const a = this.ensureCtx();
    if (!a) return;
    const t = a.currentTime + delay;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(a.destination);
    o.start(t);
    o.stop(t + dur);
  }

  noise(from, to, dur, vol = 0.14) {
    const a = this.ensureCtx();
    if (!a) return;
    const n = Math.floor(a.sampleRate * dur);
    const b = a.createBuffer(1, n, a.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource();
    const f = a.createBiquadFilter();
    const g = a.createGain();
    const t = a.currentTime;
    s.buffer = b;
    f.type = "bandpass";
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f);
    f.connect(g);
    g.connect(a.destination);
    s.start(t);
  }

  click() {
    this.tone(520, 1240, 0.075, "sine", 0.12);
  }

  burst(n, gap, lo, hi, vol) {
    for (let i = 0; i < n; i++) {
      const id = setTimeout(() => {
        const f = lo + Math.random() * (hi - lo);
        this.noise(f, f * 0.3, 0.065, vol);
        if (i % 2) this.tone(f / 8, f / 16, 0.055, "square", vol * 0.4);
      }, i * gap);
      this.timers.push(id);
    }
  }

  glitch(name) {
    if (this.muted) return;
    switch (name) {
      case "jump":
        this.tone(160, 32, 0.55, "sine", 0.35);
        this.noise(900, 110, 0.35, 0.25);
        this.burst(6, 85, 800, 3800, 0.16);
        break;
      case "start":
        this.noise(240, 3800, 0.42, 0.2);
        this.burst(3, 80, 1400, 4500, 0.12);
        break;
      case "ding":
        [523, 659, 784].forEach((f, i) =>
          this.tone(f, f, 0.12, "square", 0.08, i * 0.08)
        );
        this.burst(2, 70, 2800, 5600, 0.08);
        break;
      case "wipe":
        this.noise(3200, 250, 0.42, 0.22);
        this.burst(4, 90, 500, 2400, 0.12);
        break;
      case "rewind":
        this.tone(860, 200, 0.36, "sawtooth", 0.12);
        this.burst(5, 70, 600, 2800, 0.12);
        break;
      case "err":
        this.tone(220, 175, 0.14, "square", 0.1);
        this.tone(160, 110, 0.18, "square", 0.1, 0.15);
        this.burst(3, 75, 300, 1400, 0.14);
        break;
      case "save":
        this.tone(600, 1200, 0.11, "triangle", 0.18);
        this.burst(2, 60, 2000, 4800, 0.09);
        break;
      case "cut":
      default:
        this.noise(600, 2400, 0.09, 0.1);
        break;
    }
  }

  dispose() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }
}

export const sfx = new SfxEngine();
