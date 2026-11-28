// Family sprites, drawn pixel by pixel from a few settings (no image files).
// A person = { id, name, size:'kid'|'bigkid'|'adult'|'tall', build:'slim'|'broad', skin, hair, hairStyle,
//   top, bottomType:'pants'|'dress'|'shorts', bottom, shoes, extra, accent, pattern }
// Sprite is 18x30; feet stand on row 28. Poses: idle, held, happy. Blink closes the eyes.

import { shade } from './px.js';
import { drawDog, DOG_FACE_ROWS } from './dog.js';

export const SW = 18, SH = 30, FEET = 28;
// size -> [leg rows, body rows]. Four heights: kid < bigkid < adult < tall.
export const HEIGHTS = { tiny: [2, 5], kid: [3, 6], bigkid: [4, 7], adult: [5, 8], tall: [6, 9] };
const dims = (p) => HEIGHTS[p.size] || HEIGHTS.kid;
// rows from the feet line up to the top of the face (used for picking and tests)
export function faceTopRows(p) { if (p.kind === 'dog') return DOG_FACE_ROWS; const [l, b] = dims(p); return l + b + 7; }
const OUT = '#3a2a3f', EYE = '#2a1c30', MOUTH = '#c4485a', BLUSH = '#ff9fa0';

function grid() {
  const a = new Array(SW * SH).fill(null);
  const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < SW && y < SH && c) a[y * SW + x] = c; };
  const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(x + i, y + j, c); };
  return { a, set, rect, get: (x, y) => (x < 0 || y < 0 || x >= SW || y >= SH ? null : a[y * SW + x]) };
}

function backHair(g, p, ft, bt) {
  const h = p.hair;
  if (p.hairStyle === 'long' || p.hairStyle === 'bangs') { g.rect(3, ft, 12, bt - ft + 4, shade(h, -0.12)); }
  if (p.hairStyle === 'wavy') {
    const d = shade(h, -0.12), end = bt + 5;
    g.rect(3, ft, 12, end - ft, d);
    for (let y = ft + 2; y < end; y++) { if ((y - ft) % 3 !== 0) { g.set(2, y, d); g.set(15, y, d); } }
    g.set(4, end, d); g.set(6, end, d); g.set(11, end, d); g.set(13, end, d);
  }
  if (p.hairStyle === 'ponytail') { g.rect(14, ft, 2, 6, shade(h, -0.1)); g.set(15, ft + 6, shade(h, -0.1)); }
  if (p.hairStyle === 'pigtails') {
    g.rect(1, ft + 1, 3, 4, h); g.set(2, ft + 5, h); g.rect(14, ft + 1, 3, 4, h); g.set(15, ft + 5, h);
  }
  if (p.hairStyle === 'bun') { g.rect(7, ft - 6, 4, 3, h); g.set(8, ft - 6, shade(h, 0.25)); }
  if (p.hairStyle === 'curly') {
    for (let y = ft; y < ft + 6; y++) { g.set(3, y, h); g.set(14, y, h); }
    g.set(2, ft + 1, h); g.set(15, ft + 1, h); g.set(2, ft + 4, h); g.set(15, ft + 4, h);
  }
}

function frontHair(g, p, ft) {
  const h = p.hair, hi = shade(h, 0.28), st = p.hairStyle;
  if (st === 'buzz') {
    g.rect(6, ft - 2, 6, 1, h); g.rect(5, ft - 1, 8, 1, h); g.rect(4, ft, 10, 1, h);
    g.set(4, ft + 1, h); g.set(13, ft + 1, h); g.rect(7, ft - 2, 2, 1, hi);
    return;
  }
  g.rect(6, ft - 3, 6, 1, h); g.rect(5, ft - 2, 8, 1, h); g.rect(4, ft - 1, 10, 1, h); g.rect(4, ft, 10, 1, h);
  if (st === 'bangs') g.rect(4, ft + 1, 10, 1, h);                  // full straight fringe
  else if (st === 'wavy') { g.rect(4, ft + 1, 6, 1, h); g.set(4, ft + 2, h); g.set(5, ft + 2, h); }   // side swoop
  else { g.rect(4, ft + 1, 3, 1, h); g.rect(10, ft + 1, 4, 1, h); }  // fringe with a parting
  g.rect(7, ft - 2, 2, 1, hi); g.set(6, ft - 1, hi);                 // shine
  if (st === 'short') { g.set(4, ft + 2, h); g.set(13, ft + 2, h); }
  if (st === 'bob' || st === 'long' || st === 'curly' || st === 'bangs' || st === 'wavy') {
    g.rect(3, ft, 2, 7, h); g.rect(13, ft, 2, 7, h); g.set(3, ft - 1, h); g.set(14, ft - 1, h);
  }
  if (st === 'wavy') { g.rect(9, ft - 3, 2, 1, hi); g.set(3, ft + 7, h); g.set(14, ft + 7, h); g.set(2, ft + 2, h); g.set(15, ft + 2, h); }
  if (st === 'bangs') { g.rect(6, ft + 1, 6, 1, shade(h, 0.12)); }
  if (st === 'curly') { g.rect(5, ft - 4, 2, 1, h); g.rect(9, ft - 4, 3, 1, h); g.set(3, ft + 7, h); g.set(14, ft + 7, h); }
  if (st === 'ponytail' || st === 'pigtails') { g.set(4, ft + 2, h); g.set(13, ft + 2, h); }
  if (st === 'pigtails') { g.set(4, ft + 1, p.accent); g.set(13, ft + 1, p.accent); }
  if (st === 'ponytail') g.set(14, ft, p.accent);
}

