// The present that pops up every 7000 points. The game waits (timer frozen) until it's tapped;
// it opens with a burst of 1-20 blue diamonds, which are saved straight away.

import { rect } from '../art/px.js';
import { drawText } from '../art/font.js';
import { drawPresent, drawDiamond, drawDiamondCount } from '../art/diamond.js';
import { gemBurst, sparkle } from '../art/fx.js';
import { rollDiamonds } from '../game/diamonds.js';
import { loadSettings, saveSettings } from '../store.js';
import { sfx } from '../audio/sfx.js';

const CX = 160, BOTTOM = 116, SIZE = 52, OPEN_TIME = 2.6;

export function createPresent() {
  const p = {
    active: false, phase: 'pop', t: 0, n: 0, total: 0,

    start() { p.active = true; p.phase = 'pop'; p.t = 0; p.n = 0; sfx.go(); },

    // returns 'done' once the diamonds have finished raining
    update(dt) {
      if (!p.active) return null;
      p.t += dt;
      if (p.phase === 'open' && p.t > OPEN_TIME) { p.active = false; return 'done'; }
      return null;
    },

    // tap anywhere on (or near) the box to open it; returns the diamonds won, or 0
    tap(x, y) {
      if (!p.active || p.phase !== 'pop' || p.t < 0.3) return 0;
      if (Math.abs(x - CX) > SIZE / 2 + 18 || y < BOTTOM - SIZE - 30 || y > BOTTOM + 10) return 0;
      p.n = rollDiamonds(Math.random);
      const st = loadSettings();
      st.diamonds = (st.diamonds || 0) + p.n; saveSettings(st);
      p.total = st.diamonds;
      p.phase = 'open'; p.t = 0;
      gemBurst(CX, BOTTOM - 30, Math.min(20, p.n + 4)); sparkle(CX, BOTTOM - 40, 18);
      sfx.best();
      return p.n;
    },

    draw(ctx, time) {
      if (!p.active) return;
      rect(ctx, 0, 0, 320, 180, 'rgba(42,28,48,0.55)');
      if (p.phase === 'pop') {
        const grow = Math.min(1, p.t / 0.3), size = Math.round(12 + (SIZE - 12) * (grow < 1 ? grow * 1.1 : 1));
        const shake = Math.floor(time * 1.4) % 2 === 0 ? Math.round(Math.sin(time * 30) * 2) : 0;
        rays(ctx, time, 0.25);
        drawPresent(ctx, CX, BOTTOM, size, 0, shake);
        drawText(ctx, 'A PRESENT!', CX, 14, '#ffd84d', { align: 'center', scale: 2, outline: '#3a2a3f', wave: time });
        if (Math.sin(time * 6) > -0.3) drawText(ctx, 'TAP IT TO OPEN!', CX, 128, '#ffffff', { align: 'center', outline: '#3a2a3f' });
        drawText(ctx, 'THE TIMER IS WAITING', CX, 140, '#cfe6ff', { align: 'center', outline: '#3a2a3f' });
      } else {
        rays(ctx, time, 0.5);
        drawPresent(ctx, CX, BOTTOM, SIZE, Math.min(1, p.t / 0.45), 0);
        const pop = Math.min(1, p.t / 0.3);
        drawDiamond(ctx, CX - 40, 18, 2);
        drawText(ctx, '+' + p.n, CX - 16, 18 + (1 - pop) * 10, '#7fd4ff', { scale: 2, outline: '#3a2a3f' });
        drawText(ctx, p.n === 1 ? 'DIAMOND!' : 'DIAMONDS!', CX + 16, 22, '#ffffff', { outline: '#3a2a3f' });
        drawDiamondCount(ctx, CX - 20, 128, p.total);
        drawText(ctx, 'SAVED', CX + 12, 128, '#cfe6ff', { outline: '#3a2a3f' });
      }
    },
  };
  return p;
}

function rays(ctx, t, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = '#fff3a0';
  for (let i = 0; i < 12; i++) {
    const a = t * 0.6 + (i * Math.PI) / 6;
    for (let r = 20; r < 110; r += 2) ctx.fillRect(Math.round(CX + Math.cos(a) * r), Math.round(BOTTOM - 30 + Math.sin(a) * r), 2, 2);
  }
  ctx.restore();
}
