// World registry for drawing: cached static backgrounds, animated layers, spot bases and name plates.

import { makeCanvas, rect, ellipse, box, shade, px } from './px.js';
import { drawText, textWidth } from './font.js';
import { WORLDS } from '../game/worlds-data.js';
import { drawParkStatic, drawParkAnim } from './world-park.js';
import { drawSchoolStatic, drawSchoolAnim } from './world-school.js';
import { drawHouseStatic, drawHouseAnim } from './world-house.js';
import { drawParisStatic, drawParisAnim, drawNewYorkStatic, drawNewYorkAnim } from './world-paris-ny.js';
import { drawColombiaStatic, drawColombiaAnim, drawHawaiiStatic, drawHawaiiAnim } from './world-colombia-hawaii.js';
import { drawLondonStatic, drawLondonAnim, drawEgyptStatic, drawEgyptAnim } from './world-london-egypt.js';
import { drawJapanStatic, drawJapanAnim, drawMoonStatic, drawMoonAnim } from './world-japan-moon.js';
import { drawNorthPoleStatic, drawNorthPoleAnim, drawToysStatic, drawToysAnim } from './world-pole-toys.js';

const ART = {
  park: { still: drawParkStatic, anim: drawParkAnim },
  school: { still: drawSchoolStatic, anim: drawSchoolAnim },
  house: { still: drawHouseStatic, anim: drawHouseAnim },
  paris: { still: drawParisStatic, anim: drawParisAnim },
  newyork: { still: drawNewYorkStatic, anim: drawNewYorkAnim },
  colombia: { still: drawColombiaStatic, anim: drawColombiaAnim },
  hawaii: { still: drawHawaiiStatic, anim: drawHawaiiAnim },
  london: { still: drawLondonStatic, anim: drawLondonAnim },
  egypt: { still: drawEgyptStatic, anim: drawEgyptAnim },
  japan: { still: drawJapanStatic, anim: drawJapanAnim },
  moon: { still: drawMoonStatic, anim: drawMoonAnim },
  northpole: { still: drawNorthPoleStatic, anim: drawNorthPoleAnim },
  toys: { still: drawToysStatic, anim: drawToysAnim },
};
const bg = {};

export function worldBackground(id) {
  if (!ART[id]) id = 'park';
  if (!bg[id]) {
    const [c, cx] = makeCanvas(320, 180);
    ART[id].still(cx, WORLDS[id].spots);
    bg[id] = c;
  }
  return bg[id];
}

export function drawWorld(ctx, id, t) {
  if (!ART[id]) id = 'park';
  ctx.drawImage(worldBackground(id), 0, 0);
  ART[id].anim(ctx, t);
}

export const hasArt = (id) => !!ART[id];

const MAT = ['#ff7f7f', '#7fc8ff', '#ffd84d', '#7cd66b', '#b78cf0', '#ff9f43'];

// The place a person stands. i picks a colour for mats and cushions.
export function drawSpotBase(ctx, worldId, x, y, i, glow) {
  const kind = WORLDS[worldId].spot;
  if (glow) { ellipse(ctx, x, y, 16, 6, 'rgba(255,248,170,0.55)'); }
  if (kind === 'stone') {
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, '#a39d95'); ellipse(ctx, x, y, 10, 3, '#cfc9c1');
    rect(ctx, x - 5, y - 1, 4, 1, '#ece8e2');
  } else if (kind === 'mat') {
    const c = MAT[i % MAT.length];
    rect(ctx, x - 11, y - 3, 22, 8, '#3a2a3f'); rect(ctx, x - 10, y - 2, 20, 6, c); rect(ctx, x - 10, y - 2, 20, 1, shade(c, 0.35));
    rect(ctx, x - 10, y + 3, 20, 1, shade(c, -0.2));
  } else if (kind === 'snow') {
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, '#c9d6ea'); ellipse(ctx, x, y, 10, 3, '#ffffff');
    rect(ctx, x - 4, y - 2, 5, 1, '#ffffff'); px(ctx, x + 5, y, '#dfe8f5');
  } else if (kind === 'sand') {
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, '#d9a35c'); ellipse(ctx, x, y, 10, 3, '#f7d79a');
    px(ctx, x - 5, y - 1, '#fff1c8'); px(ctx, x + 4, y, '#e0b26e');
  } else if (kind === 'cobble') {
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, '#9a8f86'); ellipse(ctx, x, y, 10, 3, '#c9bfb4');
    rect(ctx, x - 6, y - 1, 12, 1, '#b5aa9e'); rect(ctx, x, y - 2, 1, 4, '#b5aa9e');
  } else if (kind === 'crater') {
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, '#8d8f9c'); ellipse(ctx, x, y + 1, 8, 2, '#6f717e');
    rect(ctx, x - 9, y - 1, 6, 1, '#b8bac6');
  } else {
    const c = MAT[(i + 2) % MAT.length];
    ellipse(ctx, x, y + 1, 12, 4, '#3a2a3f'); ellipse(ctx, x, y + 1, 11, 3, shade(c, -0.2)); ellipse(ctx, x, y, 10, 3, c);
    px(ctx, x, y, shade(c, -0.3)); rect(ctx, x - 6, y - 2, 4, 1, shade(c, 0.4));
  }
}

// Name plate under the spot. state: 'empty' | 'done' | 'hint' | 'wrong'
export function drawPlate(ctx, worldId, x, y, name, state, t) {
  const w = Math.max(24, textWidth(name) + 8), h = 11;
  const kind = WORLDS[worldId].spot;
  let px0 = Math.round(x - w / 2), py = y + 5;
  if (state === 'wrong') px0 += Math.round(Math.sin(t * 60) * 2);
  const wood = ['stone', 'cobble', 'sand', 'snow', 'crater'].includes(kind);
  let fill = wood ? '#d6a066' : kind === 'mat' ? '#fffdf5' : '#fff1e4';
  if (state === 'done') fill = '#ffe066';
  if (state === 'hint' && Math.sin(t * 10) > 0) fill = '#fff6a8';
  if (wood) { rect(ctx, x - 1, y + 3, 2, 3, '#6b4229'); }
  box(ctx, px0, py, w, h, fill);
  if (wood && state !== 'done') rect(ctx, px0 + 2, py + 5, w - 4, 1, shade(fill, -0.1));
  drawText(ctx, name, x, py + 2, state === 'done' ? '#7a4e14' : '#3a2a3f', { align: 'center' });
  if (state === 'done') { drawText(ctx, '*', px0 + w - 3, py - 4, '#ffd84d', { outline: '#3a2a3f' }); }
}

export function worldTitle(id) { return WORLDS[id].banner || WORLDS[id].title; }
