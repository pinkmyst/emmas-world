// School classroom: chalkboard, windows, clock, bookshelf, alphabet banner, wooden floor.

import { rect, px, ellipse, disc, dither, shade } from './px.js';
import { drawText } from './font.js';

const C = {
  wall: '#f6e7c8', wallD: '#ecd8b2', trim: '#d9a066', trimD: '#b5763f', floor: '#c98d55', floorD: '#a8703f',
  floorL: '#dba06a', board: '#2f5e4b', boardD: '#264d3e', frame: '#8a5a3b', frameD: '#6b4229', chalk: '#e8f4ec',
  sky: '#a6dcf7', winFrame: '#fffdf6', winD: '#d8d0c0', leaf: '#5fa845', ink: '#3a2a3f',
};

function windowAt(ctx, x, y, w, h) {
  rect(ctx, x - 1, y - 1, w + 2, h + 2, C.ink); rect(ctx, x, y, w, h, C.winFrame);
  rect(ctx, x + 3, y + 3, w - 6, h - 6, C.sky);
  rect(ctx, x + 3, y + h - 14, w - 6, 11, '#8ccd74');
  disc(ctx, x + w - 12, y + h - 16, 8, C.leaf); disc(ctx, x + w - 14, y + h - 18, 5, '#7cc65a');
  rect(ctx, x + w / 2 - 1, y + 3, 2, h - 6, C.winFrame); rect(ctx, x + 3, y + h / 2 - 1, w - 6, 2, C.winFrame);
  rect(ctx, x - 3, y + h, w + 6, 3, C.winD); rect(ctx, x - 3, y + h, w + 6, 1, C.winFrame);
}

function books(ctx, x, y, w) {
  const cols = ['#e2455e', '#4a6fd1', '#ffd84d', '#7cc65a', '#b78cf0', '#ff9f43'];
  let i = 0;
  for (let bx = x; bx < x + w - 2; bx += 3) {
    const h = 7 + ((bx * 7) % 3);
    rect(ctx, bx, y - h, 3, h, C.ink); rect(ctx, bx, y - h + 1, 2, h - 1, cols[i++ % cols.length]);
  }
}

