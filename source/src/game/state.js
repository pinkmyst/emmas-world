// Game rules as pure functions (no DOM), so they run in Node tests.
//
// opts = {
//   people: [id, ...]            who plays this game
//   worlds: [worldId, ...]       rotation order
//   spotsFor(worldId) -> [{x,y}] possible spot positions in that world (>= people.length)
//   timer: {start, step, min}
//   firstReady, readyTime, clearTime, pointsPerPlace, bonusPerSecond, hintAfterWrong
// }

import { shuffle } from './rng.js';

export const round2 = (n) => Math.round(n * 100) / 100;

// slowed: after `slowAfter` points each round speeds up by only `factor` of the usual step.
export function nextLimit(limit, timer, slowed = false, factor = 1) {
  const step = slowed ? timer.step * factor : timer.step;
  return Math.max(timer.min, round2(limit - step));
}

export function newGame(opts, rng) {
  const s = {
    phase: 'ready', round: 0, limit: opts.timer.start, timeLeft: opts.timer.start,
    phaseTime: 0, score: 0, placedTotal: 0, worldIdx: -1, worldId: null,
    spots: [], tray: [], wrong: {}, fastest: null, slowed: false,
  };
  startRound(s, opts, rng);
  return s;
}

export function startRound(s, opts, rng) {
  s.round += 1;
  if (s.round > 1) s.limit = nextLimit(s.limit, opts.timer, s.slowed, opts.slowStepFactor ?? 1);
  s.worldIdx = (s.worldIdx + 1) % opts.worlds.length;
  s.worldId = opts.worlds[s.worldIdx];
  const spots = opts.spotsFor(s.worldId);
  if (spots.length < opts.people.length) throw new Error('world ' + s.worldId + ' has too few spots');
  const where = shuffle(spots, rng).slice(0, opts.people.length);
  const owners = shuffle(opts.people, rng);
  s.spots = where.map((p, i) => ({ x: p.x, y: p.y, owner: owners[i], filled: false }));
  s.tray = shuffle(opts.people, rng);
  s.wrong = {};
  s.timeLeft = s.limit;
  s.phase = 'ready';
  s.phaseTime = s.round === 1 ? opts.firstReady : opts.readyTime;
}

// Drop person `id` on spot index `i`. Returns what happened; only 'correct' changes the timer.
export function tryPlace(s, id, i, opts) {
  if (s.phase !== 'play') return { result: 'not-playing' };
  if (!s.tray.includes(id)) return { result: 'not-in-tray' };
  const spot = s.spots[i];
  if (!spot || spot.filled) return { result: 'invalid' };
  if (spot.owner !== id) {
    s.wrong[id] = (s.wrong[id] || 0) + 1;
    return { result: 'wrong', hint: s.wrong[id] >= opts.hintAfterWrong };
  }
  const used = round2(s.limit - s.timeLeft);
  if (s.fastest === null || used < s.fastest) s.fastest = used;
  const points = opts.pointsPerPlace * s.round + Math.floor(s.timeLeft) * opts.bonusPerSecond;
  spot.filled = true;
  s.tray = s.tray.filter((p) => p !== id);
  s.score += points;
  // past `slowAfter` points (once per game): a little more time, and slower speed-ups from now on
  let slowedNow = false;
  if (!s.slowed && opts.slowAfter && s.score >= opts.slowAfter) {
    s.slowed = true; slowedNow = true;
    s.limit = round2(s.limit + (opts.slowBonus || 0));
  }
  s.placedTotal += 1;
  s.timeLeft = s.limit;                 // the clock resets on every correct placement
  if (s.tray.length === 0) { s.phase = 'clear'; s.phaseTime = opts.clearTime; }
  return { result: 'correct', points, roundDone: s.phase === 'clear', slowedNow };
}

export function spotOf(s, id) {
  return s.spots.findIndex((sp) => sp.owner === id);
}

// Advance time. Returns a list of events: 'go', 'over', 'round'.
export function tick(s, dt, opts, rng) {
  const ev = [];
  if (s.phase === 'ready') {
    s.phaseTime -= dt;
    if (s.phaseTime <= 0) { s.phase = 'play'; ev.push('go'); }
  } else if (s.phase === 'play') {
    s.timeLeft = Math.max(0, s.timeLeft - dt);
    if (s.timeLeft <= 0) { s.phase = 'over'; ev.push('over'); }
  } else if (s.phase === 'clear') {
    s.phaseTime -= dt;
    if (s.phaseTime <= 0) { startRound(s, opts, rng); ev.push('round'); }
  }
  return ev;
}
