// Paris (Eiffel Tower at sunset) and New York (Rockefeller Center at Christmas).

import { rect, px, ellipse, disc, dither, bands, seeded, shade } from './px.js';
import { INK, building, cobbles, lamp, driftClouds, stars, twinkle, snowfall, sparkleDot, clearOf } from './scenery.js';

// ---------- PARIS ----------
const TOWER = '#9a7550', TOWER_D = '#74563a';
function towerHalf(y) { return 1 + Math.pow((y - 8) / 70, 2.2) * 34; }

function eiffel(ctx, cx) {
  for (let y = 8; y <= 78; y++) {
    const hw = Math.round(towerHalf(y));
    if (y < 60) { rect(ctx, cx - hw - 1, y, hw * 2 + 3, 1, INK); rect(ctx, cx - hw, y, hw * 2 + 1, 1, TOWER); continue; }
    const legW = Math.round(4 + (y - 60) * 0.35), open = (y - 60) / 18;
    const inner = Math.round((hw - legW) * Math.sqrt(Math.min(1, open)));
    rect(ctx, cx - hw - 1, y, hw - inner + 2, 1, INK); rect(ctx, cx + inner, y, hw - inner + 2, 1, INK);
    rect(ctx, cx - hw, y, hw - inner, 1, TOWER); rect(ctx, cx + inner + 1, y, hw - inner, 1, TOWER);
  }
  // lattice
  for (let y = 14; y < 58; y += 2) { const hw = Math.round(towerHalf(y)) - 1; for (let x = -hw + ((y / 2) % 2); x < hw; x += 2) px(ctx, cx + x, y, TOWER_D); }
  // platforms and spire
  for (const [y, w] of [[30, 7], [52, 15], [60, 20]]) { rect(ctx, cx - w - 1, y - 1, w * 2 + 3, 4, INK); rect(ctx, cx - w, y, w * 2 + 1, 2, shade(TOWER, 0.15)); }
  rect(ctx, cx - 1, 2, 2, 7, INK); px(ctx, cx, 1, INK);
}

export function drawParisStatic(ctx, spots) {
  const rnd = seeded(21);
  bands(ctx, 0, 0, 320, 82, ['#f3a3b8', '#ffb9ae', '#ffd0ae', '#ffe4c2']);
  disc(ctx, 62, 56, 16, '#ffe9c8'); disc(ctx, 62, 56, 12, '#fff3d6');
  // Paris buildings with blue-grey roofs
  const xs = [[0, 44, 42], [44, 40, 50], [218, 42, 46], [260, 60, 40]];
  for (const [x, w, y] of xs) {
    building(ctx, x, y, w, 80 - y, '#f2e3c6', '#8fa6c8', { ww: 3, wh: 6, gx: 4, gy: 5, top: 5, roof: '#7d8fb0' });
    for (let yy = y + 12; yy < 78; yy += 11) rect(ctx, x + 2, yy, w - 4, 1, INK);   // balconies
  }
  eiffel(ctx, 160);
  // trimmed trees of the gardens
  for (let x = 96; x <= 226; x += 13) { if (Math.abs(x - 160) < 22) continue; disc(ctx, x, 74, 6, INK); disc(ctx, x, 74, 5, '#5f9e48'); px(ctx, x - 2, 71, '#86c46a'); }
  cobbles(ctx, 79, 180, '#ddcaa9', '#c2ab88');
  // cafe table with a striped umbrella, flower boxes, street lamps
  rect(ctx, 159, 112, 2, 24, INK);
  for (let i = 0; i < 9; i++) { const w = 3 + i * 2; rect(ctx, 160 - w, 104 + i, w * 2, 1, i % 2 ? '#ffffff' : '#e2455e'); }
  rect(ctx, 146, 112, 28, 1, INK);
  ellipse(ctx, 160, 134, 9, 2, INK); ellipse(ctx, 160, 134, 8, 1, '#f2f2f2'); rect(ctx, 159, 134, 2, 8, INK);
  disc(ctx, 155, 132, 1, '#ffffff'); rect(ctx, 163, 131, 2, 3, '#e2455e');
  lamp(ctx, 8, 92, 40); lamp(ctx, 312, 92, 40);
  for (let i = 0; i < 40; i++) {
    const x = 6 + rnd() * 308 | 0, y = 96 + rnd() * 50 | 0;
    if (!clearOf(spots, x, y) || Math.abs(x - 160) < 18) continue;
    px(ctx, x, y, ['#ff7fb0', '#ffd84d', '#ffffff'][i % 3]); px(ctx, x, y + 1, '#5f9e48');
  }
}

export function drawParisAnim(ctx, t) {
  driftClouds(ctx, t, [{ x: 20, y: 16, s: 0.8, c: '#fff4f0' }, { x: 210, y: 26, s: 1, c: '#fff4f0' }]);
  // the tower sparkles like it does at night
  if (Math.floor(t / 4) % 2 === 0) {
    for (let i = 0; i < 10; i++) {
      const y = 12 + ((i * 37 + Math.floor(t * 6) * 13) % 62), hw = towerHalf(y);
      sparkleDot(ctx, 160 + Math.round(((i * 53) % 21 - 10) / 10 * hw * 0.8), y, '#fff8c8');
    }
  }
  // two pigeons strolling
  for (let i = 0; i < 2; i++) {
    const x = ((t * 6 + i * 150) % 340) - 10, y = 142 + i * 3, step = Math.floor(t * 6 + i) % 2;
    rect(ctx, x, y, 4, 2, '#8a8fa0'); px(ctx, x + 4, y - 1, '#8a8fa0'); px(ctx, x + 5, y - 1, '#ff9f43'); px(ctx, x + 1 + step, y + 2, '#ff9f43');
  }
}

