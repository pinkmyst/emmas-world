// House living room: striped wallpaper, couch, window with curtains, fireplace, rug, plant, sleeping cat.

import { rect, px, ellipse, disc, dither, shade } from './px.js';

const C = {
  wall: '#f9dcd2', stripe: '#f3c9bc', base: '#fffaf6', baseD: '#e6cfc6', floor: '#b9784a', floorD: '#9a6038',
  floorL: '#cf8f5e', couch: '#7fb2d9', couchD: '#5d8fba', couchL: '#a6cdea', rug: '#e8676b', rugD: '#c94f58',
  rugL: '#ffd36b', brick: '#c0644c', brickD: '#9b4a39', stone: '#e8dcd0', curtain: '#8fc1e3', curtainD: '#6ea3cc',
  sky: '#a6dcf7', leaf: '#5fa845', leafD: '#3f7d34', pot: '#d9734c', ink: '#3a2a3f', frame: '#c48a52',
};

function frame(ctx, x, y, w, h, inner) {
  rect(ctx, x - 1, y - 1, w + 2, h + 2, C.ink); rect(ctx, x, y, w, h, C.frame);
  rect(ctx, x + 2, y + 2, w - 4, h - 4, inner);
}

export function drawHouseStatic(ctx) {
  rect(ctx, 0, 0, 320, 92, C.wall);
  for (let x = 0; x < 320; x += 10) rect(ctx, x, 0, 3, 88, C.stripe);
  for (let y = 8; y < 80; y += 14) for (let x = 6 + ((y / 14) % 2) * 5; x < 320; x += 10) px(ctx, x, y, '#ffffff');
  // window with curtains
  rect(ctx, 129, 15, 62, 46, C.ink); rect(ctx, 130, 16, 60, 44, '#fffdf6'); rect(ctx, 133, 19, 54, 38, C.sky);
  rect(ctx, 133, 46, 54, 11, '#8ccd74'); disc(ctx, 170, 30, 5, '#fff4b8');
  rect(ctx, 159, 19, 2, 38, '#fffdf6'); rect(ctx, 133, 37, 54, 2, '#fffdf6');
  rect(ctx, 124, 12, 72, 3, C.ink); rect(ctx, 124, 12, 72, 2, '#8a5a3b');
  for (const [x, d] of [[122, 1], [186, -1]]) {
    rect(ctx, x, 14, 12, 50, C.curtain);
    for (let i = 2; i < 12; i += 4) rect(ctx, x + i, 14, 1, 50, C.curtainD);
    rect(ctx, x + (d > 0 ? 11 : 0), 14, 1, 50, C.ink);
  }
  rect(ctx, 128, 60, 64, 4, C.ink); rect(ctx, 129, 60, 62, 3, '#8a5a3b');
  for (let i = 0; i < 6; i++) { disc(ctx, 134 + i * 10, 57, 3, C.leaf); px(ctx, 134 + i * 10, 56, ['#ff7aa8', '#ffd84d', '#ffffff'][i % 3]); }
  // family picture frames
  frame(ctx, 30, 20, 16, 14, '#ffe9a8'); px(ctx, 36, 26, '#ff7aa8'); px(ctx, 38, 26, '#ff7aa8'); rect(ctx, 36, 27, 3, 1, '#ff7aa8'); px(ctx, 37, 28, '#ff7aa8');
  frame(ctx, 52, 16, 22, 18, '#bfe3f7'); ellipse(ctx, 63, 30, 9, 3, '#7cc65a'); disc(ctx, 59, 23, 2, '#fff4b8');
  frame(ctx, 84, 22, 14, 12, '#ffd1dc'); disc(ctx, 91, 28, 2, '#b78cf0');
  // fireplace
  rect(ctx, 234, 40, 68, 52, C.ink); rect(ctx, 235, 41, 66, 51, C.brick);
  for (let y = 44, r = 0; y < 92; y += 5, r++) { rect(ctx, 235, y, 66, 1, C.brickD); for (let x = 235 + (r % 2) * 5; x < 301; x += 10) rect(ctx, x, y - 4, 1, 4, C.brickD); }
  rect(ctx, 230, 36, 76, 6, C.ink); rect(ctx, 231, 37, 74, 4, C.stone); rect(ctx, 231, 37, 74, 1, '#ffffff');
  rect(ctx, 249, 56, 38, 36, C.ink); rect(ctx, 250, 57, 36, 35, '#3a2430');
  rect(ctx, 254, 86, 28, 3, '#6b4229'); rect(ctx, 256, 84, 24, 2, '#8a5a3b');
  // mantel things
  rect(ctx, 240, 28, 6, 8, C.ink); rect(ctx, 241, 29, 4, 7, '#ffd84d'); px(ctx, 243, 27, '#ff9f43');
  rect(ctx, 288, 30, 8, 6, C.ink); rect(ctx, 289, 31, 6, 5, '#7fc8ff');
  // couch
  rect(ctx, 6, 56, 76, 30, C.ink); rect(ctx, 7, 57, 74, 28, C.couchD);
  rect(ctx, 10, 58, 32, 16, C.couch); rect(ctx, 46, 58, 32, 16, C.couch); rect(ctx, 10, 58, 32, 1, C.couchL); rect(ctx, 46, 58, 32, 1, C.couchL);
  rect(ctx, 4, 66, 8, 22, C.ink); rect(ctx, 5, 67, 6, 20, C.couch); rect(ctx, 76, 66, 8, 22, C.ink); rect(ctx, 77, 67, 6, 20, C.couch);
  rect(ctx, 12, 74, 64, 10, C.couchL); rect(ctx, 12, 83, 64, 1, C.couchD);
  rect(ctx, 16, 62, 10, 8, '#ffd84d'); rect(ctx, 62, 62, 10, 8, '#ff9fc4');
  rect(ctx, 10, 88, 3, 4, C.ink); rect(ctx, 75, 88, 3, 4, C.ink);
  // floor lamp and plant
  rect(ctx, 103, 40, 1, 52, C.ink); rect(ctx, 98, 90, 11, 2, C.ink);
  rect(ctx, 96, 30, 15, 10, C.ink); rect(ctx, 97, 31, 13, 8, '#fff1b8'); rect(ctx, 97, 38, 13, 1, '#ffd84d');
  dither(ctx, 94, 40, 19, 6, 'rgba(255,241,184,0.5)');
  rect(ctx, 207, 78, 14, 14, C.ink); rect(ctx, 208, 79, 12, 13, C.pot); rect(ctx, 208, 79, 12, 2, shade(C.pot, 0.25));
  for (const [x, y, r] of [[214, 70, 7], [208, 64, 5], [220, 62, 5], [214, 58, 4]]) { disc(ctx, x, y, r + 1, C.ink); disc(ctx, x, y, r, C.leafD); disc(ctx, x - 1, y - 1, r - 2, C.leaf); }
  // baseboard + floor
  rect(ctx, 0, 88, 320, 4, C.base); rect(ctx, 0, 91, 320, 1, C.baseD);
  rect(ctx, 0, 92, 320, 88, C.floor);
  for (let y = 98, r = 0; y < 180; y += 7, r++) {
    rect(ctx, 0, y, 320, 1, C.floorD); rect(ctx, 0, y + 1, 320, 1, C.floorL);
    for (let x = (r % 3) * 20; x < 320; x += 60) rect(ctx, x, y - 6, 1, 6, C.floorD);
  }
  // big round rug
  ellipse(ctx, 160, 122, 108, 22, C.ink); ellipse(ctx, 160, 122, 106, 21, C.rugD);
  ellipse(ctx, 160, 122, 98, 18, C.rug); ellipse(ctx, 160, 122, 80, 14, C.rugL); ellipse(ctx, 160, 122, 76, 13, C.rug);
  for (let a = 0; a < 16; a++) { const t = a * Math.PI / 8; ellipse(ctx, 160 + Math.cos(t) * 88, 122 + Math.sin(t) * 16, 2, 1, C.rugL); }
}

