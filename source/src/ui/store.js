// The Diamond Store: 10 famous places to buy with diamonds. Bought places join the game.

import { rect, box } from '../art/px.js';
import { drawText } from '../art/font.js';
import { drawDiamond, drawDiamondCount } from '../art/diamond.js';
import { worldBackground } from '../art/worlds.js';
import { confetti, sparkle, drawFx, updateFx, clearFx } from '../art/fx.js';
import { WORLDS, SHOP_WORLDS } from '../game/worlds-data.js';
import { shopStatus, buy } from '../game/diamonds.js';
import { loadSettings, saveSettings } from '../store.js';
import { sfx } from '../audio/sfx.js';
import { startMusic } from '../audio/music.js';
import { button, drawButton, buttonsDown, buttonsUp } from './button.js';
import { panel } from './hud.js';

const CW = 61, CH = 58, GAP = 2, X0 = 3, ROWS = [23, 84];

function cardPos(i) { return { x: X0 + (i % 5) * (CW + GAP), y: ROWS[Math.floor(i / 5)] }; }

export function createStore(go) {
  let t = 0, pick = null, justBought = null, pressed = -1;
  const back = button('BACK', 8, 154, 64, 18, '#e8dcf0', () => { sfx.click(); go('title'); });
  const yes = button('BUY IT!', 92, 128, 64, 18, '#9be27f', () => doBuy());
  const no = button('NO', 164, 128, 64, 18, '#e8dcf0', () => { sfx.click(); pick = null; });
  const ok = button('OK', 128, 128, 64, 18, '#a8d4f5', () => { sfx.click(); pick = null; });

  function save() { return loadSettings(); }

  function doBuy() {
    const st = save();
    const r = buy(pick, { diamonds: st.diamonds || 0, owned: st.owned || [], worlds: st.worlds });
    if (!r) { pick = null; return; }
    st.diamonds = r.diamonds; st.owned = r.owned; st.worlds = r.worlds; saveSettings(st);
    justBought = pick; pick = null;
    sfx.best(); confetti(90);
    const i = SHOP_WORLDS.indexOf(justBought), p = cardPos(i); sparkle(p.x + CW / 2, p.y + 20, 20);
  }

  function dialogButtons() {
    if (!pick) return [];
    const st = save(), s = shopStatus(pick, st.owned || [], st.diamonds || 0);
    return s.state === 'can-buy' ? [yes, no] : [ok];
  }

  return {
    enter() { pick = null; justBought = null; clearFx(); startMusic('park'); },
    update(dt) { t += dt; updateFx(dt); },
    draw(ctx) {
      const st = save(), owned = st.owned || [], d = st.diamonds || 0;
      rect(ctx, 0, 0, 320, 180, '#2a2350');
      for (let y = 0; y < 180; y += 12) for (let x = (y / 12 % 2) * 12; x < 320; x += 24) rect(ctx, x, y, 12, 12, '#312a5c');
      drawText(ctx, 'DIAMOND STORE', 160, 5, '#ffffff', { align: 'center', scale: 2, outline: '#3a2a3f' });
      drawDiamondCount(ctx, 262, 8, d);
      SHOP_WORLDS.forEach((w, i) => {
        const { x, y } = cardPos(i), s = shopStatus(w, owned, d), lift = pressed === i ? 1 : 0;
        const fill = s.state === 'owned' ? '#d8f5c8' : s.state === 'can-buy' ? '#fff3b0' : '#f3eaf7';
        box(ctx, x, y + lift, CW, CH, fill);
        if (s.state === 'can-buy' && Math.sin(t * 4 + i) > 0.3) rect(ctx, x + 1, y + lift, CW - 2, 1, '#ffffff');
        ctx.drawImage(worldBackground(w), x + 3, y + 3 + lift, CW - 6, 30);
        rect(ctx, x + 3, y + 33 + lift, CW - 6, 1, '#3a2a3f');
        if (s.state !== 'owned') { ctx.save(); ctx.globalAlpha = 0.35; rect(ctx, x + 3, y + 3 + lift, CW - 6, 30, '#2a2350'); ctx.restore(); }
        drawText(ctx, WORLDS[w].title, x + CW / 2, y + 36 + lift, '#3a2a3f', { align: 'center' });
        if (s.state === 'owned') drawText(ctx, 'OWNED', x + CW / 2, y + 46 + lift, '#2f8a3a', { align: 'center' });
        else {
          drawDiamond(ctx, x + CW / 2 - 13, y + 46 + lift, 1);
          drawText(ctx, String(s.price), x + CW / 2 - 1, y + 46 + lift, s.state === 'can-buy' ? '#2a7fe0' : '#8a7a90');
        }
      });
      drawButton(ctx, back);
      drawText(ctx, owned.length + '/' + SHOP_WORLDS.length + ' PLACES', 6, 8, '#cfc6ff');
      drawText(ctx, 'WIN DIAMONDS: SCORE 7000', 314, 156, '#ffd84d', { align: 'right' });
      drawText(ctx, 'IN A GAME TO GET A PRESENT', 314, 166, '#ffd84d', { align: 'right' });
      if (justBought && !pick) drawText(ctx, WORLDS[justBought].title + ' IS IN YOUR GAME NOW!', 160, 145, '#9be27f', { align: 'center', outline: '#3a2a3f' });
      if (pick) drawDialog(ctx, pick, st, d);
      drawFx(ctx);
    },
    down(x, y) {
      if (pick) return buttonsDown(dialogButtons(), x, y);
      if (buttonsDown([back], x, y)) return;
      pressed = SHOP_WORLDS.findIndex((w, i) => { const p = cardPos(i); return x >= p.x && x < p.x + CW && y >= p.y && y < p.y + CH; });
    },
    move() {},
    up(x, y) {
      if (pick) return buttonsUp(dialogButtons(), x, y);
      if (buttonsUp([back], x, y)) return;
      const i = pressed; pressed = -1;
      if (i < 0) return;
      const p = cardPos(i);
      if (x >= p.x && x < p.x + CW && y >= p.y && y < p.y + CH) { sfx.click(); pick = SHOP_WORLDS[i]; justBought = null; }
    },
  };

  function drawDialog(ctx, w, st, d) {
    const s = shopStatus(w, st.owned || [], d);
    panel(ctx, 56, 14, 208, 140);
    drawText(ctx, WORLDS[w].title, 160, 20, '#3a2a3f', { align: 'center', scale: 2 });
    rect(ctx, 103, 37, 114, 65, '#3a2a3f');
    ctx.drawImage(worldBackground(w), 104, 38, 112, 63);
    if (s.state === 'owned') {
      drawText(ctx, 'YOU OWN THIS PLACE!', 160, 108, '#2f8a3a', { align: 'center' });
      drawText(ctx, 'IT IS IN YOUR GAME', 160, 117, '#5b4660', { align: 'center' });
    } else if (s.state === 'can-buy') {
      drawText(ctx, 'BUY FOR', 140, 110, '#3a2a3f', { align: 'right' });
      drawDiamond(ctx, 146, 110, 1);
      drawText(ctx, s.price + ' ?', 158, 110, '#2a7fe0');
    } else {
      drawText(ctx, 'YOU NEED ' + s.missing + ' MORE', 160, 106, '#e2455e', { align: 'center' });
      drawText(ctx, 'DIAMONDS. SCORE 7000 IN', 160, 114, '#5b4660', { align: 'center' });
      drawText(ctx, 'A GAME TO WIN A PRESENT!', 160, 122, '#5b4660', { align: 'center' });
    }
    dialogButtons().forEach((b) => drawButton(ctx, b));
  }
}