// ---------- NEW YORK: Rockefeller Center at Christmas ----------
const TREE = '#2f7d4a';
function bigTree(ctx, cx, top, h) {
  const tiers = 5, th = h / tiers;
  for (let i = 0; i < tiers; i++) {
    const y0 = top + Math.round(i * th * 0.85), w0 = 6 + i * 6;
    for (let j = 0; j < th + 2; j++) {
      const w = Math.round(w0 * (j + 2) / (th + 2));
      rect(ctx, cx - w - 1, y0 + j, w * 2 + 3, 1, INK); rect(ctx, cx - w, y0 + j, w * 2 + 1, 1, j % 3 === 0 ? shade(TREE, 0.15) : TREE);
    }
  }
  rect(ctx, cx - 4, top + h - 2, 8, 6, '#6b4229');
}
const lights = [];
for (let i = 0; i < 46; i++) {
  const k = (i * 0.618) % 1, y = 18 + Math.round(k * 64), w = 4 + (y - 18) * 0.5;
  lights.push([160 + Math.round(((i * 0.37) % 1 - 0.5) * 2 * w * 0.8), y]);
}

export function drawNewYorkStatic(ctx, spots) {
  const rnd = seeded(33);
  bands(ctx, 0, 0, 320, 84, ['#121835', '#1b2350', '#25306a', '#303d85']);
  stars(ctx, rnd, 40, 40);
  const lit = '#ffe08a';
  building(ctx, 112, 0, 96, 84, '#5b6478', lit, { rnd, on: 0.55, ww: 2, wh: 3, gx: 3, gy: 3 });
  building(ctx, 0, 22, 44, 62, '#646c80', lit, { rnd, on: 0.5 }); building(ctx, 44, 38, 40, 46, '#727a8e', lit, { rnd, on: 0.5 });
  building(ctx, 236, 30, 40, 54, '#6a7286', lit, { rnd, on: 0.5 }); building(ctx, 276, 14, 44, 70, '#596176', lit, { rnd, on: 0.5 });
  building(ctx, 84, 48, 28, 36, '#7d8598', lit, { rnd, on: 0.5 }); building(ctx, 208, 46, 28, 38, '#7d8598', lit, { rnd, on: 0.5 });
  // flags of many colours
  const fc = ['#e2455e', '#4a6fd1', '#ffd84d', '#7cd66b', '#ff9f43', '#b78cf0'];
  for (let i = 0, x = 12; x < 312; x += 22, i++) {
    if (x > 112 && x < 208) continue;
    rect(ctx, x, 62, 1, 22, '#d8dce6'); rect(ctx, x + 1, 62, 8, 5, fc[i % fc.length]);
  }
  // snowy plaza and the ice rink
  rect(ctx, 0, 84, 320, 96, '#e6ecf6');
  for (let i = 0; i < 160; i++) px(ctx, rnd() * 320 | 0, 86 + rnd() * 64 | 0, rnd() < 0.5 ? '#cfd8e6' : '#ffffff');
  ellipse(ctx, 160, 118, 74, 17, '#8a96a8'); ellipse(ctx, 160, 118, 72, 15, '#d6ecff');
  ellipse(ctx, 140, 114, 30, 4, '#eaf6ff'); rect(ctx, 175, 122, 30, 1, '#bcd7f0');
  bigTree(ctx, 160, 10, 74);
  // presents under the tree
  for (const [x, c] of [[140, '#e2455e'], [149, '#ffd84d'], [171, '#4a6fd1'], [180, '#7cd66b']]) {
    rect(ctx, x - 1, 81, 9, 7, INK); rect(ctx, x, 82, 7, 5, c); rect(ctx, x + 3, 82, 1, 5, '#ffffff');
  }
  lamp(ctx, 10, 96, 36, true); lamp(ctx, 310, 96, 36, true);
  void spots;
}

export function drawNewYorkAnim(ctx, t) {
  const cols = ['#ff5c5c', '#ffd84d', '#7fc8ff', '#7cd66b', '#ff9fd0'];
  lights.forEach(([x, y], i) => {
    const c = cols[i % cols.length];
    if (Math.sin(t * 4 + i * 2.1) > -0.3) { rect(ctx, x, y, 2, 2, c); px(ctx, x, y, '#ffffff'); } else rect(ctx, x, y, 2, 2, shade(c, -0.45));
  });
  // star on top
  const g = Math.sin(t * 3) > 0 ? '#fff3a0' : '#ffd84d';
  rect(ctx, 157, 6, 7, 3, g); rect(ctx, 159, 3, 3, 9, g); px(ctx, 160, 2, g); sparkleDot(ctx, 160, 7, '#ffffff');
  twinkle(ctx, t, [[30, 12], [250, 8], [90, 20]]);
  snowfall(ctx, t, 60, 12);
}
