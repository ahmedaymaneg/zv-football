// @ts-nocheck
export class Sound {
  ctx: any = null;
  master: any = null;
  crowdGain: any = null;
  noise: any = null;
  enabled = true;
  voiceOn = true;
  lastSpeak = 0;

  init() {
    if (this.ctx) return;
    try {
      const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
      const src = this.ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.6;
      this.crowdGain = this.ctx.createGain();
      this.crowdGain.gain.value = 0.0;
      src.connect(bp); bp.connect(this.crowdGain); this.crowdGain.connect(this.master);
      src.start();
      this.setCrowd(0.05);
    } catch (e) {}
  }
  resume() { try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch (e) {} }
  setCrowd(v: number) {
    if (!this.crowdGain || !this.ctx) return;
    try { this.crowdGain.gain.setTargetAtTime(this.enabled ? v : 0, this.ctx.currentTime, 0.4); } catch (e) {}
  }
  burst(freq: number, q: number, gain: number, dur: number, sweepTo?: number) {
    if (!this.ctx || !this.enabled) return;
    try {
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource(); src.buffer = this.noise;
      const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
      if (sweepTo) bp.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp); bp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + dur + 0.05);
    } catch (e) {}
  }
  tone(freq: number, gain: number, dur: number, type = 'sine', slideTo?: number) {
    if (!this.ctx || !this.enabled) return;
    try {
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator(); o.type = type; o.frequency.value = freq;
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) {}
  }
  kick(power = 1) { this.burst(260 + power * 240, 1.1, 0.26 * power, 0.13); this.tone(120, 0.14 * power, 0.1, 'sine', 60); }
  pass() { this.burst(420, 1.4, 0.13, 0.08); }
  save() { this.burst(900, 0.8, 0.18, 0.12); this.tone(220, 0.09, 0.1, 'triangle'); }
  post() { this.tone(900, 0.2, 0.35, 'triangle', 500); }
  whistle() { this.tone(2350, 0.12, 0.35, 'square', 2100); this.tone(2600, 0.08, 0.35, 'square', 2400); }
  cheer() {
    this.burst(700, 0.5, 0.4, 1.9, 1300);
    this.burst(1800, 0.7, 0.16, 1.6, 2600);
    this.tone(180, 0.09, 1.2, 'sine', 240);
  }
  speak(text: string, force = false) {
    if (!this.voiceOn) return;
    try {
      const S = (window as any).speechSynthesis;
      if (!S) return;
      const now = Date.now();
      if (!force && now - this.lastSpeak < 3200) return;
      const voices = S.getVoices ? S.getVoices() : [];
      const ar = voices.find((v: any) => (v.lang || '').toLowerCase().startsWith('ar'));
      if (!ar) return;
      this.lastSpeak = now;
      S.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = ar; u.lang = ar.lang; u.rate = 1.06; u.pitch = 1; u.volume = 0.95;
      S.speak(u);
    } catch (e) {}
  }
  music: any = null;
  startMusic() {
    if (!this.ctx || this.music) return;
    try {
      const t = this.ctx.currentTime;
      const g = this.ctx.createGain(); g.gain.value = 0.0; g.connect(this.master);
      const filt = this.ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 1400; filt.Q.value = 0.8;
      filt.connect(g);
      const chords = [[220, 277.2, 329.6], [196, 246.9, 293.7], [174.6, 220, 261.6], [196, 246.9, 293.7]];
      const oscs: any[] = [];
      chords.forEach((ch, i) => {
        ch.forEach((f) => {
          const o = this.ctx.createOscillator();
          o.type = 'triangle'; o.frequency.value = f;
          const og = this.ctx.createGain();
          og.gain.value = 0.0;
          o.connect(og); og.connect(filt);
          o.start(t);
          const start = t + i * 4;
          og.gain.setValueAtTime(0.0001, start);
          og.gain.linearRampToValueAtTime(0.055, start + 1.2);
          og.gain.linearRampToValueAtTime(0.0001, start + 3.9);
          oscs.push(o);
        });
      });
      const pulse = this.ctx.createOscillator();
      pulse.type = 'sine'; pulse.frequency.value = 55;
      const pg = this.ctx.createGain(); pg.gain.value = 0.05;
      pulse.connect(pg); pg.connect(this.master); pulse.start(t);
      g.gain.linearRampToValueAtTime(0.5, t + 2);
      this.music = { g, oscs, pulse, filt };
    } catch (e) {}
  }
  stopMusic() {
    try {
      if (!this.music) return;
      const t = this.ctx.currentTime;
      this.music.g.gain.linearRampToValueAtTime(0.0001, t + 0.6);
      const m = this.music;
      this.music = null;
      setTimeout(() => { try { m.oscs.forEach((o: any) => o.stop()); m.pulse.stop(); } catch (e) {} }, 800);
    } catch (e) {}
  }
  setEnabled(on: boolean) {
    this.enabled = on;
    try { if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.1); } catch (e) {}
  }
}
