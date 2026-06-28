export type SoundKind = "rain" | "waves" | "hum" | "forest";

class AudioService {
  private context: AudioContext | null = null;
  private nodes: AudioNode[] = [];
  private timers: ReturnType<typeof setTimeout>[] = [];
  private playing: SoundKind | "beat" | null = null;

  get current() {
    return this.playing;
  }

  stopAll() {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers = [];
    this.nodes.forEach((node) => {
      try {
        if ("stop" in node && typeof node.stop === "function") {
          node.stop();
        }
        node.disconnect();
      } catch {
        // Nodes can already be stopped after quick route changes.
      }
    });
    this.nodes = [];
    window.speechSynthesis?.cancel();
    this.playing = null;
  }

  async startSound(kind: SoundKind) {
    this.stopAll();
    const context = await this.getContext();
    const master = context.createGain();
    master.gain.value = 0.045;
    master.connect(context.destination);
    this.nodes.push(master);

    if (kind === "hum") {
      this.startHum(context, master);
    } else {
      this.startTexture(context, master, kind);
    }

    this.playing = kind;
  }

  async pulseBeat(intervalMs: number) {
    const context = await this.getContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 176;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.24);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.26);
    this.nodes.push(oscillator, gain);
    this.playing = "beat";

    const timer = setTimeout(() => {
      if (this.playing === "beat") {
        void this.pulseBeat(intervalMs);
      }
    }, intervalMs);
    this.timers.push(timer);
  }

  speak(lines: string[], delayMs = 2600) {
    this.stopAll();
    if (!("speechSynthesis" in window)) {
      return;
    }

    const speakLine = (index: number) => {
      if (index >= lines.length) {
        this.playing = null;
        return;
      }
      const utterance = new SpeechSynthesisUtterance(lines[index]);
      utterance.rate = 0.82;
      utterance.pitch = 1.05;
      utterance.volume = 0.7;
      utterance.onend = () => {
        const timer = setTimeout(() => speakLine(index + 1), delayMs);
        this.timers.push(timer);
      };
      window.speechSynthesis.speak(utterance);
    };

    this.playing = "hum";
    speakLine(0);
  }

  private async getContext() {
    if (!this.context) {
      this.context = new AudioContext();
    }
    if (this.context.state === "suspended") {
      await this.context.resume();
    }
    return this.context;
  }

  private startHum(context: AudioContext, master: GainNode) {
    [146.83, 220].forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.34 : 0.14;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      this.nodes.push(oscillator, gain);
    });
  }

  private startTexture(context: AudioContext, master: GainNode, kind: Exclude<SoundKind, "hum">) {
    const bufferSize = context.sampleRate * 2;
    const buffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      output[i] = Math.random() * 2 - 1;
    }

    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = context.createBiquadFilter();
    filter.type = kind === "rain" ? "highpass" : "lowpass";
    filter.frequency.value = kind === "rain" ? 950 : kind === "forest" ? 1200 : 420;

    const wave = context.createOscillator();
    const waveGain = context.createGain();
    wave.type = "sine";
    wave.frequency.value = kind === "waves" ? 0.09 : 0.045;
    waveGain.gain.value = kind === "waves" ? 0.022 : 0.011;
    wave.connect(waveGain);
    waveGain.connect(master.gain);

    noise.connect(filter);
    filter.connect(master);
    noise.start();
    wave.start();
    this.nodes.push(noise, filter, wave, waveGain);
  }
}

export const audioService = new AudioService();
