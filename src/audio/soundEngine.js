// Web Audio API Procedural Sound Engine for BOBBER BAY

let audioCtx = null;
let bgmGainNode = null;
let isMuted = false;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setMuted(muted) {
  isMuted = muted;
  if (bgmGainNode) {
    bgmGainNode.gain.value = isMuted ? 0 : 0.15;
  }
}

// Simple Tone Helper
function playTone(freq, duration = 0.2, type = 'sine', startVol = 0.3, endVol = 0.001) {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(startVol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(Math.max(endVol, 0.0001), ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.error(e);
  }
}

// Button Click / Tap Bounce Sound
export function playUiClickSFX() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);

  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.08);
}

// Cast Charging Pitch SFX
export function playCastChargeSFX(level) {
  if (isMuted) return;
  const baseFreq = 220 + level * 120;
  playTone(baseFreq, 0.15, 'sine', 0.2, 0.01);
}

// Cast Water Splash SFX
export function playWaterSplashSFX() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const bufferSize = ctx.sampleRate * 0.3;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(800, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.4, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start();
}

// Bite Alert Cue Exclamation SFX
export function playBiteCueSFX() {
  if (isMuted) return;
  playTone(880, 0.1, 'square', 0.3, 0.01);
  setTimeout(() => playTone(1174, 0.15, 'sine', 0.4, 0.01), 80);
}

// Reel Tap Ratchet SFX
export function playReelTapSFX() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  const randomFreq = 300 + Math.random() * 150;
  osc.frequency.setValueAtTime(randomFreq, ctx.currentTime);

  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.04);
}

// Precise Wind Ambient Sound (Played every 110s)
export function playAmbientWindSFX() {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const bufferSize = ctx.sampleRate * 3.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(600, ctx.currentTime + 1.8);
    filter.frequency.linearRampToValueAtTime(250, ctx.currentTime + 3.5);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 1.5);
    gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 3.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
  } catch (e) {
    console.error(e);
  }
}

// Bird Squawk / Scare Away SFX
export function playBirdScareSFX() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(1200, ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(1800, ctx.currentTime + 0.1);
  osc.frequency.linearRampToValueAtTime(900, ctx.currentTime + 0.25);

  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.25);
}

// Distant Ship Horn SFX
export function playShipHornSFX() {
  if (isMuted) return;
  const ctx = getAudioContext();
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'sawtooth';

  osc1.frequency.setValueAtTime(110, ctx.currentTime);
  osc2.frequency.setValueAtTime(138.5, ctx.currentTime);

  gain.gain.setValueAtTime(0.01, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.3);
  gain.gain.linearRampToValueAtTime(0.20, ctx.currentTime + 1.5);
  gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 2.2);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start();
  osc2.start();
  osc1.stop(ctx.currentTime + 2.2);
  osc2.stop(ctx.currentTime + 2.2);
}

// Tier Catch Reveal Escalating SFX
export function playTierCatchSFX(tierId) {
  if (isMuted) return;
  const ctx = getAudioContext();

  switch (tierId) {
    case 'COMMON': {
      playTone(300, 0.1, 'sine', 0.2, 0.01);
      setTimeout(() => playTone(523.25, 0.2, 'sine', 0.25, 0.01), 100);
      break;
    }
    case 'UNCOMMON': {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        setTimeout(() => playTone(freq, 0.25, 'sine', 0.3, 0.01), idx * 80);
      });
      break;
    }
    case 'BEST': {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        setTimeout(() => playTone(freq, 0.3, 'triangle', 0.35, 0.01), idx * 90);
      });
      break;
    }
    case 'RARE': {
      playTone(130.81, 0.4, 'triangle', 0.5, 0.01);
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      notes.forEach((freq, idx) => {
        setTimeout(() => playTone(freq, 0.35, 'sine', 0.35, 0.01), idx * 80 + 50);
      });
      break;
    }
    case 'EPIC': {
      playTone(130.81, 0.5, 'triangle', 0.6, 0.01);
      const notes = [392.0, 523.25, 659.25, 783.99, 1046.5, 1567.98];
      notes.forEach((freq, idx) => {
        setTimeout(() => playTone(freq, 0.4, 'triangle', 0.4, 0.01), idx * 70);
      });
      break;
    }
    case 'LEGEND': {
      const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
      chord.forEach(freq => playTone(freq, 1.2, 'sawtooth', 0.2, 0.001));
      setTimeout(() => playTone(1046.5, 0.8, 'sine', 0.5, 0.01), 300);
      break;
    }
    case 'MYTHOS': {
      playTone(65.41, 1.5, 'sawtooth', 0.7, 0.001);
      const chord = [329.63, 415.3, 493.88, 659.25, 830.61];
      chord.forEach(freq => playTone(freq, 1.5, 'sine', 0.25, 0.001));
      break;
    }
    case 'SECRET': {
      playTone(55.0, 2.0, 'sawtooth', 0.8, 0.001);
      const arpeggio = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
      arpeggio.forEach((freq, idx) => {
        setTimeout(() => playTone(freq, 0.8, 'sine', 0.4, 0.001), idx * 60);
      });
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 300]);
      }
      break;
    }
    default:
      playTone(440, 0.2);
  }
}
