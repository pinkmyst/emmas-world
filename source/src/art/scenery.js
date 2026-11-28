// Shared scenery pieces for the famous places: trees, palms, buildings, snow, stars, bunting, clouds.

import { rect, px, ellipse, disc, dither, shade } from './px.js';

export const INK = '#3a2a3f';

// Keep scattered decorations away from where people stand and their name signs.
export function clearOf(spots, x, y, pad = 30) {
  return !spots.some((s) => Math.abs(s.x - x) < pad && y > s.y - 30 && y < s.y + 16);
}

export function cloud(ctx, x, y, s = 1, c = '#ffffff') {
  ellipse(ctx, x, y, 12 * s, 4 * s, c); ellipse(ctx, x - 6 * s, y + 1, 7 * s, 3 * s, c);
  disc(ctx, x + 3 * s, y - 3 * s, 5 * s, c); rect(ctx, x - 12 * s, y + 3 * s, 24 * s, 1, shade(c, -0.1));
}

export function driftClouds(ctx, t, list, speed = 3) {
  for (const c of list) cloud(ctx, ((c.x + t * speed * c.s) % 380) - 30, c.y, c.s, c.c);
}

export function pine(ctx, x, y, h, snow = false, c = '#3c7f52') {
  rect(ctx, x - 1, y + h - 3, 3, 4, '#6b4229');
  const layers = 3, lh = Math.round(h / layers);
  for (let i = 0; i < layers; i++) {
    const top = y + i * lh * 0.75, w = 3 + i * 3 + Math.round(h / 8);
    for (let j = 0; j < lh; j++) {
      const ww = Math.round((w * (j + 1)) / lh);
      rect(ctx, x - ww - 1, top + j, ww * 2 + 3, 1, INK);
      rect(ctx, x - ww, top + j, ww * 2 + 1, 1, j % 3 === 2 ? shade(c, -0.15) : c);
      if (snow && j < 2) rect(ctx, x - ww, top + j, ww * 2 + 1, 1, '#ffffff');
    }
    if (snow) rect(ctx, x - w + 1, top + lh - 1, w * 2 - 1, 1, '#eaf3ff');
  }
}

export function palm(ctx, x, y, h, lean = 1) {
  for (let i = 0; i < h; i++) {
    const cx = x + Math.round(Math.sin(i / h * 1.2) * 4 * lean);
    rect(ctx, cx - 2, y + h - i, 4, 1, i % 4 === 0 ? '#8a5a3b' : '#a87a4e'); px(ctx, cx - 2, y + h - i, INK); px(ctx, cx + 2, y + h - i, INK);
  }
  const tx = x + Math.round(Math.sin(1.2) * 4 * lean), ty = y;
  const fronds = [[-14, 4], [-10, -4], [0, -7], [10, -4], [14, 4], [-6, 7], [6, 7]];
  for (const [dx, dy] of fronds) {
    for (let k = 0; k <= 10; k++) {
      const fx = tx + Math.round(dx * k / 10), fy = ty + Math.round(dy * k / 10 + (k * k) / 30);
      rect(ctx, fx - 1, fy - 1, 3, 3, INK);
    }
  }
  for (const [dx, dy] of fronds) {
    for (let k = 0; k <= 10; k++) {
      const fx = tx + Math.round(dx * k / 10), fy = ty + Math.round(dy * k / 10 + (k * k) / 30);
      rect(ctx, fx, fy, 1 + (k < 7 ? 1 : 0), 1, k % 2 ? '#4f9e3d' : '#6fc252');
    }
  }
  disc(ctx, tx - 1, ty + 2, 2, '#8a5a3b'); disc(ctx, tx + 2, ty + 2, 2, '#6b4229');
}