export function drawSchoolStatic(ctx) {
  rect(ctx, 0, 0, 320, 92, C.wall);
  for (let y = 4; y < 74; y += 8) for (let x = (y % 16 ? 4 : 0); x < 320; x += 8) px(ctx, x, y, C.wallD);
  // alphabet banner
  rect(ctx, 0, 16, 320, 1, C.trimD);
  const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; const fl = ['#ff7fb0', '#7fc8ff', '#ffd84d', '#7cc65a', '#b78cf0'];
  // windows
  windowAt(ctx, 12, 22, 52, 42); windowAt(ctx, 256, 22, 52, 42);
  // chalkboard
  rect(ctx, 95, 21, 130, 44, C.ink); rect(ctx, 96, 22, 128, 42, C.frame); rect(ctx, 96, 22, 128, 1, shade(C.frame, 0.25));
  rect(ctx, 99, 25, 122, 36, C.board); dither(ctx, 99, 25, 122, 2, C.boardD);
  drawText(ctx, 'ABC', 106, 30, C.chalk); drawText(ctx, '1+2=3', 106, 42, C.chalk);
  drawText(ctx, '@', 152, 30, '#ff9fc4');
  // chalk sun and smiley
  disc(ctx, 196, 37, 7, C.chalk); disc(ctx, 196, 37, 6, C.board);
  px(ctx, 194, 35, C.chalk); px(ctx, 198, 35, C.chalk); rect(ctx, 194, 39, 5, 1, C.chalk); px(ctx, 193, 38, C.chalk); px(ctx, 199, 38, C.chalk);
  for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; px(ctx, 196 + Math.cos(t) * 10, 37 + Math.sin(t) * 10, C.chalk); }
  rect(ctx, 172, 52, 30, 1, C.chalk);
  rect(ctx, 94, 64, 132, 3, C.frameD); rect(ctx, 94, 64, 132, 1, C.frame);
  rect(ctx, 110, 63, 5, 1, '#ffffff'); rect(ctx, 120, 63, 4, 1, '#ffd84d'); rect(ctx, 200, 63, 6, 2, '#5b6b8a');
  // banner flags over everything
  for (let i = 0; i < 26; i++) {
    const x = 4 + i * 12;
    rect(ctx, x, 17, 9, 7, fl[i % 5]); px(ctx, x, 23, C.wall); px(ctx, x + 8, 23, C.wall); rect(ctx, x + 1, 24, 7, 1, fl[i % 5]); rect(ctx, x + 3, 25, 3, 1, fl[i % 5]);
    ctx.save(); ctx.globalAlpha = 0.9; drawText(ctx, abc[i], x + 2, 18, C.ink, { scale: 1 }); ctx.restore();
  }
  // bookshelf left of board and cabinet with globe on the right
  rect(ctx, 70, 52, 22, 40, C.ink); rect(ctx, 71, 53, 20, 39, C.frame);
  rect(ctx, 73, 55, 16, 15, C.frameD); rect(ctx, 73, 72, 16, 18, C.frameD);
  books(ctx, 73, 70, 16); books(ctx, 73, 90, 16);
  rect(ctx, 230, 70, 22, 22, C.ink); rect(ctx, 231, 71, 20, 21, '#7fa8d1'); rect(ctx, 231, 71, 20, 2, '#a6c8ea');
  rect(ctx, 240, 66, 2, 5, C.ink);
  disc(ctx, 241, 60, 7, C.ink); disc(ctx, 241, 60, 6, '#5cb8ea');
  rect(ctx, 237, 57, 4, 3, '#7cc65a'); rect(ctx, 242, 61, 3, 3, '#7cc65a'); px(ctx, 239, 56, '#c7ecff');
  // wainscot
  rect(ctx, 0, 74, 320, 18, C.trim);
  for (let x = 0; x < 320; x += 16) rect(ctx, x, 76, 1, 16, C.trimD);
  rect(ctx, 0, 74, 320, 2, C.trimD); rect(ctx, 0, 74, 320, 1, shade(C.trim, 0.3));
  // floor
  rect(ctx, 0, 92, 320, 88, C.floor);
  rect(ctx, 0, 92, 320, 2, C.floorD);
  for (let y = 99, r = 0; y < 180; y += 8, r++) {
    rect(ctx, 0, y, 320, 1, C.floorD);
    for (let x = (r % 2) * 24; x < 320; x += 48) rect(ctx, x, y - 7, 1, 7, C.floorD);
    rect(ctx, 0, y + 1, 320, 1, C.floorL);
  }
  // backpacks on the wainscot hooks
  const bp = [['#ff7fb0', 30], ['#7fc8ff', 286]];
  for (const [c, x] of bp) { rect(ctx, x - 5, 80, 10, 11, C.ink); rect(ctx, x - 4, 81, 8, 9, c); rect(ctx, x - 3, 85, 6, 3, shade(c, -0.2)); }
}

export function drawSchoolAnim(ctx, t) {
  // wall clock with moving hands
  const x = 236, y = 34;
  disc(ctx, x, y, 7, C.ink); disc(ctx, x, y, 6, '#ffffff'); disc(ctx, x, y, 5, '#fffaf0');
  for (let a = 0; a < 4; a++) px(ctx, x + Math.round(Math.cos(a * Math.PI / 2) * 5), y + Math.round(Math.sin(a * Math.PI / 2) * 5), C.ink);
  const m = t * 0.5, h = t * 0.04;
  for (let r = 1; r <= 4; r++) px(ctx, x + Math.round(Math.cos(m - Math.PI / 2) * r), y + Math.round(Math.sin(m - Math.PI / 2) * r), C.ink);
  for (let r = 1; r <= 2; r++) px(ctx, x + Math.round(Math.cos(h) * r), y + Math.round(Math.sin(h) * r), '#e2455e');
  // a cloud passes behind each window
  for (const [wx] of [[15], [259]]) {
    const cxw = wx + 4 + ((t * 2 + wx) % 46);
    ctx.save(); ctx.beginPath(); ctx.rect(wx, 25, 46, 20); ctx.clip();
    ellipse(ctx, cxw, 32, 6, 2, '#ffffff'); disc(ctx, cxw + 2, 30, 2, '#ffffff');
    ctx.restore();
  }
}
