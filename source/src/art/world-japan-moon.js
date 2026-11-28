// Japan (Mount Fuji, pagoda, torii gate, cherry blossoms) and The Moon (craters, Earth, rocket, rover).

import { rect, px, ellipse, disc, dither, bands, seeded, shade } from './px.js';
import { INK, driftClouds, stars, twinkle, clearOf, sparkleDot } from './scenery.js';

// ---------- JAPAN ----------
const PINK = '#ffb7d0', PINK_D = '#ff8fb8', PINK_L = '#ffe0ec';
function blossomTree(ctx, x, y, r) {
  rect(ctx, x - 2, y, 4, r + 12, INK); rect(ctx, x - 1, y, 2, r + 12, '#5e3a2e');
  rect(ctx, x - 6, y + 4, 5, 2, '#5e3a2e'); rect(ctx, x + 2, y + 2, 6, 2, '#5e3a2e');
  for (const [dx, dy, rr] of [[0, -3, r], [-r * 0.7, 2, r * 0.7], [r * 0.7, 3, r * 0.7]]) disc(ctx, x + dx, y + dy, rr + 1, INK);
  for (const [dx, dy, rr] of [[0, -3, r], [-r * 0.7, 2, r * 0.7], [r * 0.7, 3, r * 0.7]]) disc(ctx, x + dx, y + dy, rr, PINK);
  disc(ctx, x - 2, y - 6, r * 0.55, PINK_L); dither(ctx, x - r, y + 2, r * 2, 4, PINK_D);
}

function pagoda(ctx, x, base) {
  const floors = 5;
  for (let f = 0; f < floors; f++) {
    const w = 18 - f * 3, y = base - (f + 1) * 13;
    rect(ctx, x - w + 4, y + 4, (w - 4) * 2, 9, INK); rect(ctx, x - w + 5, y + 5, (w - 5) * 2, 8, '#e8dcc8');
    rect(ctx, x - 2, y + 7, 4, 6, '#d93a3a');
    for (let i = 0; i < 4; i++) { rect(ctx, x - w - 3 + i, y + 4 - i, (w + 3 - i) * 2, 1, INK); }
    rect(ctx, x - w - 2, y + 3, (w + 2) * 2, 1, '#d93a3a'); rect(ctx, x - w, y + 1, w * 2, 2, '#3a3a4a');
  }
  rect(ctx, x - 1, base - floors * 13 - 10, 2, 10, INK);
}

export function drawJapanStatic(ctx, spots) {
  const rnd = seeded(101);
  bands(ctx, 0, 0, 320, 78, ['#9fd0f2', '#b6dcf5', '#d0e8f8', '#ffe6ee']);
  // Mount Fuji with a snow cap
  for (let y = 0; y < 52; y++) {
    const hw = 8 + Math.round(y * 2.1), yy = 26 + y;
    rect(ctx, 110 - hw - 1, yy, hw * 2 + 2, 1, '#5a6f9a');
    rect(ctx, 110 - hw, yy, hw * 2, 1, y < 16 ? '#ffffff' : '#7088b8');
    if (y >= 16 && y < 22) for (let x = -hw; x < hw; x += 5) rect(ctx, 110 + x, yy, 2, 22 - y, '#ffffff');
  }
  rect(ctx, 110 - 8, 26, 16, 1, '#e8eef8');
  // grass, path and pond
  rect(ctx, 0, 78, 320, 102, '#8fcf6a');
  for (let i = 0; i < 200; i++) px(ctx, rnd() * 320 | 0, 80 + rnd() * 70 | 0, rnd() < 0.6 ? '#78bd57' : '#a8df84');
  for (let y = 78; y < 150; y++) { const w = 6 + (y - 78) * 0.3; rect(ctx, 160 - w, y, w * 2, 1, '#e8d6b0'); }
  pagoda(ctx, 262, 82);
  // red torii gate over the path
  const tx = 160;
  rect(ctx, tx - 22, 50, 44, 4, INK); rect(ctx, tx - 21, 51, 42, 2, '#d93a3a'); rect(ctx, tx - 24, 48, 48, 3, '#3a3a4a');
  rect(ctx, tx - 17, 58, 34, 2, '#d93a3a');
  rect(ctx, tx - 16, 53, 4, 28, INK); rect(ctx, tx - 15, 53, 2, 28, '#d93a3a'); rect(ctx, tx + 12, 53, 4, 28, INK); rect(ctx, tx + 13, 53, 2, 28, '#d93a3a');
  blossomTree(ctx, 14, 64, 16); blossomTree(ctx, 80, 66, 11); blossomTree(ctx, 306, 92, 14);
  // stone lanterns
  for (const lx of [18, 300]) { rect(ctx, lx - 4, 124, 9, 3, INK); rect(ctx, lx - 2, 127, 5, 8, '#a8a8b0'); rect(ctx, lx - 3, 129, 7, 3, '#ffe9a0'); rect(ctx, lx - 4, 135, 9, 2, '#8a8a94'); }
  for (let k = 0; k < 30; k++) { const x = 6 + rnd() * 308 | 0, y = 92 + rnd() * 54 | 0; if (clearOf(spots, x, y) && Math.abs(x - 160) > 20) px(ctx, x, y, PINK_D); }
}

