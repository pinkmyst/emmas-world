// North Pole (Santa's workshop, candy-cane pole, sleigh, northern lights) and the Stuffy Toy Store.

import { rect, px, ellipse, disc, dither, bands, seeded, shade } from './px.js';
import { INK, pine, snowfall, twinkle, clearOf, sparkleDot } from './scenery.js';
import { drawText } from './font.js';

// ---------- NORTH POLE ----------
function workshop(ctx, x, y, w, h) {
  rect(ctx, x - 1, y - 1, w + 2, h + 2, INK); rect(ctx, x, y, w, h, '#c0392b');
  for (let yy = y + 3; yy < y + h; yy += 4) rect(ctx, x, yy, w, 1, '#a8301f');
  // snowy roof
  for (let i = 0; i < 16; i++) { const ww = Math.round((w / 2 + 6) * (i + 1) / 16); rect(ctx, x + w / 2 - ww - 1, y - 16 + i, ww * 2 + 2, 1, INK); rect(ctx, x + w / 2 - ww, y - 16 + i, ww * 2, 1, i > 12 ? '#ffffff' : '#7a3b2a'); }
  for (let i = 0; i < 6; i++) { const ww = Math.round((w / 2 + 6) * (i + 11) / 16); rect(ctx, x + w / 2 - ww, y - 6 + i - 0, 4 + (i % 2), 1, '#ffffff'); rect(ctx, x + w / 2 + ww - 5, y - 6 + i, 4, 1, '#ffffff'); }
  for (let i = 0; i < 8; i++) { const ww = Math.round((w / 2 + 6) * (i + 1) / 16); rect(ctx, x + w / 2 - ww, y - 16 + i, ww * 2, 1, '#ffffff'); }
  // door, windows, chimney
  rect(ctx, x + w / 2 - 5, y + h - 14, 10, 14, INK); rect(ctx, x + w / 2 - 4, y + h - 13, 8, 13, '#2f7d4a'); disc(ctx, x + w / 2, y + h - 9, 2, '#e2455e');
  for (const wx of [x + 5, x + w - 13]) { rect(ctx, wx, y + 6, 8, 8, INK); rect(ctx, wx + 1, y + 7, 6, 6, '#ffe08a'); rect(ctx, wx + 3, y + 7, 1, 6, INK); }
  rect(ctx, x + w - 12, y - 24, 7, 12, INK); rect(ctx, x + w - 11, y - 23, 5, 11, '#8a5a3b'); rect(ctx, x + w - 12, y - 25, 7, 2, '#ffffff');
}

export function drawNorthPoleStatic(ctx, spots) {
  const rnd = seeded(127);
  bands(ctx, 0, 0, 320, 78, ['#0f1f3a', '#163055', '#1e4470', '#2a5a86']);
  for (let i = 0; i < 50; i++) px(ctx, rnd() * 320 | 0, rnd() * 50 | 0, '#ffffff');
  // snowy hills
  for (let i = 0; i < 6; i++) ellipse(ctx, i * 64 + 10, 78, 48, 14, '#dfe9f7');
  rect(ctx, 0, 76, 320, 104, '#f4f8ff');
  for (let i = 0; i < 140; i++) px(ctx, rnd() * 320 | 0, 80 + rnd() * 70 | 0, rnd() < 0.5 ? '#dbe6f5' : '#ffffff');
  for (const [x, h] of [[8, 34], [298, 36], [312, 26], [90, 22], [236, 24]]) pine(ctx, x, 78 - h, h, true, '#2f6f4a');
  workshop(ctx, 120, 44, 70, 36);
  // the North Pole: a tall candy cane with a gold ball and a sign
  const px0 = 214;
  rect(ctx, px0 - 3, 30, 7, 52, INK);
  for (let y = 31; y < 81; y++) rect(ctx, px0 - 2, y, 5, 1, Math.floor((y + 0) / 4) % 2 ? '#e2455e' : '#ffffff');
  disc(ctx, px0 + 1, 27, 5, INK); disc(ctx, px0 + 1, 27, 4, '#ffd84d'); px(ctx, px0 - 1, 25, '#fff6c8');
  rect(ctx, px0 + 5, 46, 40, 11, INK); rect(ctx, px0 + 6, 47, 38, 9, '#fff1d6');
  drawText(ctx, 'NORTH', px0 + 25, 46, '#c0392b', { align: 'center' });
  rect(ctx, px0 + 5, 56, 40, 10, INK); rect(ctx, px0 + 6, 57, 38, 8, '#fff1d6');
  drawText(ctx, 'POLE', px0 + 25, 57, '#c0392b', { align: 'center' });
  // sleigh full of presents
  const sx = 34, sy = 126;
  rect(ctx, sx - 16, sy - 12, 30, 12, INK); rect(ctx, sx - 15, sy - 11, 28, 10, '#c0392b'); rect(ctx, sx - 15, sy - 11, 28, 2, '#ffd84d');
  rect(ctx, sx + 12, sy - 18, 4, 8, INK); rect(ctx, sx + 12, sy - 17, 3, 7, '#c0392b');
  for (const [gx, c] of [[-12, '#7cd66b'], [-5, '#4a6fd1'], [2, '#ffd84d']]) { rect(ctx, sx + gx - 1, sy - 19, 8, 8, INK); rect(ctx, sx + gx, sy - 18, 6, 6, c); rect(ctx, sx + gx + 2, sy - 18, 2, 6, '#ffffff'); }
  rect(ctx, sx - 18, sy, 36, 2, '#ffd84d'); px(ctx, sx + 18, sy - 1, '#ffd84d');
  void spots;
}

