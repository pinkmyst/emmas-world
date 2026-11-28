import { newGame, tryPlace, tick, spotOf, nextLimit } from '../src/game/state.js';
import { makeRng, shuffle } from '../src/game/rng.js';
import { WORLDS } from '../src/game/worlds-data.js';
import { config } from '../src/config.js';

const R = config.rules;
const opts = (people = ['a', 'b', 'c', 'd']) => ({
  people, worlds: config.worldsOrder, spotsFor: (w) => WORLDS[w].spots,
  timer: R.timer, firstReady: R.firstReady, readyTime: R.readyTime, clearTime: R.clearTime,
  pointsPerPlace: R.pointsPerPlace, bonusPerSecond: R.bonusPerSecond, hintAfterWrong: R.hintAfterWrong,
  slowAfter: R.slowAfter, slowBonus: R.slowBonus, slowStepFactor: R.slowStepFactor,
});
const go = (s, o, rng) => { while (s.phase === 'ready') tick(s, 0.1, o, rng); };

export const tests = {
  'seeded shuffle repeats'(t) {
    t.eq(shuffle([1, 2, 3, 4, 5], makeRng(7)).join(), shuffle([1, 2, 3, 4, 5], makeRng(7)).join());
  },
  'each person owns exactly one spot'(t) {
    const o = opts(), s = newGame(o, makeRng(3));
    t.eq(s.spots.map((x) => x.owner).sort().join(), 'a,b,c,d');
    t.eq(s.tray.slice().sort().join(), 'a,b,c,d');
  },
  'clock waits during READY then runs'(t) {
    const o = opts(), rng = makeRng(1), s = newGame(o, rng);
    tick(s, 0.5, o, rng); t.eq(s.timeLeft, 5);
    go(s, o, rng); t.eq(s.phase, 'play');
    tick(s, 1, o, rng); t.near(s.timeLeft, 4);
  },
  'correct drop resets the clock, wrong drop does not'(t) {
    const o = opts(), rng = makeRng(2), s = newGame(o, rng); go(s, o, rng);
    tick(s, 2, o, rng);
    const id = s.tray[0], other = s.spots.findIndex((x) => x.owner !== id);
    t.eq(tryPlace(s, id, other, o).result, 'wrong'); t.near(s.timeLeft, 3);
    t.eq(tryPlace(s, id, spotOf(s, id), o).result, 'correct'); t.eq(s.timeLeft, 5);
  },
  'hint after two wrong drops'(t) {
    const o = opts(), rng = makeRng(2), s = newGame(o, rng); go(s, o, rng);
    const id = s.tray[0], other = s.spots.findIndex((x) => x.owner !== id);
    t.eq(tryPlace(s, id, other, o).hint, false);
    t.eq(tryPlace(s, id, other, o).hint, true);
  },
  'round clear makes the next round faster and changes world'(t) {
    const o = opts(), rng = makeRng(4), s = newGame(o, rng); go(s, o, rng);
    const w1 = s.worldId;
    for (const id of s.tray.slice()) tryPlace(s, id, spotOf(s, id), o);
    t.eq(s.phase, 'clear');
    while (s.phase === 'clear') tick(s, 0.1, o, rng);
    t.eq(s.round, 2); t.eq(s.limit, 4.75); t.eq(s.timeLeft, 4.75);
    t.ok(s.worldId !== w1, 'world rotates');
  },
  'limit never goes under the minimum'(t) {
    let l = 5; for (let i = 0; i < 100; i++) l = nextLimit(l, R.timer);
    t.eq(l, R.timer.min);
  },
  'time running out ends the game'(t) {
    const o = opts(), rng = makeRng(5), s = newGame(o, rng); go(s, o, rng);
    const ev = tick(s, 6, o, rng);
    t.eq(s.phase, 'over'); t.ok(ev.includes('over'));
    t.eq(tryPlace(s, s.tray[0], 0, o).result, 'not-playing');
  },
  'score grows with round'(t) {
    const o = opts(['a', 'b']), rng = makeRng(6), s = newGame(o, rng); go(s, o, rng);
    const p1 = tryPlace(s, s.tray[0], spotOf(s, s.tray[0]), o).points;
    t.eq(p1, R.pointsPerPlace * 1 + 5 * R.bonusPerSecond);
  },
  'passing 5000 points adds half a second once'(t) {
    const o = opts(), rng = makeRng(8), s = newGame(o, rng); go(s, o, rng);
    s.score = 4990; s.limit = 1.75; s.timeLeft = 1;
    const r = tryPlace(s, s.tray[0], spotOf(s, s.tray[0]), o);
    t.eq(r.slowedNow, true); t.eq(s.limit, 2.25); t.eq(s.timeLeft, 2.25);
    const r2 = tryPlace(s, s.tray[0], spotOf(s, s.tray[0]), o);
    t.eq(r2.slowedNow, false); t.eq(s.limit, 2.25, 'only once');
  },
  'after 5000 each round speeds up by half as much'(t) {
    t.eq(nextLimit(2.25, R.timer, false, 0.5), 2);
    t.eq(nextLimit(2.25, R.timer, true, 0.5), 2.13);
    t.eq(nextLimit(1.55, R.timer, true, 0.5), 1.5, 'never below the minimum');
  },
  'below 5000 nothing changes'(t) {
    const o = opts(), rng = makeRng(8), s = newGame(o, rng); go(s, o, rng);
    t.eq(tryPlace(s, s.tray[0], spotOf(s, s.tray[0]), o).slowedNow, false); t.eq(s.slowed, false);
  },
  'every world has six spots inside the play area'(t) {
    for (const w of config.worldsOrder) {
      const sp = WORLDS[w].spots; t.eq(sp.length, 6, w);
      for (const p of sp) t.ok(p.x >= 28 && p.x <= 292 && p.y >= 70 && p.y <= 138, w + ' spot ' + p.x + ',' + p.y);
    }
  },
};