export function drawJapanAnim(ctx, t) {
  driftClouds(ctx, t, [{ x: 200, y: 16, s: 0.8, c: '#ffffff' }, { x: 20, y: 30, s: 0.6, c: '#ffffff' }], 2);
  // falling cherry petals
  for (let i = 0; i < 28; i++) {
    const x = (i * 47 + t * 10 + Math.sin(t + i) * 8) % 330 - 5, y = (i * 29 + t * 9 * (0.6 + (i % 3) * 0.2)) % 150;
    px(ctx, x, y, i % 2 ? PINK : PINK_L); if (i % 3 === 0) px(ctx, x + 1, y, PINK);
  }
}

// ---------- THE MOON ----------
export function drawMoonStatic(ctx, spots) {
  const rnd = seeded(113);
  rect(ctx, 0, 0, 320, 80, '#0b0b1e');
  stars(ctx, rnd, 90, 78);
  // the Earth
  disc(ctx, 262, 28, 17, INK); disc(ctx, 262, 28, 16, '#3f8fe0');
  for (const [x, y, r] of [[255, 22, 5], [268, 33, 6], [258, 36, 3], [272, 20, 3]]) disc(ctx, x, y, r, '#5fb84f');
  disc(ctx, 262, 17, 3, '#ffffff'); ellipse(ctx, 252, 30, 4, 1, '#ffffff');
  dither(ctx, 266, 14, 12, 30, 'rgba(10,10,30,0.5)');
  // grey ground with craters
  rect(ctx, 0, 76, 320, 104, '#a7a9b5');
  for (let x = 0; x < 320; x += 1) { const h = Math.round(Math.sin(x / 23) * 3 + Math.sin(x / 9) * 1.5); rect(ctx, x, 74 + h, 1, 6 - h, '#a7a9b5'); px(ctx, x, 74 + h, '#c9cbd6'); }
  for (let i = 0; i < 220; i++) px(ctx, rnd() * 320 | 0, 80 + rnd() * 70 | 0, rnd() < 0.5 ? '#9496a2' : '#bdbfca');
  for (let k = 0; k < 14; k++) {
    const x = 10 + rnd() * 300 | 0, y = 90 + rnd() * 54 | 0, r = 4 + (rnd() * 8 | 0);
    if (!clearOf(spots, x, y, 34)) continue;
    ellipse(ctx, x, y, r, Math.ceil(r / 3), '#8d8f9c'); ellipse(ctx, x, y + 1, r - 2, Math.max(1, Math.ceil(r / 3) - 1), '#787a87');
    rect(ctx, x - r + 1, y - 1, r, 1, '#c9cbd6');
  }
  // rocket on the left
  const rx = 22, ry = 40;
  rect(ctx, rx - 7, ry - 1, 14, 34, INK); rect(ctx, rx - 6, ry, 12, 32, '#f2f2f6'); rect(ctx, rx + 3, ry, 3, 32, '#d6d6e0');
  for (let i = 0; i < 6; i++) rect(ctx, rx - 5 + i, ry - 1 - i * 2, 10 - i * 2, 2, i % 2 ? '#e2455e' : '#ff5c5c');
  disc(ctx, rx, ry + 10, 3, INK); disc(ctx, rx, ry + 10, 2, '#7fc8ff');
  rect(ctx, rx - 11, ry + 22, 5, 12, INK); rect(ctx, rx - 10, ry + 23, 4, 10, '#e2455e');
  rect(ctx, rx + 6, ry + 22, 5, 12, INK); rect(ctx, rx + 6, ry + 23, 4, 10, '#e2455e');
  // flag and moon buggy on the right
  // Emma's own flag: pink with a white heart
  rect(ctx, 296, 84, 1, 24, INK); rect(ctx, 297, 84, 15, 11, INK); rect(ctx, 297, 85, 14, 9, '#ff7fb0');
  for (const [hx, hy] of [[302, 87], [303, 87], [305, 87], [306, 87], [301, 88], [302, 88], [303, 88], [304, 88], [305, 88], [306, 88], [307, 88],
    [302, 89], [303, 89], [304, 89], [305, 89], [306, 89], [303, 90], [304, 90], [305, 90], [304, 91]]) px(ctx, hx, hy, '#ffffff');
  const bx = 160, by = 130;
  rect(ctx, bx - 13, by - 9, 26, 7, INK); rect(ctx, bx - 12, by - 8, 24, 5, '#e8e8f0'); rect(ctx, bx - 6, by - 14, 1, 6, INK); disc(ctx, bx - 6, by - 15, 2, '#d6d6e0');
  for (const wx of [-9, 0, 9]) { disc(ctx, bx + wx, by - 1, 3, INK); px(ctx, bx + wx, by - 1, '#8a8fa0'); }
}

export function drawMoonAnim(ctx, t) {
  twinkle(ctx, t, [[40, 12], [120, 30], [200, 8], [300, 60], [80, 56], [180, 44]]);
  // shooting star every few seconds
  const k = (t % 6) / 6;
  if (k < 0.25) { const x = 60 + k * 600, y = 10 + k * 120; for (let i = 0; i < 8; i++) px(ctx, x - i * 2, y - i, i < 2 ? '#ffffff' : '#9fb8ff'); }
  // blinking rocket and buggy lights
  if (Math.sin(t * 4) > 0) { px(ctx, 22, 36, '#ff5c5c'); px(ctx, 148, 124, '#7cd66b'); }
  if (Math.sin(t * 3) > 0.5) sparkleDot(ctx, 262, 11, '#ffffff');
}