export function drawNorthPoleAnim(ctx, t) {
  // northern lights waving across the sky
  const cols = ['rgba(90,255,170,0.35)', 'rgba(120,200,255,0.3)', 'rgba(200,140,255,0.25)'];
  cols.forEach((c, k) => {
    ctx.fillStyle = c;
    for (let x = 0; x < 320; x += 2) { const y = 12 + k * 7 + Math.round(Math.sin(x / 30 + t * 0.8 + k) * 6 + Math.sin(x / 11 + t * 1.3) * 2); ctx.fillRect(x, y, 2, 6 + k * 2); }
  });
  // chimney smoke
  for (let i = 0; i < 5; i++) { const k = ((t * 0.4 + i / 5) % 1); disc(ctx, 182 + Math.round(Math.sin(k * 6 + i) * 3), 20 - Math.round(k * 22), 2 + Math.round(k * 2), 'rgba(230,236,246,' + (0.8 - k * 0.7).toFixed(2) + ')'); }
  twinkle(ctx, t, [[125, 30], [185, 30], [150, 28], [210, 26]], '#ffd84d');
  snowfall(ctx, t, 55, 10);
}

// ---------- STUFFY TOY STORE ----------
const FUR = ['#ff9fc4', '#7fc8ff', '#ffd84d', '#9be27f', '#c9a2ff', '#ffb070', '#ffffff', '#c49a74', '#ff7f7f'];
function stuffy(ctx, x, y, kind, c, s = 1) {
  const d = shade(c, -0.18);
  if (kind === 0) {           // bear
    disc(ctx, x - 3 * s, y - 5 * s, 2 * s, INK); disc(ctx, x + 3 * s, y - 5 * s, 2 * s, INK);
    disc(ctx, x, y - 2 * s, 4 * s, INK); disc(ctx, x, y + 3 * s, 4 * s, INK);
    disc(ctx, x - 3 * s, y - 5 * s, s + 1, c); disc(ctx, x + 3 * s, y - 5 * s, s + 1, c);
    disc(ctx, x, y + 3 * s, 4 * s - 1, d); disc(ctx, x, y - 2 * s, 4 * s - 1, c);
  } else if (kind === 1) {    // bunny
    rect(ctx, x - 3 * s, y - 10 * s, 2 * s + 2, 7 * s, INK); rect(ctx, x + s, y - 10 * s, 2 * s + 2, 7 * s, INK);
    rect(ctx, x - 3 * s + 1, y - 10 * s + 1, 2 * s, 7 * s - 1, c); rect(ctx, x + s + 1, y - 10 * s + 1, 2 * s, 7 * s - 1, c);
    disc(ctx, x, y - 2 * s, 4 * s, INK); disc(ctx, x, y + 3 * s, 4 * s, INK); disc(ctx, x, y + 3 * s, 4 * s - 1, d); disc(ctx, x, y - 2 * s, 4 * s - 1, c);
  } else if (kind === 2) {    // dino
    rect(ctx, x - 6 * s, y - s, 12 * s, 6 * s, INK); rect(ctx, x - 5 * s, y, 10 * s, 4 * s, c);
    rect(ctx, x + 3 * s, y - 6 * s, 5 * s, 6 * s, INK); rect(ctx, x + 4 * s, y - 5 * s, 3 * s, 5 * s, c);
    for (let i = 0; i < 3; i++) px(ctx, x - 3 * s + i * 3 * s, y - 2 * s, d);
  } else {                    // star pillow
    for (const [dx, dy] of [[0, -5], [-5, -1], [5, -1], [-3, 4], [3, 4]]) disc(ctx, x + dx * s, y + dy * s, 2 * s + 1, INK);
    for (const [dx, dy] of [[0, -5], [-5, -1], [5, -1], [-3, 4], [3, 4]]) disc(ctx, x + dx * s, y + dy * s, 2 * s, c);
    disc(ctx, x, y, 3 * s, c);
  }
  px(ctx, x - s - 1, y - 2 * s, INK); px(ctx, x + s + 1, y - 2 * s, INK);
  if (kind < 2) px(ctx, x, y - s + 1, '#ff7f9a');
}

