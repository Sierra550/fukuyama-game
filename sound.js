export class Sound {
  constructor() {
    this.context = null;
  }

  ensure() {
    if (!this.context) {
      this.context = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  tone(frequency, duration, type = "square", volume = 0.035) {
    this.ensure();
    if (this.context.state === "suspended") this.context.resume();
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + duration);
    oscillator.connect(gain).connect(this.context.destination);
    oscillator.start();
    oscillator.stop(this.context.currentTime + duration);
  }

  slash() { this.tone(180, 0.08, "sawtooth", 0.025); }
  hit() { this.tone(72, 0.12, "square", 0.04); }
  kill() { this.tone(110, 0.18, "triangle", 0.04); }
  win() {
    [262, 330, 392, 523].forEach((note, i) => {
      setTimeout(() => this.tone(note, 0.25, "triangle", 0.04), i * 140);
    });
  }
}
