// Colombia (colourful streets of Cartagena, with green mountains) and Hawaii (beach with waves).

import { rect, px, ellipse, disc, dither, bands, seeded, shade } from './px.js';
import { INK, palm, bunting, cobbles, driftClouds, clearOf, sparkleDot } from './scenery.js';

// ---------- COLOMBIA ----------
function colonialHouse(ctx, x, w, top, wall, door, rnd) {
  rect(ctx, x - 1, top - 1, w + 2, 81 - top, INK);
  rect(ctx, x, top, w, 80 - top, wall);
  rect(ctx, x, top, w, 2, shade(wall, 0.25)); rect(ctx, x + w - 2, top, 2, 80 - top, shade(wall, -0.12));
  rect(ctx, x - 2, top - 3, w + 4, 3, '#c0583e'); rect(ctx, x - 2, top - 4, w + 4, 1, INK);   // clay tile roof
  // wooden balcony with flowers
  const by = top + 8;
  rect(ctx, x + 3, by, w - 6, 9, '#8a5a3b'); for (let i = x + 4; i < x + w - 4; i += 2) rect(ctx, i, by + 2, 1, 6, '#5e3a22');
  rect(ctx, x + 2, by - 1, w - 4, 2, '#6b4229');
  for (let i = 0; i < w / 3; i++) { const fx = x + 3 + rnd() * (w - 6) | 0; px(ctx, fx, by - 2, rnd() < 0.5 ? '#ff4fa3' : '#ff7fc8'); px(ctx, fx, by - 3, '#ff4fa3'); }
  // tall door and window
  rect(ctx, x + Math.round(w / 2) - 4, 64, 8, 16, INK); rect(ctx, x + Math.round(w / 2) - 3, 65, 6, 15, door);
  rect(ctx, x + Math.round(w / 2) - 3, 65, 6, 1, shade(door, 0.3));
}

export function drawColombiaStatic(ctx, spots) {
  const rnd = seeded(57);
  bands(ctx, 0, 0, 320, 60, ['#5fb9f0', '#7ccaf4', '#9ed9f7', '#bfe6fa']);
  // green Andes mountains with coffee rows
  for (const [x, w, h, c] of [[40, 90, 30, '#4f9e66'], [140, 110, 38, '#3f8a58'], [260, 100, 28, '#5aa870']]) {
    for (let y = 0; y < h; y++) { const hw = Math.round(w * (y + 1) / h / 2); rect(ctx, x - hw, 60 - h + y, hw * 2, 1, y % 5 === 4 ? shade(c, -0.12) : c); }
  }
  const walls = ['#ffd84d', '#ff8a7a', '#7fc8ff', '#9be27f', '#ff9f43', '#c9a2ff', '#ffd84d'];
  const doors = ['#3fae8f', '#4a6fd1', '#e2455e', '#8a5a3b', '#3fae8f', '#4a6fd1', '#e2455e'];
  let x = 0, i = 0;
  while (x < 320) { const w = 40 + ((i * 7) % 12); colonialHouse(ctx, x, w, 40 + ((i * 5) % 9), walls[i % walls.length], doors[i % doors.length], rnd); x += w; i++; }
  cobbles(ctx, 80, 180, '#e3c8a0', '#c7a679');
  palm(ctx, 18, 70, 46, 1); palm(ctx, 302, 72, 44, -1);
  // fruit cart in the middle
  rect(ctx, 146, 124, 30, 10, INK); rect(ctx, 147, 125, 28, 8, '#8a5a3b');
  disc(ctx, 151, 138, 3, INK); disc(ctx, 171, 138, 3, INK);
  for (const [fx, c] of [[150, '#ffd84d'], [155, '#ff9f43'], [160, '#e2455e'], [165, '#7cd66b'], [170, '#ff7fb0']]) { disc(ctx, fx, 122, 2, INK); disc(ctx, fx, 122, 1, c); }
  rect(ctx, 145, 108, 1, 16, INK); rect(ctx, 176, 108, 1, 16, INK);
  for (let k = 0; k < 8; k++) rect(ctx, 143 + k * 4, 104, 4, 4, k % 2 ? '#ffd84d' : '#e2455e');
  for (let k = 0; k < 30; k++) { const fx = 6 + rnd() * 308 | 0, fy = 92 + rnd() * 52 | 0; if (clearOf(spots, fx, fy) && Math.abs(fx - 160) > 22) px(ctx, fx, fy, '#c7a679'); }
}

