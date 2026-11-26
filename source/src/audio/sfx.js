// Sound effects. Every function is safe to call when audio is off or broken.

import { A, tone, noise, midi } from './audio.js';

function safe(fn) { return (...a) => { try { if (A.ok) fn(A.ctx.currentTime, ...a); } catch (e) { /* silent */ } }; }

export const sfx = {
  pick: safe((t) => { tone(A.sfx, 'square', 520, t, 0.08, 0.08, 900); }),
  drop: safe((t) => { tone(A.sfx, 'triangle', 300, t, 0.08, 0.1, 180); }),
  correct: safe((t, n = 0) => {
    const base = 72 + Math.min(n, 5) * 2;
    tone(A.sfx, 'square', midi(base), t, 0.1, 0.08);
    tone(A.sfx, 'square', midi(base + 4), t + 0.07, 0.1, 0.08);
    tone(A.sfx, 'square', midi(base + 7), t + 0.14, 0.18, 0.08);
    noise(A.sfx, t + 0.14, 0.12, 0.04, 9000);
  }),
  wrong: safe((t) => { tone(A.sfx, 'square', 220, t, 0.12, 0.07); tone(A.sfx, 'square', 165, t + 0.12, 0.18, 0.07); }),
  tick: safe((t, urgent) => { tone(A.sfx, 'square', urgent ? 1320 : 990, t, 0.04, 0.05); }),
  clear: safe((t) => {
    [72, 76, 79, 84, 79, 84, 88].forEach((n, i) => tone(A.sfx, 'square', midi(n), t + i * 0.09, 0.14, 0.07));
    tone(A.sfx, 'triangle', midi(48), t, 0.7, 0.15);
  }),
  go: safe((t) => { tone(A.sfx, 'square', midi(79), t, 0.08, 0.07); tone(A.sfx, 'square', midi(84), t + 0.09, 0.2, 0.08); }),
  ready: safe((t) => { tone(A.sfx, 'triangle', midi(67), t, 0.12, 0.1); }),
  over: safe((t) => { [72, 67, 64, 60].forEach((n, i) => tone(A.sfx, 'square', midi(n), t + i * 0.16, 0.2, 0.07)); }),
  best: safe((t) => { [72, 76, 79, 84, 88, 91].forEach((n, i) => tone(A.sfx, 'square', midi(n), t + i * 0.07, 0.12, 0.06)); }),
  click: safe((t) => { tone(A.sfx, 'square', 700, t, 0.04, 0.05); }),
};