// A building with a grid of windows. lit: window colour; roof: optional roof colour band.
export function building(ctx, x, y, w, h, c, lit, opt = {}) {
  rect(ctx, x - 1, y - 1, w + 2, h + 1, INK);
  rect(ctx, x, y, w, h, c);
  rect(ctx, x + w - 2, y, 2, h, shade(c, -0.12));
  rect(ctx, x, y, w, 1, shade(c, 0.25));
  const ww = opt.ww || 3, wh = opt.wh || 4, gx = opt.gx || 3, gy = opt.gy || 4;
  for (let yy = y + (opt.top || 4); yy + wh < y + h - (opt.bottom || 2); yy += wh + gy) {
    for (let xx = x + 3; xx + ww <= x + w - 3; xx += ww + gx) {
      const on = opt.rnd ? opt.rnd() < (opt.on ?? 0.7) : true;
      rect(ctx, xx, yy, ww, wh, on ? lit : shade(c, -0.3));
    }
  }
  if (opt.roof) { rect(ctx, x - 2, y - 3, w + 4, 3, opt.roof); rect(ctx, x - 2, y - 4, w + 4, 1, INK); }
}

export function stars(ctx, rnd, n, maxY, colors = ['#ffffff', '#fff6c8', '#cfe6ff']) {
  for (let i = 0; i < n; i++) px(ctx, Math.floor(rnd() * 320), Math.floor(rnd() * maxY), colors[i % colors.length]);
}

export function twinkle(ctx, t, pts, c = '#ffffff') {
  pts.forEach(([x, y], i) => {
    const on = Math.sin(t * 3 + i * 1.7) > 0.4;
    if (on) { px(ctx, x, y, c); px(ctx, x - 1, y, c); px(ctx, x + 1, y, c); px(ctx, x, y - 1, c); px(ctx, x, y + 1, c); }
  });
}

export function snowfall(ctx, t, n = 50, speed = 14) {
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) {
    const x = (i * 53 + Math.sin(t * 0.8 + i) * 6 + 400) % 320;
    const y = (i * 37 + t * speed * (0.6 + (i % 3) * 0.25)) % 150;
    ctx.fillRect(Math.round(x), Math.round(y), i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 2 : 1);
  }
}

// String of little triangle flags between two points, gently swaying.
export function bunting(ctx, x0, x1, y, colors, t = 0, sag = 6) {
  const n = Math.floor((x1 - x0) / 9);
  for (let i = 0; i <= n * 9; i++) { const k = i / (n * 9); px(ctx, x0 + i, y + Math.round(Math.sin(k * Math.PI) * sag), INK); }
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n, fx = x0 + Math.round(k * (x1 - x0)), fy = y + 1 + Math.round(Math.sin(k * Math.PI) * sag);
    const sw = Math.round(Math.sin(t * 2 + i) * 0.6), c = colors[i % colors.length];
    rect(ctx, fx - 3, fy, 7, 2, c); rect(ctx, fx - 2 + sw, fy + 2, 5, 1, c); rect(ctx, fx - 1 + sw, fy + 3, 3, 1, c); px(ctx, fx + sw, fy + 4, c);
  }
}

export function ground(ctx, y, c, cd, cl, rnd, bits = 200) {
  rect(ctx, 0, y, 320, 180 - y, c);
  for (let i = 0; i < bits; i++) {
    const x = rnd() * 320 | 0, yy = y + 2 + rnd() * (150 - y) | 0;
    px(ctx, x, yy, rnd() < 0.6 ? cd : cl);
  }
}

export function cobbles(ctx, y0, y1, c, cd) {
  rect(ctx, 0, y0, 320, y1 - y0, c);
  for (let y = y0 + 3, r = 0; y < y1; y += 5, r++) {
    rect(ctx, 0, y, 320, 1, cd);
    for (let x = (r % 2) * 4; x < 320; x += 8) rect(ctx, x, y - 4, 1, 4, cd);
  }
}

export function lamp(ctx, x, y, h, glow = false) {
  rect(ctx, x, y, 2, h, INK); rect(ctx, x - 2, y + h - 1, 6, 2, INK);
  rect(ctx, x - 2, y - 5, 6, 5, INK); rect(ctx, x - 1, y - 4, 4, 3, glow ? '#fff1a8' : '#ffe9a0');
  if (glow) dither(ctx, x - 4, y - 7, 10, 9, 'rgba(255,241,168,0.45)');
}

export function sparkleDot(ctx, x, y, c) { px(ctx, x, y, c); px(ctx, x - 1, y, c); px(ctx, x + 1, y, c); px(ctx, x, y - 1, c); px(ctx, x, y + 1, c); }