export function drawToysStatic(ctx, spots) {
  const rnd = seeded(139);
  rect(ctx, 0, 0, 320, 92, '#ffe0ec');
  for (let x = 0; x < 320; x += 16) rect(ctx, x, 0, 8, 92, '#ffd2e3');
  // shelves packed with stuffies of all colours, shapes and sizes
  for (const [sx, sw] of [[4, 92], [224, 92]]) {
    rect(ctx, sx - 1, 14, sw + 2, 78, INK); rect(ctx, sx, 15, sw, 77, '#c98d55');
    for (const sy of [36, 58, 80]) {
      rect(ctx, sx, sy, sw, 3, '#a8703f'); rect(ctx, sx, sy, sw, 1, '#dba06a');
      for (let x = sx + 7; x < sx + sw - 4; x += 11) stuffy(ctx, x, sy - 7, (x * 7 + sy) % 4, FUR[(x + sy) % FUR.length], 1);
    }
  }
  // big shop sign
  rect(ctx, 113, 8, 94, 22, INK); rect(ctx, 114, 9, 92, 20, '#ff7fb0'); rect(ctx, 116, 11, 88, 16, '#fff1f6');
  drawText(ctx, 'STUFFIES', 160, 12, '#e2457a', { align: 'center', scale: 2 });
  // giant teddy bear in the middle
  stuffy(ctx, 160, 62, 0, '#c49a74', 4);
  disc(ctx, 160, 60, 4, '#e8c9a8'); px(ctx, 156, 54, INK); px(ctx, 164, 54, INK); rect(ctx, 158, 58, 4, 2, INK);
  rect(ctx, 152, 70, 16, 3, '#e2455e');
  // checkered floor
  rect(ctx, 0, 92, 320, 88, '#ffffff');
  for (let y = 92; y < 180; y += 8) for (let x = ((y - 92) / 8 % 2) * 8; x < 320; x += 16) rect(ctx, x, y, 8, 8, '#ffd1e0');
  rect(ctx, 0, 92, 320, 2, '#e2a0b8');
  // toy chest and a pile of stuffies on the floor
  rect(ctx, 288, 118, 28, 18, INK); rect(ctx, 289, 119, 26, 16, '#7fc8ff'); rect(ctx, 289, 119, 26, 4, '#4a6fd1'); rect(ctx, 300, 123, 4, 4, '#ffd84d');
  for (let k = 0; k < 6; k++) { const x = 8 + k * 7, y = 136 - (k % 2) * 4; if (clearOf(spots, x, y, 22)) stuffy(ctx, x, y, k % 4, FUR[k + 2], 1); }
  void rnd;
}

export function drawToysAnim(ctx, t) {
  // balloons bobbing near the ceiling
  const cols = ['#ff5c5c', '#7fc8ff', '#ffd84d', '#9be27f', '#c9a2ff'];
  cols.forEach((c, i) => {
    const x = 110 + i * 25, y = 38 + Math.round(Math.sin(t * 1.5 + i) * 2);
    if (i === 2) return;   // the teddy bear is in the middle
    ellipse(ctx, x, y, 5, 6, INK); ellipse(ctx, x, y, 4, 5, c); px(ctx, x - 2, y - 3, '#ffffff');
    for (let k = 1; k < 12; k++) px(ctx, x + Math.round(Math.sin(k / 3 + t) * 1), y + 6 + k, INK);
  });
  if (Math.sin(t * 2) > 0.6) sparkleDot(ctx, 150, 46, '#ffffff');
}