export function drawColombiaAnim(ctx, t) {
  bunting(ctx, 0, 320, 30, ['#ffd84d', '#ffd84d', '#4a6fd1', '#e2455e'], t, 10);   // flag colours
  driftClouds(ctx, t, [{ x: 40, y: 12, s: 0.8, c: '#ffffff' }, { x: 220, y: 18, s: 0.6, c: '#ffffff' }], 2);
  // yellow butterflies
  for (let i = 0; i < 4; i++) {
    const bx = 30 + i * 80 + Math.sin(t * 0.7 + i * 2) * 30, by = 92 + Math.sin(t * 1.5 + i) * 14, f = Math.sin(t * 16 + i) > 0;
    px(ctx, bx, by, INK); px(ctx, bx - 1, by - (f ? 1 : 0), '#ffd84d'); px(ctx, bx + 1, by - (f ? 1 : 0), '#ffd84d');
    if (f) { px(ctx, bx - 2, by - 1, '#ffe98a'); px(ctx, bx + 2, by - 1, '#ffe98a'); }
  }
}

// ---------- HAWAII ----------
export function drawHawaiiStatic(ctx, spots) {
  const rnd = seeded(71);
  bands(ctx, 0, 0, 320, 56, ['#4fb2f0', '#6cc4f4', '#8fd4f7', '#b5e4fa']);
  disc(ctx, 262, 20, 13, '#fff6c8'); disc(ctx, 262, 20, 10, '#ffe57a');
  // volcano crater mountain on the left
  for (let y = 0; y < 22; y++) { const hw = 14 + y * 3; rect(ctx, 70 - hw, 36 + y, hw * 2, 1, y < 3 ? '#6f8f6a' : y % 4 === 3 ? '#4f7f58' : '#5c8c62'); }
  // ocean
  rect(ctx, 0, 56, 320, 30, '#2f9ad8');
  for (let y = 58; y < 86; y += 4) for (let x = (y % 8) * 2; x < 320; x += 16) rect(ctx, x, y, 6, 1, '#5cb8ea');
  rect(ctx, 0, 56, 320, 1, '#9fd8f5');
  // sand
  rect(ctx, 0, 86, 320, 94, '#f7d79a');
  for (let i = 0; i < 260; i++) px(ctx, rnd() * 320 | 0, 88 + rnd() * 60 | 0, rnd() < 0.5 ? '#e8c27e' : '#fff1c8');
  palm(ctx, 14, 52, 60, 1); palm(ctx, 306, 56, 56, -1); palm(ctx, 166, 40, 46, 1);
  // surfboards stuck in the sand and a beach umbrella
  for (const [x, c] of [[252, '#ff7fb0'], [262, '#ffd84d']]) { ellipse(ctx, x, 112, 4, 14, INK); ellipse(ctx, x, 112, 3, 13, c); rect(ctx, x, 100, 1, 24, '#ffffff'); }
  rect(ctx, 159, 112, 2, 22, INK);
  for (let i = 0; i < 8; i++) { const w = 3 + i * 2; rect(ctx, 160 - w, 104 + i, w * 2, 1, i % 2 ? '#7fc8ff' : '#ff9f43'); }
  // shells and starfish
  for (let k = 0; k < 14; k++) {
    const x = 8 + rnd() * 304 | 0, y = 96 + rnd() * 50 | 0;
    if (!clearOf(spots, x, y) || Math.abs(x - 160) < 16) continue;
    if (k % 2) { px(ctx, x, y, '#ff8a7a'); px(ctx, x - 1, y, '#ff8a7a'); px(ctx, x + 1, y, '#ff8a7a'); px(ctx, x, y - 1, '#ff8a7a'); px(ctx, x, y + 1, '#ff8a7a'); }
    else { rect(ctx, x, y, 2, 2, '#fff6ea'); px(ctx, x + 2, y + 1, '#ffd1dc'); }
  }
}

export function drawHawaiiAnim(ctx, t) {
  driftClouds(ctx, t, [{ x: 10, y: 14, s: 0.7, c: '#ffffff' }, { x: 150, y: 24, s: 0.9, c: '#ffffff' }], 2);
  // waves rolling onto the beach
  for (let i = 0; i < 3; i++) {
    const k = ((t * 0.25 + i / 3) % 1), y = 78 + Math.round(k * 8);
    ctx.fillStyle = 'rgba(255,255,255,' + (0.9 - k * 0.6).toFixed(2) + ')';
    for (let x = 0; x < 320; x += 2) ctx.fillRect(x, y + Math.round(Math.sin(x / 9 + t * 2 + i) * 1), 2, 1);
  }
  rect(ctx, 0, 86, 320, 1, '#e8c27e');
  // a sailboat on the horizon and sparkles on the water
  const bx = ((t * 4) % 360) - 20;
  rect(ctx, bx, 60, 10, 2, '#ffffff'); rect(ctx, bx + 4, 52, 1, 8, INK); rect(ctx, bx + 5, 53, 4, 6, '#ff7fb0');
  for (let i = 0; i < 4; i++) if (Math.sin(t * 3 + i * 2) > 0.6) sparkleDot(ctx, 40 + i * 70, 66 + (i % 2) * 8, '#ffffff');
}
