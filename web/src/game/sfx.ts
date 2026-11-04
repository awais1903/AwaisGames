// Tiny WebAudio sound effects (no audio files needed).
let ctx: AudioContext | null = null;
export const sfx = { enabled: true };

const tone = (freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.06, delay = 0) => {
  if (!sfx.enabled) return;
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    ctx = ctx || new AC();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur);
  } catch {
    /* ignore */
  }
};

export const playClick = () => tone(660, 0.07, 'triangle');
export const playConfirm = () => { tone(520, 0.1, 'square', 0.04); tone(780, 0.14, 'square', 0.04, 0.09); };
export const playClaim = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.07, i * 0.09)); };
