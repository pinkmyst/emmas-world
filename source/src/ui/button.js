// Chunky pixel buttons drawn on the canvas, with a pressed state for touch.

import { box, rect } from '../art/px.js';
import { drawText } from '../art/font.js';

export function button(label, x, y, w, h, color, onTap, opts = {}) {
  return { label, x, y, w, h, color, onTap, pressed: false, scale: opts.scale || 1, icon: opts.icon || null };
}

export function drawButton(ctx, b) {
  const dy = b.pressed ? 1 : 0;
  if (!b.pressed) rect(ctx, b.x + 1, b.y + b.h, b.w - 2, 2, 'rgba(42,28,48,0.45)');
  box(ctx, b.x, b.y + dy, b.w, b.h, b.color, { shadow: false });
  if (b.icon === 'pause') {
    rect(ctx, b.x + b.w / 2 - 3, b.y + 3 + dy, 2, b.h - 6, '#3a2a3f'); rect(ctx, b.x + b.w / 2 + 1, b.y + 3 + dy, 2, b.h - 6, '#3a2a3f');
  } else if (b.icon === 'full') {
    const x = b.x + 3, y = b.y + 3 + dy, w = b.w - 6, h = b.h - 6, c = '#3a2a3f';
    rect(ctx, x, y, 3, 1, c); rect(ctx, x, y, 1, 3, c); rect(ctx, x + w - 3, y, 3, 1, c); rect(ctx, x + w - 1, y, 1, 3, c);
    rect(ctx, x, y + h - 1, 3, 1, c); rect(ctx, x, y + h - 3, 1, 3, c); rect(ctx, x + w - 3, y + h - 1, 3, 1, c); rect(ctx, x + w - 1, y + h - 3, 1, 3, c);
  } else {
    const s = b.scale;
    drawText(ctx, b.label, b.x + b.w / 2, b.y + (b.h - 7 * s) / 2 + dy, '#3a2a3f', { align: 'center', scale: s });
  }
}

const inside = (b, x, y) => x >= b.x - 2 && x <= b.x + b.w + 2 && y >= b.y - 2 && y <= b.y + b.h + 2;

export function buttonsDown(list, x, y) {
  let hit = false;
  for (const b of list) { b.pressed = inside(b, x, y); hit = hit || b.pressed; }
  return hit;
}

export function buttonsUp(list, x, y) {
  let fired = null;
  for (const b of list) { if (b.pressed && inside(b, x, y)) fired = b; b.pressed = false; }
  if (fired) fired.onTap();
  return !!fired;
}
