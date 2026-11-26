// World registry for drawing: cached static backgrounds, animated layers, spot bases and name plates.

import { makeCanvas, rect, ellipse, box, shade, px } from './px.js';
import { drawText, textWidth } from './font.js';
import { WORLDS } from '../game/worlds-data.js';
import { drawParkStatic, drawParkAnim } from './world-park.js';
import { drawSchoolStatic, drawSchoolAnim } from './world-school.js';
import { drawHouseStatic, drawHouseAnim } from './world-house.js';

const ART = {
  park: { still: drawParkStatic, anim: drawParkAnim },
  school: { still: drawSchoolStatic, anim: drawSchoolAnim },
  house: { still: drawHouseStatic, anim: drawHouseAnim },
};
const bg = {};

export function drawWorld(ctx, id, t) {
  if (!bg[id]) {
    const [c, cx] = makeCanvas(320, 180);
    ART[id].still(cx, WORLDS[id].spots);
    bg[id] = c;
  }
  ctx.drawImage(bg[id], 0, 0);
  ART[id].anim(ctx, t);
}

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
  let fill = kind === 'stone' ? '#d6a066' : kind === 'mat' ? '#fffdf5' : '#fff1e4';
  if (state === 'done') fill = '#ffe066';
  if (state === 'hint' && Math.sin(t * 10) > 0) fill = '#fff6a8';
  if (kind === 'stone') { rect(ctx, x - 1, y + 3, 2, 3, '#6b4229'); }
  box(ctx, px0, py, w, h, fill);
  if (kind === 'stone' && state !== 'done') rect(ctx, px0 + 2, py + 5, w - 4, 1, shade(fill, -0.1));
  drawText(ctx, name, x, py + 2, state === 'done' ? '#7a4e14' : '#3a2a3f', { align: 'center' });
  if (state === 'done') { drawText(ctx, '*', px0 + w - 3, py - 4, '#ffd84d', { outline: '#3a2a3f' }); }
}

export function worldTitle(id) { return WORLDS[id].title; }
