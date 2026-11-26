// Park: sky, hills, picket fence, trees, pond, winding path, flowers. Clouds and butterflies move.

import { rect, px, ellipse, disc, bands, dither, seeded } from './px.js';

const C = {
  sky: ['#78c4f0', '#94d2f5', '#b3e0f8', '#cdebfa'], sun: '#fff4b8', sunCore: '#ffe57a',
  hillFar: '#a9dc8f', hillNear: '#8ccd74', grass: '#7cc65a', grassD: '#68b44b', grassL: '#98dc77',
  leaf: '#4f9e3d', leafD: '#3c7f31', leafL: '#6fc252', trunk: '#8a5a3b', trunkD: '#6b4229',
  path: '#ecd29a', pathD: '#d1b072', water: '#5cb8ea', waterD: '#3f95d0', waterL: '#c7ecff',
  stone: '#b8b2aa', fence: '#fffaf0', fenceD: '#d9cfc0', ink: '#3a2a3f',
};

function tree(ctx, x, y, r) {
  rect(ctx, x - 3, y, 6, r + 8, C.trunkD); rect(ctx, x - 3, y, 4, r + 8, C.trunk);
  rect(ctx, x - 5, y + r + 6, 10, 2, C.trunkD);
  disc(ctx, x, y - r * 0.2, r + 1, C.ink);
  disc(ctx, x - r * 0.55, y + r * 0.15, r * 0.7 + 1, C.ink); disc(ctx, x + r * 0.55, y + r * 0.2, r * 0.7 + 1, C.ink);
  disc(ctx, x, y - r * 0.2, r, C.leafD);
  disc(ctx, x - r * 0.55, y + r * 0.15, r * 0.7, C.leafD); disc(ctx, x + r * 0.55, y + r * 0.2, r * 0.7, C.leafD);
  disc(ctx, x - 1, y - r * 0.35, r * 0.82, C.leaf);
  disc(ctx, x - r * 0.35, y - r * 0.55, r * 0.4, C.leafL);
  dither(ctx, x - r * 0.6, y - r * 0.2, r * 0.5, 3, C.leafL);
}

function bush(ctx, x, y, r) {
  ellipse(ctx, x, y, r + 1, r * 0.6 + 1, C.ink);
  ellipse(ctx, x, y, r, r * 0.6, C.leafD);
  ellipse(ctx, x - 1, y - 1, r * 0.75, r * 0.4, C.leaf);
  px(ctx, x - r * 0.4, y - r * 0.3, C.leafL); px(ctx, x + r * 0.2, y - r * 0.4, '#ff7aa8');
}

function flower(ctx, x, y, c) {
  px(ctx, x, y + 1, C.leafD); px(ctx, x, y + 2, C.leafD);
  px(ctx, x - 1, y, c); px(ctx, x + 1, y, c); px(ctx, x, y - 1, c); px(ctx, x, y, '#ffe57a');
}

function avoid(x, y, spots) {
  return spots.some((s) => Math.abs(s.x - x) < 30 && y > s.y - 28 && y < s.y + 14);
}

