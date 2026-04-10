// Procedural audio generation using Web Audio API

const AudioContext = window.AudioContext || window.webkitAudioContext;
const ctx = new AudioContext();

// Ensure audio context is started (browsers require user interaction)
export const initAudio = () => {
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
};

const playTone = (freq, type, duration, vol = 0.5) => {
  if (ctx.state === 'suspended') return;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  
  gain.gain.setValueAtTime(vol, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start();
  osc.stop(ctx.currentTime + duration);
};

export const playSlashSound = () => {
  // Swipe sound: short high-pitch noise/triangle burst
  if (ctx.state === 'suspended') return;
  
  const len = 0.15;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(800, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + len);
  
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + len);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start();
  osc.stop(ctx.currentTime + len);
};

export const playHitSound = (type = 'fruit') => {
  if (type === 'fruit') {
    // Satisfying pop/squish sound
    playTone(600, 'sine', 0.1, 0.4);
    setTimeout(() => playTone(800, 'sine', 0.15, 0.3), 50);
  } else {
    // Bad sound (game over setup)
    playTone(150, 'square', 0.5, 0.5);
    setTimeout(() => playTone(100, 'sawtooth', 1.0, 0.6), 100);
  }
};

export const playComboSound = (comboCount) => {
  // Pitch goes up with higher combo
  const baseFreq = 400;
  const freq = baseFreq + (comboCount * 100);
  playTone(freq, 'sine', 0.3, 0.4);
  setTimeout(() => playTone(freq * 1.5, 'sine', 0.4, 0.3), 100);
};

export const playGameOverSound = () => {
  if (ctx.state === 'suspended') return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 2);
  
  gain.gain.setValueAtTime(0.7, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start();
  osc.stop(ctx.currentTime + 2);
};
