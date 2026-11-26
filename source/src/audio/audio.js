// Audio core. Isolated: if Web Audio fails, the game still runs silently.
// Must be unlocked from a tap (browsers block sound before a user gesture).

import { config } from '../config.js';

export const A = { ctx: null, master: null, music: null, sfx: null, noise: null, ok: false, musicOn: true, sfxOn: true };

export function unlockAudio() {
  try {
    if (!A.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      A.ctx = new AC();
      A.master = A.ctx.createGain(); A.master.gain.value = config.sound.master; A.master.connect(A.ctx.destination);
      A.music = A.ctx.createGain(); A.music.gain.value = A.musicOn ? config.sound.music : 0; A.music.connect(A.master);
      A.sfx = A.ctx.createGain(); A.sfx.gain.value = A.sfxOn ? config.sound.sfx : 0; A.sfx.connect(A.master);
      const len = A.ctx.sampleRate * 0.5, buf = A.ctx.createBuffer(1, len, A.ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      A.noise = buf;
      A.ok = true;
    }
    if (A.ctx.state === 'suspended') A.ctx.resume();
    return true;
  } catch (e) { A.ok = false; return false; }
}

export function setMusicOn(on) { A.musicOn = on; try { if (A.music) A.music.gain.value = on ? config.sound.music : 0; } catch (e) { /* silent */ } }
export function setSfxOn(on) { A.sfxOn = on; try { if (A.sfx) A.sfx.gain.value = on ? config.sound.sfx : 0; } catch (e) { /* silent */ } }

export const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

let pulse = null;
function pulseWave() {
  if (pulse) return pulse;
  const n = 32, re = new Float32Array(n), im = new Float32Array(n);
  for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * 0.25);
  pulse = A.ctx.createPeriodicWave(re, im);
  return pulse;
}

// One synth note. type: 'square' | 'triangle' | 'sine' | 'sawtooth' | 'pulse'
export function tone(dest, type, freq, t, dur, vol, slideTo = null, attack = 0.005) {
  if (!A.ok) return;
  const o = A.ctx.createOscillator(), g = A.ctx.createGain();
  if (type === 'pulse') o.setPeriodicWave(pulseWave()); else o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest);
  o.start(t); o.stop(t + dur + 0.02);
}

export function noise(dest, t, dur, vol, hp = 6000) {
  if (!A.ok) return;
  const s = A.ctx.createBufferSource(), f = A.ctx.createBiquadFilter(), g = A.ctx.createGain();
  s.buffer = A.noise; f.type = 'highpass'; f.frequency.value = hp;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(dest);
  s.start(t); s.stop(t + dur + 0.02);
}

export function kick(dest, t, vol = 0.5) { tone(dest, 'sine', 150, t, 0.16, vol, 45); }
