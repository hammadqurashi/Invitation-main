let sharedAudioCtx: AudioContext | null = null;
const audioFiles = new Map<string, HTMLAudioElement>();

function playAudioFile(path: string, fallback: () => void): void {
  try {
    let audio = audioFiles.get(path);
    if (!audio) {
      audio = new Audio(path);
      audio.preload = 'auto';
      audioFiles.set(path, audio);
    }

    audio.currentTime = 0;
    void audio.play().catch(fallback);
  } catch {
    fallback();
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function unlockAudio(): void {
  try {
    getAudioContext();
  } catch {
    // Ignore audio unlock errors on restricted devices
  }
}

function playBellNote(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  peakGain: number,
): void {
  const fundamental = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freq, startTime);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq * 2, startTime);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.18, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.022);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  fundamental.connect(gain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(gain);
  gain.connect(ctx.destination);

  fundamental.start(startTime);
  harmonic.start(startTime);
  fundamental.stop(startTime + duration + 0.05);
  harmonic.stop(startTime + duration + 0.05);
}

function playPetalWhoosh(ctx: AudioContext, startTime: number): void {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * 0.55);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.setValueAtTime(1.8, startTime);
  filter.frequency.setValueAtTime(550, startTime);
  filter.frequency.exponentialRampToValueAtTime(2600, startTime + 0.45);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(0.055, startTime + 0.12);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.52);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(startTime);
  noise.stop(startTime + 0.55);
}

/**
 * Plays a shimmering wedding harp & sparkle chime paired with a soft petal-flush breeze
 * when the scratch card reveals the date and flowers bloom outward.
 */
export function playFlowerFlushSound(): void {
  playAudioFile('/Flowers%20Flush.mp3', playFlowerFlushSynth);
}

function playFlowerFlushSynth(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.01;

    // Gentle airy floral flush breeze
    playPetalWhoosh(ctx, now);

    // Warm ascending Cmaj9 wedding harp arpeggio
    const arpNotes = [
      { freq: 523.25, offset: 0.0, dur: 1.35, vol: 0.12 }, // C5
      { freq: 659.25, offset: 0.08, dur: 1.35, vol: 0.12 }, // E5
      { freq: 783.99, offset: 0.16, dur: 1.4, vol: 0.13 }, // G5
      { freq: 987.77, offset: 0.24, dur: 1.45, vol: 0.12 }, // B5
      { freq: 1174.66, offset: 0.33, dur: 1.55, vol: 0.11 }, // D6
      { freq: 1567.98, offset: 0.43, dur: 1.7, vol: 0.11 }, // G6
    ];

    arpNotes.forEach((n) => {
      playBellNote(ctx, n.freq, now + n.offset, n.dur, n.vol);
    });

    // Delicate trailing golden sparkle twinkles
    const sparkles = [
      { freq: 1975.53, offset: 0.56, dur: 0.9, vol: 0.05 }, // B6
      { freq: 2349.32, offset: 0.72, dur: 0.95, vol: 0.045 }, // D7
      { freq: 2637.02, offset: 0.9, dur: 1.0, vol: 0.04 }, // E7
    ];

    sparkles.forEach((s) => {
      playBellNote(ctx, s.freq, now + s.offset, s.dur, s.vol);
    });
  } catch {
    // Ignore audio playback errors
  }
}

/**
 * Plays a soft 3-note welcoming chime when the envelope opens.
 */
export function playEnvelopeOpenSound(): void {
  playAudioFile('/Envlope%20Open.mp3', playEnvelopeOpenSynth);
}

function playEnvelopeOpenSynth(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;

    playBellNote(ctx, 523.25, now, 1.0, 0.07); // C5
    playBellNote(ctx, 659.25, now + 0.11, 1.05, 0.07); // E5
    playBellNote(ctx, 783.99, now + 0.22, 1.2, 0.08); // G5
  } catch {
    // Ignore audio playback errors
  }
}
