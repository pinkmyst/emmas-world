// Particles (sparkles, confetti, hearts) and floating score text.

import { rect, px } from './px.js';
import { drawText } from './font.js';
import { drawDiamond } from './diamond.js';

const parts = [];
const floats = [];
const CONF = ['#ff7fb0', '#7fc8ff', '#ffd84d', '#7cd66b', '#b78cf0', '#ff9f43', '#ffffff'];

export function sparkle(x, y, n = 14, colors = ['#ffd84d', '#ffffff', '#fff1a8']) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, sp = 30 + Math.random() * 40;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, g: 60, life: 0.6 + Math.random() * 0.3, t: 0,
      c: colors[i % colors.length], kind: 'star' });
  }
}

export function confetti(n = 80) {
  for (let i = 0; i < n; i++) {
    parts.push({ x: Math.random() * 320, y: -10 - Math.random() * 40, vx: (Math.random() - 0.5) * 30, vy: 20 + Math.random() * 40,
      g: 30, life: 2.6, t: 0, c: CONF[i % CONF.length], kind: 'conf', spin: Math.random() * 6 });
  }
}

export function puff(x, y) {
  for (let i = 0; i < 6; i++) parts.push({ x: x + (Math.random() - 0.5) * 10, y, vx: (Math.random() - 0.5) * 20, vy: -10 - Math.random() * 10,
    g: 0, life: 0.4, t: 0, c: 'rgba(255,255,255,0.8)', kind: 'dot' });
}

// Diamonds bursting out of the present and raining down.
export function gemBurst(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, sp = 70 + Math.random() * 60;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 120, life: 1.6 + Math.random() * 0.5, t: 0, kind: 'gem' });
  }
}

export function floatText(x, y, text, color = '#ffd84d') { floats.push({ x, y, text, color, t: 0 }); }

export function clearFx() { parts.length = 0; floats.length = 0; }

export function updateFx(dt) {
  for (const p of parts) { p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.98; }
  for (let i = parts.length - 1; i >= 0; i--) if (parts[i].t > parts[i].life) parts.splice(i, 1);
  for (const f of floats) f.t += dt;
  for (let i = floats.length - 1; i >= 0; i--) if (floats[i].t > 1) floats.splice(i, 1);
}

export function drawFx(ctx) {
  for (const p of parts) {
    const x = Math.round(p.x), y = Math.round(p.y);
    if (p.kind === 'star') {
      const big = p.t < p.life * 0.5;
      px(ctx, x, y, p.c);
      if (big) { px(ctx, x - 1, y, p.c); px(ctx, x + 1, y, p.c); px(ctx, x, y - 1, p.c); px(ctx, x, y + 1, p.c); }
    } else if (p.kind === 'conf') {
      const flip = Math.sin(p.t * 8 + p.spin) > 0;
      rect(ctx, x, y, flip ? 2 : 1, flip ? 1 : 2, p.c);
    } else if (p.kind === 'gem') {
      drawDiamond(ctx, x - 4, y - 3, 1);
    } else rect(ctx, x, y, 2, 2, p.c);
  }
  for (const f of floats) {
    ctx.save(); ctx.globalAlpha = Math.min(1, 2 - f.t * 2);
    drawText(ctx, f.text, f.x, f.y - f.t * 16, f.color, { align: 'center', outline: '#3a2a3f' });
    ctx.restore();
  }
}
