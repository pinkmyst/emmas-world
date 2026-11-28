// London (Big Ben, red bus, phone box) and Egypt (pyramids, sphinx, camel, palm oasis).

import { rect, px, ellipse, disc, dither, bands, seeded, shade } from './px.js';
import { INK, building, cobbles, driftClouds, lamp, palm, clearOf } from './scenery.js';

// ---------- LONDON ----------
const STONE = '#d8c08e', STONE_D = '#b89f6c';
function bigBen(ctx, x) {
  // tower body
  rect(ctx, x - 13, 22, 26, 58, INK); rect(ctx, x - 12, 23, 24, 57, STONE);
  for (let y = 46; y < 80; y += 6) for (let i = -9; i < 9; i += 4) rect(ctx, x + i, y, 2, 4, STONE_D);
  rect(ctx, x + 10, 23, 2, 57, STONE_D);
  // clock face block
  rect(ctx, x - 14, 22, 28, 22, INK); rect(ctx, x - 13, 23, 26, 20, '#e8d3a2');
  disc(ctx, x, 33, 9, INK); disc(ctx, x, 33, 8, '#fffbea');
  for (let a = 0; a < 12; a++) px(ctx, x + Math.round(Math.cos(a * Math.PI / 6) * 7), 33 + Math.round(Math.sin(a * Math.PI / 6) * 7), INK);
  // spire roof
  for (let y = 0; y < 18; y++) { const w = Math.max(1, 13 - Math.floor(y * 0.75)); rect(ctx, x - w - 1, 22 - y, w * 2 + 2, 1, INK); rect(ctx, x - w, 22 - y, w * 2, 1, y % 4 === 3 ? '#4a6a5a' : '#5d7f6c'); }
  rect(ctx, x - 1, 0, 2, 5, INK);
}

export function drawLondonStatic(ctx, spots) {
  const rnd = seeded(83);
  bands(ctx, 0, 0, 320, 80, ['#8fb5d9', '#a3c3e2', '#b8d2ea', '#cde0f2']);
  // Parliament buildings, the river and bridge rail
  building(ctx, 0, 50, 120, 30, STONE, '#8a9ab8', { ww: 2, wh: 6, gx: 4, gy: 4, top: 4 });
  building(ctx, 168, 52, 152, 28, STONE, '#8a9ab8', { ww: 2, wh: 6, gx: 4, gy: 4, top: 4 });
  for (let x = 4; x < 320; x += 12) { if (x > 116 && x < 170) continue; rect(ctx, x, 45, 3, 6, INK); rect(ctx, x + 1, 44, 1, 2, INK); rect(ctx, x, 46, 2, 5, STONE_D); }
  bigBen(ctx, 140);
  // the London Eye wheel on the right
  const ex = 270, ey = 30;
  for (let a = 0; a < 64; a++) px(ctx, ex + Math.round(Math.cos(a / 64 * Math.PI * 2) * 22), ey + Math.round(Math.sin(a / 64 * Math.PI * 2) * 22), '#e8eef6');
  for (let a = 0; a < 12; a++) {
    const ca = Math.cos(a / 12 * Math.PI * 2), sa = Math.sin(a / 12 * Math.PI * 2);
    for (let r = 2; r < 22; r += 2) px(ctx, ex + Math.round(ca * r), ey + Math.round(sa * r), '#cdd6e2');
    rect(ctx, ex + Math.round(ca * 22) - 1, ey + Math.round(sa * 22) - 1, 3, 2, '#7fc8ff');
  }
  rect(ctx, ex - 8, 52, 2, 8, INK); rect(ctx, ex + 7, 52, 2, 8, INK);
  // road and pavement
  rect(ctx, 0, 80, 320, 12, '#6e7280'); for (let x = 4; x < 320; x += 20) rect(ctx, x, 85, 10, 1, '#ffffff');
  cobbles(ctx, 92, 180, '#c9c6c0', '#aeaaa3');
  // red phone box and a royal guard
  rect(ctx, 299, 100, 14, 28, INK); rect(ctx, 300, 101, 12, 26, '#d93a3a');
  rect(ctx, 302, 106, 8, 10, '#ffeaa0'); for (let y = 106; y < 116; y += 3) rect(ctx, 302, y, 8, 1, '#a82a2a');
  rect(ctx, 300, 101, 12, 3, '#a82a2a');
  const gx = 18, gy = 128;
  rect(ctx, gx - 4, gy - 30, 9, 10, INK); rect(ctx, gx - 3, gy - 29, 7, 9, '#1e1a22');
  rect(ctx, gx - 3, gy - 20, 7, 4, '#f2c6a0'); rect(ctx, gx - 4, gy - 16, 9, 9, '#d93a3a'); rect(ctx, gx - 4, gy - 12, 9, 1, '#ffffff');
  rect(ctx, gx - 3, gy - 7, 3, 7, '#1e1a22'); rect(ctx, gx + 1, gy - 7, 3, 7, '#1e1a22');
  lamp(ctx, 66, 96, 36); lamp(ctx, 254, 96, 36);
  void spots; void rnd;
}