export function drawParkStatic(ctx, spots) {
  const rnd = seeded(11);
  bands(ctx, 0, 0, 320, 70, C.sky);
  disc(ctx, 286, 26, 14, '#e8f6fd'); disc(ctx, 286, 26, 11, C.sun); disc(ctx, 286, 26, 8, C.sunCore);
  // hills
  for (let i = 0; i < 6; i++) ellipse(ctx, i * 64 + 10, 70, 46, 16, C.hillFar);
  for (let i = 0; i < 5; i++) ellipse(ctx, i * 80 + 40, 76, 56, 12, C.hillNear);
  // far tree line
  for (let x = -4; x < 330; x += 11) { disc(ctx, x, 64 + (x % 3), 7, C.leafD); disc(ctx, x - 1, 62 + (x % 3), 5, C.leaf); }
  // grass field
  rect(ctx, 0, 68, 320, 112, C.grass);
  for (let i = 0; i < 260; i++) {
    const x = rnd() * 320 | 0, y = 72 + rnd() * 80 | 0;
    if (rnd() < 0.6) { px(ctx, x, y, C.grassD); px(ctx, x + 1, y - 1, C.grassD); px(ctx, x + 2, y, C.grassD); }
    else px(ctx, x, y, C.grassL);
  }
  // picket fence
  rect(ctx, 0, 72, 320, 2, C.fenceD); rect(ctx, 0, 76, 320, 2, C.fenceD);
  for (let x = 2; x < 320; x += 7) { rect(ctx, x, 67, 4, 12, C.fence); rect(ctx, x + 3, 68, 1, 11, C.fenceD); px(ctx, x + 1, 66, C.fence); }
  rect(ctx, 0, 79, 320, 1, C.grassD);
  // winding path
  for (let y = 80; y < 150; y++) {
    const cx = 166 + Math.sin(y / 17) * 26, w = 8 + (y - 80) * 0.22;
    rect(ctx, cx - w - 1, y, w * 2 + 2, 1, C.pathD); rect(ctx, cx - w, y, w * 2, 1, C.path);
    if (rnd() < 0.18) px(ctx, cx - w + rnd() * w * 2, y, C.pathD);
  }
  // pond
  ellipse(ctx, 34, 122, 30, 10, C.ink); ellipse(ctx, 34, 122, 29, 9, C.water);
  ellipse(ctx, 34, 120, 26, 6, C.waterD); ellipse(ctx, 34, 123, 26, 6, C.water);
  rect(ctx, 20, 120, 8, 1, C.waterL); rect(ctx, 40, 125, 6, 1, C.waterL);
  ellipse(ctx, 50, 118, 3, 1, C.leaf); px(ctx, 49, 117, '#ff9fc4');
  for (let a = 0; a < 18; a++) { const t = (a / 18) * Math.PI * 2; ellipse(ctx, 34 + Math.cos(t) * 30, 122 + Math.sin(t) * 10, 2, 1, C.stone); }
  // trees and bushes at the edges
  tree(ctx, 10, 46, 16); tree(ctx, 312, 52, 15); tree(ctx, 164, 40, 12);
  bush(ctx, 80, 96, 7); bush(ctx, 250, 100, 8); bush(ctx, 304, 132, 9); bush(ctx, 140, 142, 6);
  // flowers, away from the spots
  const cols = ['#ff7aa8', '#ffffff', '#ffd84d', '#b78cf0'];
  for (let i = 0; i < 70; i++) {
    const x = 6 + rnd() * 308 | 0, y = 84 + rnd() * 62 | 0;
    if (avoid(x, y, spots) || (Math.abs(x - 34) < 34 && Math.abs(y - 122) < 13)) continue;
    flower(ctx, x, y, cols[i % 4]);
  }
}

const clouds = [{ x: 30, y: 16, s: 1 }, { x: 150, y: 28, s: 0.7 }, { x: 240, y: 12, s: 1.2 }];
function cloud(ctx, x, y, s) {
  ellipse(ctx, x, y, 12 * s, 4 * s, '#ffffff'); ellipse(ctx, x - 6 * s, y + 1, 7 * s, 3 * s, '#ffffff');
  disc(ctx, x + 3 * s, y - 3 * s, 5 * s, '#ffffff'); rect(ctx, x - 12 * s, y + 3 * s, 24 * s, 1, '#dbeefc');
}

export function drawParkAnim(ctx, t) {
  for (const c of clouds) {
    const x = ((c.x + t * 3 * c.s) % 360) - 20;
    cloud(ctx, x, c.y, c.s);
  }
  // butterflies
  for (let i = 0; i < 2; i++) {
    const x = 70 + i * 160 + Math.sin(t * 0.6 + i * 2) * 40, y = 96 + Math.sin(t * 1.3 + i) * 12;
    const flap = Math.sin(t * 14 + i) > 0;
    const col = i ? '#ffd84d' : '#ff9fc4';
    px(ctx, x, y, C.ink);
    if (flap) { px(ctx, x - 1, y - 1, col); px(ctx, x + 1, y - 1, col); px(ctx, x - 2, y - 1, col); px(ctx, x + 2, y - 1, col); }
    else { px(ctx, x - 1, y, col); px(ctx, x + 1, y, col); }
  }
  // pond sparkle
  if (Math.sin(t * 3) > 0.6) px(ctx, 26 + (Math.floor(t) % 3) * 8, 121, '#ffffff');
}
