// Zero-dependency Web Audio API arcade sound synthesizer for Sky Pulse: Cloud9 Arena
export class ArcadeAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== "undefined") {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, dur, type = "sine", vol = 0.12, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  orb(combo) {
    const base = 440 * Math.pow(1.06, Math.min(combo, 14));
    this.tone(base, 0.14, "triangle", 0.14, base * 1.25);
  }

  gold() {
    this.tone(660, 0.12, "sine", 0.15, 990);
    setTimeout(() => this.tone(990, 0.2, "triangle", 0.14, 1320), 65);
  }

  overcharge() {
    this.tone(220, 0.35, "sawtooth", 0.09, 880);
    setTimeout(() => this.tone(554, 0.3, "sine", 0.12, 1108), 80);
  }

  dash() {
    this.tone(320, 0.15, "sine", 0.1, 780);
  }

  hit() {
    this.tone(180, 0.24, "sawtooth", 0.16, 65);
  }

  finish() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.tone(f, 0.22, "triangle", 0.13), i * 85);
    });
  }
}
