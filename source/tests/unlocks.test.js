import { nextUnlock, isAvailable, friendCounts } from '../src/game/unlocks.js';
import { makeRng } from '../src/game/rng.js';
import { DEFAULT_FAMILY } from '../src/game/family.js';
import { faceTopRows } from '../src/art/people.js';
import { config } from '../src/config.js';

const F = DEFAULT_FAMILY, MIN = config.rules.unlockMinPlayers;
const byName = (n) => F.find((p) => p.name === n);

export const tests = {
  'secret friends start locked'(t) {
    t.eq(isAvailable(byName('SARAH'), []), false); t.eq(isAvailable(byName('EMMA'), []), true);
    t.eq(friendCounts(F, []).total, 8);
  },
  'no unlock below 5000'(t) { t.eq(nextUnlock(F, [], 4999, 4, MIN, false), null); },
  'an unlock at 5000 with 4 players picks one hidden friend'(t) {
    const id = nextUnlock(F, [], 5000, 4, MIN, false, makeRng(1));
    t.ok(F.some((p) => p.id === id && p.unlockAt), 'got ' + id);
  },
  'only one friend per game'(t) { t.eq(nextUnlock(F, [], 99999, 6, MIN, true, makeRng(1)), null); },
  'nothing unlocks with fewer than 4 players'(t) { t.eq(nextUnlock(F, [], 9000, 3, MIN, false), null); },
  'order is shuffled, never repeats, and finds all eight'(t) {
    const orders = new Set();
    for (let seed = 1; seed <= 20; seed++) {
      const rng = makeRng(seed), got = [];
      for (let game = 0; game < 12; game++) { const id = nextUnlock(F, got, 5000, 4, MIN, false, rng); if (id) got.push(id); }
      t.eq(got.length, 8, 'seed ' + seed); t.eq(new Set(got).size, 8, 'no repeats');
      orders.add(got.join());
    }
    t.ok(orders.size > 10, 'orders differ between runs (' + orders.size + ' of 20)');
  },
  'nothing left after all eight'(t) {
    t.eq(nextUnlock(F, F.filter((p) => p.unlockAt).map((p) => p.id), 9000, 6, MIN, false), null);
  },
  'every built-in name fits a sign'(t) { for (const p of F) t.ok(p.name.length <= config.rules.nameMax, p.name); },
  'Chippy the elf is the smallest person'(t) {
    const c = byName('CHIPPY'); t.eq(c.kind, 'elf');
    for (const p of F) if (p.kind !== 'dog' && p !== c) t.ok(faceTopRows(c) < faceTopRows(p), 'shorter than ' + p.name);
  },
  'Oliver is a small dog'(t) { t.eq(byName('OLIVER').kind, 'dog'); t.ok(faceTopRows(byName('OLIVER')) < faceTopRows(byName('EMMA')), 'shorter than Emma'); },
  'heights: Javier > Rossana > Nicole = Amelia > Sarah = Emma'(t) {
    const h = (n) => faceTopRows(byName(n));
    t.ok(h('JAVIER') > h('ROSSANA'), 'dad taller than mom');
    t.ok(h('ROSSANA') > h('NICOLE'), 'mom taller than Nicole');
    t.eq(h('NICOLE'), h('AMELIA'));
    t.ok(h('AMELIA') > h('SARAH'), 'Amelia taller than Sarah');
    t.eq(h('SARAH'), h('EMMA'));
  },
  'every sprite fits its 30-row box'(t) { for (const p of F) t.ok(28 - faceTopRows(p) - 6 >= 0, p.name); },
};
