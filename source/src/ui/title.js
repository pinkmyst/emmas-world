// Title screen: the park, the game name, the family waving, PLAY and SETTINGS.

import { drawWorld, drawSpotBase } from '../art/worlds.js';
import { drawPerson } from '../art/people.js';
import { drawText } from '../art/font.js';
import { rect } from '../art/px.js';
import { drawFx, updateFx, sparkle } from '../art/fx.js';
import { button, drawButton, buttonsDown, buttonsUp } from './button.js';
import { loadSettings, playingPeople } from '../store.js';
import { friendCounts } from '../game/unlocks.js';
import { drawDiamondCount } from '../art/diamond.js';
import { sfx } from '../audio/sfx.js';
import { startMusic, setSong, setTempoForRound } from '../audio/music.js';

export function createTitle(go, actions) {
  let t = 0, people = [], blinks = {};
  const btns = [
    button('PLAY', 112, 112, 96, 22, '#9be27f', () => { sfx.click(); go('play'); }, { scale: 2 }),
    button('SETTINGS', 78, 140, 78, 15, '#ffd98a', () => { sfx.click(); actions.openSettings(); }),
    button('STORE', 164, 140, 78, 15, '#9fd8ff', () => { sfx.click(); go('store'); }),
    button('', 300, 4, 16, 14, '#e8dcf0', () => { actions.fullscreen(); }, { icon: 'full' }),
  ];

  return {
    enter() {
      people = playingPeople(loadSettings());
      people.forEach((p) => { blinks[p.id] = Math.random() * 3; });
      setSong('park'); setTempoForRound(1); startMusic('park');
    },
    update(dt) {
      t += dt; updateFx(dt);
      for (const id in blinks) { blinks[id] -= dt; if (blinks[id] < -0.12) blinks[id] = 2 + Math.random() * 3; }
    },
    draw(ctx) {
      drawWorld(ctx, 'park', t);
      rect(ctx, 0, 0, 320, 180, 'rgba(255,255,255,0.08)');
      drawText(ctx, "EMMA'S", 160, 12, '#ffffff', { align: 'center', scale: 2, outline: '#3a2a3f', wave: t * 0.6 });
      drawText(ctx, 'WORLD', 160, 32, '#ffd84d', { align: 'center', scale: 4, outline: '#3a2a3f', shadow: '#c46a1e' });
      const n = people.length, gap = Math.min(46, 260 / Math.max(1, n));
      people.forEach((p, i) => {
        const x = Math.round(160 - ((n - 1) * gap) / 2 + i * gap), y = 102;
        const phase = (t * 1.2 + i * 0.35) % (n * 0.5 + 1.5);
        const hopping = phase < 0.4;
        const hop = hopping ? Math.round(Math.sin((phase / 0.4) * Math.PI) * 6) : 0;
        drawSpotBase(ctx, 'park', x, y, i, false);
        drawPerson(ctx, p, x, y - hop, hopping ? 'happy' : 'idle', blinks[p.id] < 0, hop === 0);
      });
      btns.forEach((b) => drawButton(ctx, b));
      const st = loadSettings();
      const fc = friendCounts(st.family, st.unlocked || []);
      const line = (st.best ? 'BEST ' + st.best + '   ' : '') + 'SECRET FRIENDS ' + fc.found + '/' + fc.total;
      drawText(ctx, line, 160, 163, '#ffffff', { align: 'center', outline: '#3a2a3f' });
      drawText(ctx, 'DRAG EACH PERSON TO THEIR NAME', 160, 172, '#ffffff', { align: 'center', outline: '#3a2a3f' });
      drawDiamondCount(ctx, 6, 6, st.diamonds || 0);
      drawFx(ctx);
    },
    down(x, y) { if (!buttonsDown(btns, x, y)) { sparkle(x, y, 8); sfx.pick(); } },
    move() {},
    up(x, y) { buttonsUp(btns, x, y); },
  };
}
