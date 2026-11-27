import { AudioProject } from '../types/media';

/**
 * Lightweight Web Audio API Synthesizer Fallback.
 * Ensures audio spot cards produce rich, musical stereo sound design even if external
 * audio CDNs are unreachable or offline during local evaluation.
 */
export class StudioSynthEngine {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private step = 0;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = 0.25;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(volume: number, muted: boolean) {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(muted ? 0 : Math.max(0, Math.min(1, volume)) * 0.32, this.ctx.currentTime, 0.04);
    }
  }

  public start(preset: AudioProject['synthPreset'], volume = 0.8, muted = false) {
    this.stop();
    this.ensureContext();
    if (!this.ctx || !this.gainNode) return;

    this.setVolume(volume, muted);
    this.isPlaying = true;
    this.step = 0;

    const scales: Record<AudioProject['synthPreset'], number[]> = {
      'spot-institucional': [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 293.66],
      'paisagem-binaural': [174.61, 220.0, 261.63, 329.63, 349.23, 261.63],
      'vinheta-podcast': [293.66, 369.99, 440.0, 554.37, 587.33, 440.0],
    };

    const notes = scales[preset];
    const tempoMs = preset === 'paisagem-binaural' ? 680 : preset === 'vinheta-podcast' ? 240 : 340;

    const triggerNote = () => {
      if (!this.isPlaying || !this.ctx || !this.gainNode) return;
      const now = this.ctx.currentTime;
      const freq = notes[this.step % notes.length];

      const osc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const panner = this.ctx.createStereoPanner();

      osc.type = preset === 'paisagem-binaural' ? 'sine' : 'triangle';
      subOsc.type = 'sine';

      osc.frequency.setValueAtTime(freq, now);
      subOsc.frequency.setValueAtTime(freq * 0.5, now);

      panner.pan.setValueAtTime(Math.sin(this.step * 0.9) * 0.45, now);

      const duration = tempoMs / 1000 * 1.4;
      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.55, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(noteGain);
      subOsc.connect(noteGain);
      noteGain.connect(panner);
      panner.connect(this.gainNode);

      osc.start(now);
      subOsc.start(now);
      osc.stop(now + duration + 0.05);
      subOsc.stop(now + duration + 0.05);

      this.step += 1;
    };

    triggerNote();
    this.intervalId = window.setInterval(triggerNote, tempoMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