function face(g, p, ft, pose, blink) {
  const sk = p.skin, dk = shade(sk, -0.14);
  g.rect(5, ft, 8, 7, sk);
  g.rect(6, ft + 6, 6, 1, dk);                        // jaw shade
  g.set(4, ft + 3, sk); g.set(13, ft + 3, sk);        // ears
  const happy = pose === 'happy';
  if (blink || happy) { g.set(7, ft + 4, EYE); g.set(10, ft + 4, EYE); if (happy) { g.set(6, ft + 3, EYE); g.set(11, ft + 3, EYE); } }
  else { g.rect(7, ft + 3, 1, 2, EYE); g.rect(10, ft + 3, 1, 2, EYE); }
  g.set(6, ft + 5, BLUSH); g.set(11, ft + 5, BLUSH);
  if (happy) { g.rect(8, ft + 5, 2, 1, EYE); g.rect(8, ft + 6, 2, 1, MOUTH); }
  else if (pose === 'held') { g.rect(8, ft + 5, 2, 2, EYE); }
  else { g.rect(8, ft + 5, 2, 1, MOUTH); }
}

function extras(g, p, ft) {
  const a = p.accent, h = p.hair;
  switch (p.extra) {
    case 'bow': g.rect(4, ft - 4, 2, 2, a); g.rect(7, ft - 4, 2, 2, a); g.set(6, ft - 3, shade(a, -0.3)); break;
    case 'glasses':
      g.rect(6, ft + 2, 6, 1, OUT); g.set(6, ft + 3, OUT); g.set(11, ft + 3, OUT); g.set(6, ft + 4, OUT); g.set(11, ft + 4, OUT);
      g.set(8, ft + 3, '#cfe8ff'); g.set(9, ft + 3, '#cfe8ff'); break;
    case 'beard': g.rect(5, ft + 5, 8, 2, h); g.rect(4, ft + 2, 1, 4, h); g.rect(13, ft + 2, 1, 4, h); g.rect(8, ft + 5, 2, 1, MOUTH); break;
    case 'mustache': g.rect(7, ft + 5, 4, 1, h); g.rect(8, ft + 6, 2, 1, MOUTH); break;
    case 'cap': g.rect(5, ft - 3, 8, 3, a); g.rect(3, ft, 9, 1, shade(a, -0.25)); g.rect(6, ft - 3, 3, 1, shade(a, 0.3)); break;
    case 'headband': g.rect(4, ft - 1, 10, 1, a); break;
    case 'earrings': g.set(4, ft + 4, '#ffd84d'); g.set(13, ft + 4, '#ffd84d'); break;
    case 'flower': g.rect(11, ft - 3, 3, 3, a); g.set(12, ft - 2, '#ffd84d'); break;
    default: break;
  }
}

function body(g, p, bt, bh, legH, pose) {
  const top = p.top, topD = shade(top, -0.2), topL = shade(top, 0.25);
  const broad = p.build === 'broad';
  const x0 = broad ? 4 : 5, w = broad ? 10 : 8;
  const legC = p.bottomType === 'pants' ? p.bottom : p.skin;
  // legs and shoes
  const spread = pose === 'held' ? 1 : 0;
  g.rect(6 - spread, bt + bh, 2, legH, legC); g.rect(10 + spread, bt + bh, 2, legH, legC);
  if (p.bottomType === 'shorts') { g.rect(6, bt + bh, 2, 1, p.bottom); g.rect(10, bt + bh, 2, 1, p.bottom); g.rect(7, bt + bh, 4, 1, p.bottom); }
  g.rect(5 - spread, FEET, 3, 1, p.shoes); g.rect(10 + spread, FEET, 3, 1, p.shoes);
  // torso
  g.rect(x0, bt, w, bh, top);
  g.rect(x0 + w - 1, bt + 1, 1, bh - 1, topD); g.rect(x0, bt, w, 1, topL);
  g.rect(8, bt, 2, 1, p.skin);                                         // neck
  if (p.pattern === 'stripes') for (let y = bt + 2; y < bt + bh - 1; y += 2) g.rect(x0, y, w, 1, topL);
  if (p.pattern === 'badge') { g.rect(8, bt + 2, 2, 2, p.accent); }
  if (p.pattern === 'overalls') { g.rect(6, bt, 1, bh, p.bottom); g.rect(11, bt, 1, bh, p.bottom); g.rect(6, bt + bh - 3, 6, 3, p.bottom); }
  if (p.bottomType === 'pants' || p.bottomType === 'shorts') g.rect(x0, bt + bh - 1, w, 1, p.bottom);
  if (p.bottomType === 'dress') {
    const d = p.bottom;
    g.rect(x0, bt + bh - 2, w, 2, d); g.rect(x0 - 1, bt + bh, w + 2, 2, d); g.rect(x0 - 1, bt + bh + 1, w + 2, 1, shade(d, -0.18));
  }
  // arms
  const ax0 = x0 - 1, ax1 = x0 + w;
  if (pose === 'idle') {
    g.rect(ax0, bt, 1, 2, top); g.rect(ax1, bt, 1, 2, topD);
    g.rect(ax0, bt + 2, 1, bh - 3, p.skin); g.rect(ax1, bt + 2, 1, bh - 3, shade(p.skin, -0.1));
  } else {
    // arms up beside the head
    g.rect(ax0, bt - 1, 1, 2, top); g.rect(ax1, bt - 1, 1, 2, topD);
    g.rect(ax0 - 1, bt - 4, 1, 3, p.skin); g.rect(ax1 + 1, bt - 4, 1, 3, p.skin);
  }
}

