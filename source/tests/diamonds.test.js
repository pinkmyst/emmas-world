import { presentsBetween, rollDiamonds, shopStatus, buy, totalShopPrice } from '../src/game/diamonds.js';
import { WORLDS, SHOP_WORLDS, ALL_WORLDS } from '../src/game/worlds-data.js';
import { makeRng } from '../src/game/rng.js';
import { config } from '../src/config.js';
import { SONG_IDS } from '../src/audio/music.js';

const E = config.rules.presentEvery;

export const tests = {
  'present appears when passing 7000'(t) {
    t.eq(E, 7000);
    t.eq(presentsBetween(6990, 7020, E), 1);
    t.eq(presentsBetween(6000, 6990, E), 0);
    t.eq(presentsBetween(13990, 14010, E), 1, 'again at 14000');
  },
  'diamonds are always 1 to 20, and all values happen'(t) {
    const rng = makeRng(9), seen = new Set();
    for (let i = 0; i < 2000; i++) { const d = rollDiamonds(rng); t.ok(d >= 1 && d <= 20, 'got ' + d); seen.add(d); }
    t.eq(seen.size, 20);
  },
  'ten famous places for sale, each with a price'(t) {
    t.eq(SHOP_WORLDS.length, 10);
    for (const w of SHOP_WORLDS) t.ok(WORLDS[w].price > 0, w);
  },
  'buying needs enough diamonds'(t) {
    t.eq(shopStatus('paris', [], 3).state, 'need-more');
    t.eq(shopStatus('paris', [], 3).missing, WORLDS.paris.price - 3);
    t.eq(buy('paris', { diamonds: 3, owned: [], worlds: ['park'] }), null);
  },
  'buying takes the diamonds and adds the place to the game'(t) {
    const r = buy('paris', { diamonds: 30, owned: [], worlds: ['park', 'school'] });
    t.eq(r.diamonds, 30 - WORLDS.paris.price);
    t.eq(r.owned.join(), 'paris'); t.eq(r.worlds.join(), 'park,school,paris');
  },
  'cannot buy the same place twice'(t) {
    t.eq(shopStatus('paris', ['paris'], 99).state, 'owned');
    t.eq(buy('paris', { diamonds: 99, owned: ['paris'], worlds: [] }), null);
  },
  'everything costs a reachable total'(t) { const n = totalShopPrice(); t.ok(n > 50 && n < 200, 'total ' + n); },
  'every world has a song'(t) { for (const w of ALL_WORLDS) t.ok(SONG_IDS.includes(WORLDS[w].song), w + ' song ' + WORLDS[w].song); },
  'every world has six spots inside the play area'(t) {
    for (const w of ALL_WORLDS) {
      const sp = WORLDS[w].spots; t.eq(sp.length, 6, w);
      for (const p of sp) t.ok(p.x >= 28 && p.x <= 292 && p.y >= 70 && p.y <= 138, w);
    }
  },
};
