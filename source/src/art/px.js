// Small pixel drawing helpers for the 320x180 canvas.

export function rect(ctx, x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function px(ctx, x, y, c) { rect(ctx, x, y, 1, 1, c); }

export function ellipse(ctx, cx, cy, rx, ry, c) {
  ctx.fillStyle = c;
  for (let y = -ry; y <= ry; y++) {
    const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry || 1))));
    ctx.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1);
  }
}

export function disc(ctx, cx, cy, r, c) { ellipse(ctx, cx, cy, r, r, c); }

// Checkerboard dither of colour c over a box (for soft pixel-art gradients).
export function dither(ctx, x, y, w, h, c, phase = 0) {
  ctx.fillStyle = c;
  for (let j = 0; j < h; j++) {
    for (let i = (j + phase) % 2; i < w; i += 2) ctx.fillRect(x + i, y + j, 1, 1);
  }
}

// Vertical banded gradient with a dithered row between bands.
export function bands(ctx, x, y, w, h, colors) {
  const bh = h / colors.length;
  colors.forEach((c, i) => rect(ctx, x, y + Math.round(i * bh), w, Math.ceil(bh) + 1, c));
  for (let i = 1; i < colors.length; i++) {
    const by = y + Math.round(i * bh);
    dither(ctx, x, by - 2, w, 2, colors[i]);
    dither(ctx, x, by, w, 2, colors[i - 1], 1);
  }
}

// Lighten (+) or darken (-) a #rrggbb colour by amt (-1..1).
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt));
  r = f(r); g = f(g); b = f(b);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return [c, ctx];
}

// Rounded pixel box with dark border, light top edge and shadow underneath.
export function box(ctx, x, y, w, h, fill, opt = {}) {
  const ink = opt.ink || '#3a2a3f';
  if (opt.shadow !== false) rect(ctx, x + 1, y + h, w - 1, 2, 'rgba(42,28,48,0.35)');
  rect(ctx, x + 1, y, w - 2, h, ink);
  rect(ctx, x, y + 1, w, h - 2, ink);
  rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  rect(ctx, x + 2, y + 1, w - 4, 1, shade(fill, 0.35));
  rect(ctx, x + 1, y + h - 2, w - 2, 1, shade(fill, -0.18));
}

// Simple deterministic random for scenery placement.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