function outline(g) {
  const add = [];
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    if (g.get(x, y)) continue;
    if (g.get(x - 1, y) || g.get(x + 1, y) || g.get(x, y - 1) || g.get(x, y + 1)) add.push([x, y]);
  }
  for (const [x, y] of add) g.set(x, y, OUT);
}

// Chippy, Emma's own Christmas elf (an original design): floppy green hat with a bell, pointy ears,
// zig-zag tunic hem, gold-buckle belt, red-and-white striped stockings, curly-toe shoes.
function elfBits(g, p, ft, bt, bh, legH, pose) {
  const hat = '#2f9e58', trim = '#e2455e', bell = '#ffd84d';
  const s = pose === 'held' ? 1 : 0;
  for (let y = bt + bh; y < FEET; y++) {
    const c = (y - bt - bh) % 2 ? '#ffffff' : trim;
    g.rect(6 - s, y, 2, 1, c); g.rect(10 + s, y, 2, 1, c);
  }
  g.set(4 - s, FEET - 1, p.shoes); g.set(13 + s, FEET - 1, p.shoes);
  for (let x = 5; x <= 12; x += 2) g.set(x, bt + bh, p.top);
  g.rect(5, bt + bh - 2, 8, 1, '#5e3a22'); g.rect(8, bt + bh - 2, 2, 1, bell);
  g.set(3, ft + 2, p.skin); g.set(3, ft + 3, p.skin); g.set(14, ft + 2, p.skin); g.set(14, ft + 3, p.skin); g.set(2, ft + 1, p.skin); g.set(15, ft + 1, p.skin);
  g.rect(4, ft - 1, 10, 1, trim);
  g.rect(5, ft - 2, 8, 1, hat); g.rect(6, ft - 3, 6, 1, hat); g.rect(7, ft - 4, 5, 1, hat); g.rect(8, ft - 5, 4, 1, hat);
  g.rect(10, ft - 6, 3, 1, hat); g.rect(12, ft - 7, 2, 1, hat); g.set(14, ft - 7, bell); g.set(14, ft - 6, bell);
  g.set(7, ft - 3, shade(hat, 0.3)); g.set(8, ft - 4, shade(hat, 0.3));
}

export function buildGrid(p, pose = 'idle', blink = false) {
  const g = grid();
  if (p.kind === 'dog') { drawDog(g, p, pose, blink); outline(g); return g.a; }
  const [legH, bh] = dims(p);
  const bt = FEET - legH - bh, ft = bt - 7;
  backHair(g, p, ft, bt);
  body(g, p, bt, bh, legH, pose);
  face(g, p, ft, pose, blink);
  frontHair(g, p, ft);
  extras(g, p, ft);
  if (p.kind === 'elf') elfBits(g, p, ft, bt, bh, legH, pose);
  outline(g);
  return g.a;
}

const cache = new Map();
export function sprite(p, pose = 'idle', blink = false) {
  const key = JSON.stringify([p.kind, p.fur, p.ears, p.size, p.build, p.skin, p.hair, p.hairStyle, p.top, p.bottomType, p.bottom,
    p.shoes, p.extra, p.accent, p.pattern, pose, blink]);
  let c = cache.get(key);
  if (!c) {
    const a = buildGrid(p, pose, blink);
    c = document.createElement('canvas'); c.width = SW; c.height = SH;
    const ctx = c.getContext('2d');
    a.forEach((col, i) => { if (col) { ctx.fillStyle = col; ctx.fillRect(i % SW, (i / SW) | 0, 1, 1); } });
    cache.set(key, c);
  }
  return c;
}


// Draw a person with feet centred at (x, y).
export function drawPerson(ctx, p, x, y, pose = 'idle', blink = false, shadow = true) {
  if (shadow) {
    ctx.fillStyle = 'rgba(42,28,48,0.28)';
    ctx.fillRect(Math.round(x) - 6, Math.round(y) + 1, 12, 2);
    ctx.fillRect(Math.round(x) - 4, Math.round(y) + 3, 8, 1);
  }
  ctx.drawImage(sprite(p, pose, blink), Math.round(x) - 9, Math.round(y) - FEET);
}
