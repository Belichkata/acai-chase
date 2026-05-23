export class StreetBeat {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.started = false;
    this.muted = false;
    this.timerId = null;
    this.step = 0;
    this.nextNoteTime = 0;
    this.bpm = 122;
    this.sequenceLength = 16;
  }

  ensureStarted() {
    if (this.started) {
      if (this.ctx?.state === "suspended") {
        this.ctx.resume();
      }
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }

    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.22;
    this.masterGain.connect(this.ctx.destination);

    this.nextNoteTime = this.ctx.currentTime + 0.08;
    this.started = true;
    this.scheduler();
  }

  toggleMuted() {
    this.muted = !this.muted;

    if (!this.masterGain) {
      return this.muted;
    }

    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(
      this.muted ? 0 : 0.22,
      this.ctx.currentTime + 0.08,
    );
    return this.muted;
  }

  scheduler() {
    if (!this.ctx) {
      return;
    }

    const lookAhead = 0.18;
    const stepDuration = (60 / this.bpm) / 2;

    while (this.nextNoteTime < this.ctx.currentTime + lookAhead) {
      this.playStep(this.step, this.nextNoteTime);
      this.nextNoteTime += stepDuration;
      this.step = (this.step + 1) % this.sequenceLength;
    }

    this.timerId = window.setTimeout(() => this.scheduler(), 40);
  }

  playStep(step, time) {
    const kickPattern = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0];
    const snarePattern = [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0];
    const hatPattern = [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1];
    const synthPattern = ["G2", null, "Bb2", null, "C3", null, "Bb2", null, "F2", null, "G2", null, "C3", null, "D3", null];

    if (kickPattern[step]) {
      this.playKick(time);
    }

    if (snarePattern[step]) {
      this.playSnare(time);
    }

    if (hatPattern[step]) {
      this.playHat(time);
    }

    const note = synthPattern[step];
    if (note) {
      this.playBass(note, time, step % 8 === 0 ? 0.24 : 0.18);
    }

    if (step === 15) {
      this.playAccent(time + 0.04);
    }
  }

  playKick(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(170, time);
    osc.frequency.exponentialRampToValueAtTime(46, time + 0.26);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.82, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  playSnare(time) {
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer();

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 1400;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.38, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.17);

    const tone = this.ctx.createOscillator();
    const toneGain = this.ctx.createGain();
    tone.type = "triangle";
    tone.frequency.setValueAtTime(220, time);
    tone.frequency.exponentialRampToValueAtTime(120, time + 0.12);
    toneGain.gain.setValueAtTime(0.22, time);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.15);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    tone.connect(toneGain);
    toneGain.connect(this.masterGain);

    noise.start(time);
    noise.stop(time + 0.2);
    tone.start(time);
    tone.stop(time + 0.15);
  }

  playHat(time) {
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.createNoiseBuffer();

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 7000;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.1, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
    noise.stop(time + 0.05);
  }

  playBass(note, time, duration) {
    const freq = this.noteToFrequency(note);
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    sub.type = "square";
    osc.frequency.setValueAtTime(freq, time);
    sub.frequency.setValueAtTime(freq / 2, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(840, time);
    filter.Q.value = 6;

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.18, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(time);
    sub.start(time);
    osc.stop(time + duration + 0.06);
    sub.stop(time + duration + 0.06);
  }

  playAccent(time) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(880, time);
    osc.frequency.exponentialRampToValueAtTime(1240, time + 0.08);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(0.14, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.14);
  }

  createNoiseBuffer() {
    const length = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    return buffer;
  }

  noteToFrequency(note) {
    const notes = {
      C: 0,
      D: 2,
      E: 4,
      F: 5,
      G: 7,
      A: 9,
      B: 11,
    };

    const match = note.match(/^([A-G])([b#]?)(\d)$/);
    if (!match) {
      return 220;
    }

    const [, name, accidental, octaveRaw] = match;
    let semitone = notes[name];

    if (accidental === "#") {
      semitone += 1;
    } else if (accidental === "b") {
      semitone -= 1;
    }

    const octave = Number(octaveRaw);
    const midi = semitone + (octave + 1) * 12;
    return 440 * 2 ** ((midi - 69) / 12);
  }

  destroy() {
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}
