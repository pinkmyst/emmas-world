// Drawing for the play scene: world, spots, tray, people, effects, HUD and panels.

import { config } from '../config.js';
import { rect, ellipse, box } from '../art/px.js';
import { drawText } from '../art/font.js';
import { drawWorld, drawSpotBase, drawPlate, worldTitle } from '../art/worlds.js';
import { drawPerson } from '../art/people.js';
import { drawFx } from '../art/fx.js';
import { drawDiamond } from '../art/diamond.js';
import { drawHud, banner, panel } from './hud.js';
import { drawButton } from './button.js';
import { loadSettings } from '../store.js';

const P = config.play, W = config.style.trayWood;

function drawTray(ctx) {
  const y = P.trayTop;
  rect(ctx, 0, y, 320, 30, W[1]);
  rect(ctx, 0, y, 320, 2, W[3]); rect(ctx, 0, y + 2, 320, 1, W[0]);
  for (let r = y + 9; r < 180; r += 8) rect(ctx, 0, r, 320, 1, W[2]);
  for (let x = 40; x < 320; x += 80) rect(ctx, x, y + 3, 1, 27, W[2]);
  rect(ctx, 0, y - 1, 320, 1, '#3a2a3f');
}

function personPose(v, id, dragging) {
  const l = v.look[id];
  if (dragging) return ['held', false];
  if (l.happy > 0) return ['happy', false];
  return ['idle', l.blink < 0];
}

export function drawPlay(ctx, v, pauseBtn, overBtns, pauseBtns) {
  const s = v.s, t = v.t;
  drawWorld(ctx, s.worldId, t);

  // spots and the people already placed (back row first so the front row overlaps it)
  const order = s.spots.map((sp, i) => i).sort((a, b) => s.spots[a].y - s.spots[b].y);
  for (const i of order) {
    const sp = s.spots[i];
    drawSpotBase(ctx, s.worldId, sp.x, sp.y, i, v.hover === i || v.hintT[i] > 0);
  }
  for (const i of order) {
    const sp = s.spots[i], person = v.people[sp.owner];
    if (sp.filled) {
      const [pose, blink] = personPose(v, sp.owner, false);
      const hop = v.look[sp.owner].hop > 0 ? Math.round(Math.sin((v.look[sp.owner].hop / 0.4) * Math.PI) * 5) : 0;
      drawPerson(ctx, person, sp.x, sp.y - hop, pose, blink, hop === 0);
    }
    const state = sp.filled ? 'done' : v.wrongT[i] > 0 ? 'wrong' : v.hintT[i] > 0 ? 'hint' : 'empty';
    drawPlate(ctx, s.worldId, sp.x, sp.y, person.name, state, t);
  }

  drawTray(ctx);
  const dragId = v.drag ? v.drag.id : null;
  s.tray.forEach((id, k) => {
    if (id === dragId) return;
    const p = v.pos[id], [pose, blink] = personPose(v, id, false);
    const bob = s.phase === 'play' && Math.floor(t * 2.5 + k) % 2 === 0 ? 1 : 0;
    drawPerson(ctx, v.people[id], p.x, p.y - bob, pose, blink);
  });
  if (dragId && s.tray.includes(dragId)) {
    const p = v.pos[dragId];
    if (v.hover >= 0) { const sp = s.spots[v.hover]; ellipse(ctx, sp.x, sp.y + 1, 9, 2, 'rgba(42,28,48,0.35)'); }
    else { ellipse(ctx, p.x, p.y + P.lift, 6, 2, 'rgba(42,28,48,0.3)'); }
    const wig = Math.round(Math.sin(t * 18) * 0.6);
    drawPerson(ctx, v.people[dragId], p.x + wig, p.y, 'held', false, false);
  }

  drawFx(ctx);
  if (v.slowT > 0 && s.phase !== 'over' && !(v.present && v.present.active)) {
    const y = 18 + (v.toastT > 0 ? 34 : 0);
    box(ctx, 84, y, 152, 22, '#cfeeff');
    drawText(ctx, 'TIMER SLOWED DOWN!', 160, y + 4, '#2a7fe0', { align: 'center', wave: t });
    drawText(ctx, '+' + config.rules.slowBonus + ' SECONDS', 160, y + 13, '#3a2a3f', { align: 'center' });
  }
  if (v.toastT > 0 && s.phase !== 'over' && !(v.present && v.present.active)) drawUnlockToast(ctx, v, t);
  drawHud(ctx, s, t);
  if (s.phase !== 'over') drawButton(ctx, pauseBtn);
  if (v.present && v.present.active) { v.present.draw(ctx, t); drawFx(ctx); return; }

  if (s.phase === 'ready') {
    const lines = ['ROUND ' + s.round, worldTitle(s.worldId)];
    if (s.round > 1) lines.push('FASTER!  ' + s.limit.toFixed(2).replace(/0$/, '') + ' SECONDS');
    else lines.push('PUT EVERYONE ON THEIR NAME!');
    banner(ctx, lines, t);
  }
  if (s.phase === 'clear') banner(ctx, ['GREAT JOB!', 'NEXT ROUND IS FASTER'], t, config.style.gold);
  if (s.phase === 'over') drawOver(ctx, v, overBtns, t);
  else if (v.paused) {
    panel(ctx, 64, 50, 192, 76);
    drawText(ctx, 'PAUSED', 160, 62, '#3a2a3f', { align: 'center', scale: 2 });
    drawText(ctx, 'TIME IS STOPPED', 160, 84, '#5b4660', { align: 'center' });
    pauseBtns.forEach((b) => drawButton(ctx, b));
  }
}

