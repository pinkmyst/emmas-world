// Top bar: round, the draining timer bar, seconds, score. Plus banners and panels.

import { rect, box, shade } from '../art/px.js';
import { drawText } from '../art/font.js';
import { config } from '../config.js';

const S = config.style;

export function drawHud(ctx, s, t) {
  rect(ctx, 0, 0, 320, 15, S.hudBg);
  rect(ctx, 0, 15, 320, 1, 'rgba(42,28,48,0.4)');
  drawText(ctx, 'ROUND ' + s.round, 4, 4, '#ffffff');
  // timer bar
  const bx = 78, bw = 120, by = 3, bh = 9;
  const f = s.limit > 0 ? s.timeLeft / s.limit : 0;
  let c = f > 0.5 ? S.good : f > 0.25 ? S.warn : S.danger;
  if (s.phase === 'play' && f <= 0.25 && Math.sin(t * 20) > 0) c = '#ffffff';
  rect(ctx, bx - 1, by - 1, bw + 2, bh + 2, '#1e1424');
  rect(ctx, bx, by, bw, bh, '#4a3a50');
  const fw = Math.round(bw * Math.max(0, Math.min(1, f)));
  rect(ctx, bx, by, fw, bh, c); rect(ctx, bx, by, fw, 2, shade(c, 0.4)); rect(ctx, bx, by + bh - 2, fw, 2, shade(c, -0.2));
  drawText(ctx, s.timeLeft.toFixed(1), bx + bw + 6, 4, f <= 0.25 && s.phase === 'play' ? S.danger : '#ffffff');
  drawText(ctx, String(s.score), 298, 4, S.gold, { align: 'right' });
}

export function banner(ctx, lines, t, color = '#ffffff') {
  const h = 28 + (lines.length - 1) * 11;
  const y = 58 - h / 2;
  rect(ctx, 0, y, 320, h, 'rgba(42,28,48,0.6)');
  rect(ctx, 0, y, 320, 1, 'rgba(255,255,255,0.3)'); rect(ctx, 0, y + h - 1, 320, 1, 'rgba(255,255,255,0.3)');
  lines.forEach((ln, i) => {
    const big = i === 0;
    drawText(ctx, ln, 160, y + 7 + (big ? 0 : 18 + (i - 1) * 11), big ? color : '#ffffff',
      { align: 'center', scale: big ? 2 : 1, shadow: '#3a2a3f', wave: big ? t : undefined });
  });
}

export function panel(ctx, x, y, w, h) {
  rect(ctx, 0, 0, 320, 180, 'rgba(42,28,48,0.45)');
  box(ctx, x, y, w, h, S.paper);
  rect(ctx, x + 3, y + 3, w - 6, 1, '#f0dcc0');
}
