import { nextUnlock, isAvailable, friendCounts } from '../src/game/unlocks.js';
import { DEFAULT_FAMILY } from '../src/game/family.js';
import { faceTopRows } from '../src/art/people.js';
import { config } from '../src/config.js';

const F = DEFAULT_FAMILY, MIN = config.rules.unlockMinPlayers;
const byName = (n) => F.find((p) => p.name === n);

export const tests = {
  'secret friends start locked'(t) {
    t.eq(isAvailable(byName('SARAH'), []), false); t.eq(isAvailable(byName('EMMA'), []), true);
    t.eq(friendCounts(F, []).total, 4);
  },
  'no unlock below 5000'(t) { t.eq(nextUnlock(F, [], 4999, 4, MIN, false), null); },
  'Sarah unlocks first at 5000 with 4 players'(t) { t.eq(nextUnlock(F, [], 5000, 4, MIN, false), 'sarah'); },
  'only one friend per game'(t) {
    t.eq(nextUnlock(F, [], 99999, 6, MIN, false), 'sarah');
    t.eq(nextUnlock(F, ['sarah'], 99999, 6, MIN, true), null);
  },
  'Nicole unlocks in a later game'(t) { t.eq(nextUnlock(F, ['sarah'], 5000, 4, MIN, false), 'nicole'); },
  'nothing unlocks with fewer than 4 players'(t) { t.eq(nextUnlock(F, [], 9000, 3, MIN, false), null); },
  'then Juan, then Claudia'(t) {
    t.eq(nextUnlock(F, ['sarah', 'nicole'], 5000, 4, MIN, false), 'juan');
    t.eq(nextUnlock(F, ['sarah', 'nicole', 'juan'], 5000, 4, MIN, false), 'claudia');
  },
  'nothing left after all four'(t) { t.eq(nextUnlock(F, ['sarah', 'nicole', 'juan', 'claudia'], 9000, 6, MIN, false), null); },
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
