// Blue diamonds (the store money) and the big present box with a ribbon.

import { rect, px, shade } from './px.js';
import { drawText } from './font.js';

const INK = '#3a2a3f';
const GEM = [
  '..LLLLL..',
  '.LWLLMLL.',
  'MMMMMMMMM',
  '.MMMMMDD.',
  '..DMMDD..',
  '...DDD...',
  '....D....',
];
const COL = { L: '#a8e6ff', W: '#ffffff', M: '#4fb8ff', D: '#2a7fe0' };

// Diamond with its top-left at (x, y); s = pixel size. Width 9*s, height 7*s.
export function drawDiamond(ctx, x, y, s = 1) {
  x = Math.round(x); y = Math.round(y);
  ctx.fillStyle = INK;
  GEM.forEach((row, j) => [...row].forEach((ch, i) => {
    if (ch !== '.') for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) ctx.fillRect(x + (i + dx) * s, y + (j + dy) * s, s, s);
  }));
  GEM.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') { ctx.fillStyle = COL[ch]; ctx.fillRect(x + i * s, y + j * s, s, s); } }));
}

// "[gem] 23" counter. Returns its width.
export function drawDiamondCount(ctx, x, y, n, opts = {}) {
  drawDiamond(ctx, x, y, 1);
  drawText(ctx, String(n), x + 12, y, opts.color || '#ffffff', { outline: opts.outline === undefined ? INK : opts.outline });
  return 12 + String(n).length * 6;
}

// Present box centred at (cx, bottom). lid: 0 closed .. 1 flown away. wiggle: sideways shake in px.
export function drawPresent(ctx, cx, bottom, size, lid = 0, wiggle = 0) {
  const w = size, h = Math.round(size * 0.8), x = Math.round(cx - w / 2 + wiggle), y = bottom - h;
  const box = '#ff5c8a', boxD = shade(box, -0.18), rib = '#3f8fe0', ribL = '#7fc8ff';
  // box body
  rect(ctx, x - 1, y - 1, w + 2, h + 2, INK); rect(ctx, x, y, w, h, box); rect(ctx, x + w - 4, y, 4, h, boxD);
  rect(ctx, x, y, w, 2, shade(box, 0.3));
  for (let i = 4; i < w; i += 8) for (let j = 4; j < h; j += 8) px(ctx, x + i + (j % 16 ? 4 : 0), y + j, '#ffd1e0');   // polka dots
  rect(ctx, cx - 4 + wiggle, y, 8, h, rib); rect(ctx, cx - 4 + wiggle, y, 2, h, ribL);
  // lid
  const ly = y - 8 - Math.round(lid * 70), lx = x - 3 + Math.round(lid * 26);
  if (lid < 1) {
    rect(ctx, lx - 1, ly - 1, w + 8, 10, INK); rect(ctx, lx, ly, w + 6, 8, box); rect(ctx, lx, ly, w + 6, 2, shade(box, 0.3));
    rect(ctx, lx + w / 2 - 1, ly, 8, 8, rib); rect(ctx, lx + w / 2 - 1, ly, 2, 8, ribL);
    // big bow
    const bx = lx + w / 2 + 3, by = ly - 1;
    for (const [dx, dy, ww, hh] of [[-15, -9, 13, 9], [2, -9, 13, 9]]) { rect(ctx, bx + dx - 1, by + dy - 1, ww + 2, hh + 2, INK); rect(ctx, bx + dx, by + dy, ww, hh, rib); rect(ctx, bx + dx + 2, by + dy + 2, ww - 4, 2, ribL); }
    rect(ctx, bx - 3, by - 6, 6, 7, INK); rect(ctx, bx - 2, by - 5, 4, 5, '#2f6fc0');
    rect(ctx, bx - 10, by, 4, 6, rib); rect(ctx, bx + 6, by, 4, 6, rib);
  }
}
