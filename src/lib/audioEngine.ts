/**
 * Gentle Audio Engine:
 * - Default: 100% offline Web Audio API Music Box + Chimes/Paper/Breath SFX
 * - Optional: Plays a custom user-uploaded MP3/audio track on loop with gentle fade-in
 */

class GentleAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private bgmTimer: number | null = null;
  private isPlayingBgm = false;
  private noteIndex = 0;

  // Custom MP3 HTMLAudioElement support
  private customAudioEl: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;

  private readonly melody: Array<[number, number]> = [
    [261.63, 420],
    [261.63, 240],
    [293.66, 620],
    [261.63, 620],
    [349.23, 620],
    [329.63, 1100],

    [261.63, 420],
    [261.63, 240],
    [293.66, 620],
    [261.63, 620],
    [392.0, 620],
    [349.23, 1100],

    [261.63, 420],
    [261.63, 240],
    [523.25, 620],
    [440.0, 620],
    [349.23, 620],
    [329.63, 620],
    [293.66, 980],

    [466.16, 420],
    [466.16, 240],
    [440.0, 620],
    [349.23, 620],
    [392.0, 620],
    [349.23, 1500],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setCustomAudioBlob(blob: Blob | null): void {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = '';
      this.customAudioEl = null;
    }
    if (this.customAudioUrl) {
      URL.revokeObjectURL(this.customAudioUrl);
      this.customAudioUrl = null;
    }

    if (blob) {
      this.customAudioUrl = URL.createObjectURL(blob);
      const audio = new Audio(this.customAudioUrl);
      audio.loop = true;
      audio.volume = 0.42;
      audio.muted = this.isMuted;
      this.customAudioEl = audio;

      // Stop built-in music box timer if running, and start custom MP3 if already active
      if (this.bgmTimer !== null) {
        window.clearTimeout(this.bgmTimer);
        this.bgmTimer = null;
      }
      if (this.isPlayingBgm && !this.isMuted) {
        void audio.play().catch(() => {
          // Will play on next user interaction
        });
      }
    } else if (this.isPlayingBgm && this.bgmTimer === null) {
      this.scheduleNextNote();
    }
  }

  public unlockAndStartBgm(): void {
    this.ensureContext();
    this.isPlayingBgm = true;

    if (this.customAudioEl) {
      this.customAudioEl.muted = this.isMuted;
      if (!this.isMuted) {
        void this.customAudioEl.play().catch(() => {});
      }
      return;
    }

    if (this.bgmTimer === null) {
      this.scheduleNextNote();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.customAudioEl) {
      this.customAudioEl.muted = this.isMuted;
      if (!this.isMuted && this.isPlayingBgm) {
        void this.customAudioEl.play().catch(() => {});
      }
    }
    if (!this.isMuted) {
      this.ensureContext();
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private scheduleNextNote(): void {
    if (!this.isPlayingBgm || this.customAudioEl) return;
    const [freq, duration] = this.melody[this.noteIndex];
    if (!this.isMuted) {
      this.playMusicBoxTone(freq, duration / 1000, 0.045);
    }
    this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    this.bgmTimer = window.setTimeout(() => {
      this.scheduleNextNote();
    }, duration + 60);
  }

  private playMusicBoxTone(freq: number, durationSec: number, peakGain: number): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(durationSec, 0.5) + 0.45);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(peakGain * 0.16, now + 0.02);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(ctx.destination);
    harmonicGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(durationSec, 0.5) + 0.5);
    harmonic.stop(now + 0.4);
  }

  public playTypeTick(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 + Math.random() * 120, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.012, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playStarChime(step = 0): void {
    const scale = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const freq = scale[step % scale.length];
    this.playMusicBoxTone(freq, 0.7, 0.07);
  }

  public playPaperFlip(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playSoftBreath(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const bufferSize = ctx.sampleRate * 0.7;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.65);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.68);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + 0.7);
  }

  public playCelebrationChord(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playMusicBoxTone(freq, 0.9, 0.055);
      }, i * 95);
    });
  }

  public stop(): void {
    this.isPlayingBgm = false;
    if (this.bgmTimer !== null) {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
    }
  }
}

export const audioEngine = new GentleAudioEngine();
