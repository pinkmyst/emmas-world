// 5x7 pixel font drawn in code. Uppercase, digits, a little punctuation,
// and Spanish accents (Á É Í Ó Ú Ñ Ü) drawn as a mark above the letter.

const G = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110',
  C: '01110 10001 10000 10000 10000 10001 01110', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000',
  G: '01110 10001 10000 10111 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '01110 00100 00100 00100 00100 00100 01110', J: '00111 00010 00010 00010 00010 10010 01100',
  K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 10001 11001 10101 10011 10001 10001',
  O: '01110 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000',
  Q: '01110 10001 10001 10001 10101 10010 01101', R: '11110 10001 10001 11110 10100 10010 10001',
  S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100',
  U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100',
  W: '10001 10001 10001 10101 10101 10101 01010', X: '10001 10001 01010 00100 01010 10001 10001',
  Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  0: '01110 10001 10011 10101 11001 10001 01110', 1: '00100 01100 00100 00100 00100 00100 01110',
  2: '01110 10001 00001 00010 00100 01000 11111', 3: '11111 00010 00100 00010 00001 10001 01110',
  4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110',
  6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000',
  8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100',
  ' ': '00000 00000 00000 00000 00000 00000 00000', '.': '00000 00000 00000 00000 00000 01100 01100',
  '!': '00100 00100 00100 00100 00100 00000 00100', '?': '01110 10001 00001 00010 00100 00000 00100',
  ':': '00000 01100 01100 00000 01100 01100 00000', '-': '00000 00000 00000 11111 00000 00000 00000',
  '+': '00000 00100 00100 11111 00100 00100 00000', '/': '00001 00010 00010 00100 01000 01000 10000',
  "'": '00100 00100 01000 00000 00000 00000 00000', ',': '00000 00000 00000 00000 01100 00100 01000',
  '@': '00000 01010 11111 11111 01110 00100 00000', // heart
  '*': '00100 00100 11111 01110 01010 10001 00000', // star
};
const ROWS = {};
for (const k in G) ROWS[k] = G[k].split(' ').map((r) => [...r].map((b) => b === '1'));

const ACCENT = { 'Á': ['A', 'acute'], 'É': ['E', 'acute'], 'Í': ['I', 'acute'], 'Ó': ['O', 'acute'],
  'Ú': ['U', 'acute'], 'Ñ': ['N', 'tilde'], 'Ü': ['U', 'dots'] };

export const GLYPH_W = 5, GLYPH_H = 7;

export function textWidth(str, scale = 1) {
  const n = [...String(str)].length;
  return n ? (n * 6 - 1) * scale : 0;
}

function glyph(ctx, ch, x, y, s) {
  let mark = null;
  if (ACCENT[ch]) { [ch, mark] = ACCENT[ch]; }
  const rows = ROWS[ch] || ROWS['?'];
  for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (rows[j][i]) ctx.fillRect(x + i * s, y + j * s, s, s);
  if (mark === 'acute') { ctx.fillRect(x + 2 * s, y - 2 * s, s, s); ctx.fillRect(x + 3 * s, y - 3 * s, s, s); }
  if (mark === 'tilde') { ctx.fillRect(x + s, y - 2 * s, 2 * s, s); ctx.fillRect(x + 3 * s, y - 3 * s, 2 * s, s); ctx.fillRect(x, y - 3 * s, s, s); }
  if (mark === 'dots') { ctx.fillRect(x + s, y - 2 * s, s, s); ctx.fillRect(x + 3 * s, y - 2 * s, s, s); }
}

// opts: { scale, align: 'left'|'center'|'right', shadow: colour, outline: colour, wave: t }
export function drawText(ctx, str, x, y, color, opts = {}) {
  const s = opts.scale || 1;
  str = String(str).toUpperCase();
  const w = textWidth(str, s);
  let sx = Math.round(opts.align === 'center' ? x - w / 2 : opts.align === 'right' ? x - w : x);
  const chars = [...str];
  const pass = (c, dx, dy) => {
    ctx.fillStyle = c;
    chars.forEach((ch, i) => {
      const wy = opts.wave !== undefined ? Math.round(Math.sin(opts.wave * 5 + i * 0.7) * s) : 0;
      glyph(ctx, ch, sx + i * 6 * s + dx, Math.round(y) + wy + dy, s);
    });
  };
  if (opts.outline) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) pass(opts.outline, dx * s, dy * s);
  if (opts.shadow) pass(opts.shadow, s, s);
  pass(color, 0, 0);
  return w;
}

// Normalise a typed name: uppercase, only characters the font can draw, max length.
export function cleanName(str, max) {
  const ok = new Set([...Object.keys(G), ...Object.keys(ACCENT)]);
  return [...String(str || '').toUpperCase()].filter((c) => ok.has(c) && c !== '@' && c !== '*').join('').slice(0, max).trim();
}