export function drawHouseAnim(ctx, t) {
  // fire
  const fx = 268, fy = 84;
  for (let i = 0; i < 5; i++) {
    const h = 8 + Math.round((Math.sin(t * 9 + i * 1.7) + 1) * 3), x = fx - 10 + i * 5;
    rect(ctx, x, fy - h, 4, h, '#ff6c3a'); rect(ctx, x + 1, fy - h + 3, 2, h - 3, '#ffb03a'); px(ctx, x + 1, fy - 3, '#fff1b8');
  }
  if (Math.sin(t * 5) > 0.3) px(ctx, fx - 4 + Math.round(Math.sin(t * 3) * 6), fy - 18 - (t * 20 % 8), '#ffd84d');
  // sleeping cat on the rug edge, tail swishes
  const cx = 302, cy = 128;
  ellipse(ctx, cx, cy, 9, 4, C.ink); ellipse(ctx, cx, cy, 8, 3, '#ff9f43'); rect(ctx, cx - 5, cy - 1, 10, 1, '#ffbf73');
  disc(ctx, cx - 8, cy - 2, 4, C.ink); disc(ctx, cx - 8, cy - 2, 3, '#ff9f43');
  px(ctx, cx - 11, cy - 6, C.ink); px(ctx, cx - 6, cy - 6, C.ink); rect(ctx, cx - 10, cy - 2, 2, 1, C.ink); rect(ctx, cx - 7, cy - 2, 2, 1, C.ink);
  const sw = Math.round(Math.sin(t * 2) * 2);
  rect(ctx, cx + 8, cy - 1 + sw, 4, 2, C.ink); rect(ctx, cx + 8, cy + sw, 3, 1, '#ff9f43');
  if (Math.floor(t) % 4 === 0) { px(ctx, cx - 12, cy - 9 - (t % 1) * 4, C.ink); }
  // window clouds
  ctx.save(); ctx.beginPath(); ctx.rect(133, 19, 54, 18); ctx.clip();
  const x = 130 + ((t * 2.5) % 70);
  ellipse(ctx, x, 26, 7, 2, '#ffffff'); disc(ctx, x + 2, 24, 3, '#ffffff');
  ctx.restore();
}