export function drawLondonAnim(ctx, t) {
  driftClouds(ctx, t, [{ x: 30, y: 12, s: 1, c: '#f4f7fb' }, { x: 200, y: 20, s: 1.2, c: '#f4f7fb' }], 3);
  // clock hands on Big Ben
  const m = t * 0.5, h = t * 0.04;
  for (let r = 1; r <= 6; r++) px(ctx, 140 + Math.round(Math.cos(m - Math.PI / 2) * r), 33 + Math.round(Math.sin(m - Math.PI / 2) * r), INK);
  for (let r = 1; r <= 4; r++) px(ctx, 140 + Math.round(Math.cos(h) * r), 33 + Math.round(Math.sin(h) * r), INK);
  // red double-decker bus driving by
  const bx = ((t * 22) % 420) - 60, by = 70;
  rect(ctx, bx - 1, by - 1, 44, 18, INK); rect(ctx, bx, by, 42, 16, '#d93a3a');
  for (let i = 0; i < 6; i++) { rect(ctx, bx + 3 + i * 6, by + 2, 4, 4, '#cfe8ff'); rect(ctx, bx + 3 + i * 6, by + 9, 4, 3, '#cfe8ff'); }
  rect(ctx, bx, by + 7, 42, 1, '#ffd84d');
  disc(ctx, bx + 8, by + 16, 3, INK); disc(ctx, bx + 34, by + 16, 3, INK); px(ctx, bx + 8, by + 16, '#8a8fa0'); px(ctx, bx + 34, by + 16, '#8a8fa0');
}

// ---------- EGYPT ----------
function pyramid(ctx, cx, base, h, lit, shadow) {
  for (let y = 0; y < h; y++) {
    const w = Math.round((y + 1) * 1.15), yy = base - h + y;
    rect(ctx, cx - w - 1, yy, w * 2 + 3, 1, INK);
    rect(ctx, cx - w, yy, w, 1, lit); rect(ctx, cx, yy, w + 1, 1, shadow);
    if (y % 4 === 3) { rect(ctx, cx - w, yy, w, 1, shade(lit, -0.08)); rect(ctx, cx, yy, w + 1, 1, shade(shadow, -0.08)); }
  }
}

export function drawEgyptStatic(ctx, spots) {
  const rnd = seeded(97);
  bands(ctx, 0, 0, 320, 78, ['#7cc4ec', '#a2d4ef', '#ffe0a8', '#ffd08a']);
  disc(ctx, 52, 26, 12, '#fff6c8'); disc(ctx, 52, 26, 9, '#ffe57a');
  pyramid(ctx, 218, 78, 58, '#f2cf8e', '#d4a660');
  pyramid(ctx, 120, 78, 44, '#f2cf8e', '#d4a660');
  pyramid(ctx, 290, 78, 30, '#ecc483', '#c99a56');
  // desert
  rect(ctx, 0, 78, 320, 102, '#f0c987');
  for (let y = 84; y < 150; y += 9) for (let x = (y % 18); x < 320; x += 36) rect(ctx, x, y, 14, 1, '#e3b56e');
  for (let i = 0; i < 160; i++) px(ctx, rnd() * 320 | 0, 80 + rnd() * 70 | 0, rnd() < 0.5 ? '#e3b56e' : '#fbe2a8');
  // sphinx
  const sx = 40, sy = 78;
  rect(ctx, sx - 22, sy - 9, 44, 10, INK); rect(ctx, sx - 21, sy - 8, 42, 8, '#e0b874');
  rect(ctx, sx + 10, sy - 20, 12, 13, INK); rect(ctx, sx + 11, sy - 19, 10, 12, '#e0b874');
  rect(ctx, sx + 9, sy - 19, 3, 10, '#4a6fd1'); rect(ctx, sx + 20, sy - 19, 3, 10, '#4a6fd1');
  for (let y = sy - 18; y < sy - 9; y += 2) { rect(ctx, sx + 9, y, 3, 1, '#ffd84d'); rect(ctx, sx + 20, y, 3, 1, '#ffd84d'); }
  px(ctx, sx + 14, sy - 15, INK); px(ctx, sx + 18, sy - 15, INK); rect(ctx, sx + 15, sy - 11, 3, 1, '#b8904e');
  // oasis with palms
  ellipse(ctx, 292, 136, 22, 6, INK); ellipse(ctx, 292, 136, 21, 5, '#4fb2e8'); rect(ctx, 280, 134, 10, 1, '#bfe9ff');
  palm(ctx, 306, 92, 40, -1); palm(ctx, 18, 96, 36, 1);
  void spots;
}

export function drawEgyptAnim(ctx, t) {
  // camel walking across the dunes
  const cx = ((t * 8) % 380) - 30, cy = 96, step = Math.floor(t * 4) % 2;
  const c = '#c98e53', d = '#a8703c';
  rect(ctx, cx - 1, cy - 1, 18, 8, INK); rect(ctx, cx, cy, 16, 6, c);
  disc(ctx, cx + 5, cy - 1, 3, c); disc(ctx, cx + 11, cy - 1, 3, c);
  rect(ctx, cx + 15, cy - 6, 3, 8, c); rect(ctx, cx + 15, cy - 8, 6, 3, c); px(ctx, cx + 19, cy - 7, INK);
  for (const lx of [1, 5, 10, 14]) rect(ctx, cx + lx, cy + 6, 2, 6 - ((lx + step) % 2), d);
  // heat shimmer sparkle on the pyramid tip
  if (Math.sin(t * 2) > 0.7) { px(ctx, 218, 21, '#ffffff'); px(ctx, 217, 22, '#ffffff'); px(ctx, 219, 22, '#ffffff'); }
}