function drawUnlockToast(ctx, v, t) {
  const p = v.unlockedNow, y = 20 - Math.round(Math.max(0, v.toastT - 3.2) * 80);   // slides down, then stays
  box(ctx, 70, y, 180, 32, '#fff1a8');
  drawPerson(ctx, p, 88, y + 29, 'happy', false, false);
  drawText(ctx, 'SECRET FRIEND UNLOCKED!', 166, y + 7, '#e2455e', { align: 'center' });
  drawText(ctx, p.name + ' CAN PLAY NOW', 166, y + 18, '#3a2a3f', { align: 'center', wave: t });
}

function drawOver(ctx, v, btns, t) {
  const s = v.s, st = loadSettings();
  panel(ctx, 60, 28, 200, 118);
  drawText(ctx, "TIME'S UP!", 160, 36, '#e2455e', { align: 'center', scale: 2, shadow: '#f0c8c8' });
  drawText(ctx, 'SCORE', 160, 56, '#5b4660', { align: 'center' });
  drawText(ctx, String(s.score), 160, 66, '#3a2a3f', { align: 'center', scale: 2 });
  if (v.newBest) drawText(ctx, 'NEW BEST!', 160, 84, '#ff5c9a', { align: 'center', wave: t });
  else drawText(ctx, 'BEST ' + st.best, 160, 84, '#5b4660', { align: 'center' });
  drawText(ctx, 'ROUND ' + s.round + '   PLACED ' + s.placedTotal, 160, 98, '#5b4660', { align: 'center' });
  if (v.unlockedNow) {
    drawText(ctx, 'NEW FRIEND: ' + v.unlockedNow.name + '!', 160, 108, '#ff5c9a', { align: 'center', wave: t });
    drawPerson(ctx, v.unlockedNow, 240, 112, 'happy', false, false);
  } else if (s.fastest !== null && s.fastest >= 0.1) drawText(ctx, 'FASTEST ' + s.fastest.toFixed(1) + ' S', 160, 108, '#5b4660', { align: 'center' });
  if (v.diamondsWon > 0) { drawDiamond(ctx, 216, 58, 1); drawText(ctx, '+' + v.diamondsWon, 228, 58, '#2a7fe0'); }
  btns.forEach((b) => drawButton(ctx, b));
}
