// The play scene: drag people from the tray onto the spot with their name.

import { config } from '../config.js';
import { newGame, tryPlace, tick, spotOf } from '../game/state.js';
import { makeRng } from '../game/rng.js';
import { WORLDS } from '../game/worlds-data.js';
import { loadSettings, saveSettings, playingPeople } from '../store.js';
import { sparkle, confetti, floatText, clearFx, updateFx, puff } from '../art/fx.js';
import { sfx } from '../audio/sfx.js';
import { startMusic, setSong, setTempoForRound, setTension } from '../audio/music.js';
import { button, buttonsDown, buttonsUp } from './button.js';
import { drawPlay } from './playdraw.js';
import { faceTopRows } from '../art/people.js';
import { nextUnlock, isAvailable } from '../game/unlocks.js';
import { presentsBetween } from '../game/diamonds.js';
import { createPresent } from './present.js';

const P = config.play, R = config.rules;

export function createPlay(go) {
  const v = { s: null, opts: null, rng: null, people: {}, pos: {}, trayOrder: [], drag: null, look: {},
    wrongT: {}, hintT: {}, hover: -1, paused: false, newBest: false, lastQ: 99, t: 0, buttons: [] };

  const pauseBtn = button('', 303, 1, 14, 13, '#e8dcf0', () => { sfx.click(); v.paused = true; v.drag = null; }, { icon: 'pause' });
  const overBtns = [
    button('AGAIN', 76, 118, 80, 18, '#9be27f', () => { sfx.click(); scene.enter(); }),
    button('MENU', 164, 118, 80, 18, '#a8d4f5', () => { sfx.click(); go('title'); }),
  ];
  const pauseBtns = [
    button('RESUME', 76, 100, 80, 18, '#9be27f', () => { sfx.click(); v.paused = false; }),
    button('MENU', 164, 100, 80, 18, '#a8d4f5', () => { sfx.click(); go('title'); }),
  ];

  function trayX(id) {
    const i = v.trayOrder.indexOf(id), n = v.trayOrder.length;
    return Math.round((320 * (i + 1)) / (n + 1));
  }

  function newRoundSetup() {
    v.trayOrder = v.s.tray.slice();
    for (const id of v.trayOrder) {
      v.pos[id] = { x: trayX(id), y: P.trayFeet + 30 };        // pop up from below
      v.look[id] = v.look[id] || { blink: Math.random() * 3, hop: 0, happy: 0 };
    }
    v.wrongT = {}; v.hintT = {}; v.lastQ = 99;
    setSong(WORLDS[v.s.worldId].song);
    setTempoForRound(v.s.round);
  }

  const scene = {
    enter() {
      const st = loadSettings();
      const list = playingPeople(st);
      v.people = {}; for (const p of list) v.people[p.id] = p;
      v.opts = {
        people: list.map((p) => p.id), worlds: st.worlds, spotsFor: (w) => WORLDS[w].spots,
        timer: st.timer, firstReady: R.firstReady, readyTime: R.readyTime, clearTime: R.clearTime,
        pointsPerPlace: R.pointsPerPlace, bonusPerSecond: R.bonusPerSecond, hintAfterWrong: R.hintAfterWrong,
        slowAfter: R.slowAfter, slowBonus: R.slowBonus, slowStepFactor: R.slowStepFactor,
      };
      v.rng = makeRng((Date.now() & 0xffffff) + 1);
      v.s = newGame(v.opts, v.rng);
      v.drag = null; v.paused = false; v.newBest = false; v.unlockedNow = null; v.toastT = 0;
      v.present = createPresent(); v.diamondsWon = 0; v.slowT = 0;
      clearFx(); newRoundSetup();
      sfx.ready(); startMusic(WORLDS[v.s.worldId].song);
    },
    pause() { if (v.s && v.s.phase !== 'over') { v.paused = true; v.drag = null; } },

    update(dt) {
      v.t += dt;
      v.toastT = Math.max(0, (v.toastT || 0) - dt);
      v.slowT = Math.max(0, (v.slowT || 0) - dt);
      updateFx(dt);
      const s = v.s;
      for (const id in v.look) {
        const l = v.look[id];
        l.blink -= dt; if (l.blink < -0.12) l.blink = 2 + Math.random() * 3;
        l.hop = Math.max(0, l.hop - dt); l.happy = Math.max(0, l.happy - dt);
      }
      for (const k in v.wrongT) v.wrongT[k] = Math.max(0, v.wrongT[k] - dt);
      for (const k in v.hintT) v.hintT[k] = Math.max(0, v.hintT[k] - dt);
      for (const id of s.tray) {
        if (v.drag && v.drag.id === id) continue;
        const p = v.pos[id], tx = trayX(id), k = Math.min(1, dt * 12);
        p.x += (tx - p.x) * k; p.y += (P.trayFeet - p.y) * k;
      }
      if (v.present && v.present.active) {             // the game waits while the present is open
        if (v.present.update(dt) === 'done') { s.timeLeft = s.limit; v.lastQ = 99; }
        setTension(false);
        return;
      }
      if (v.paused) return;
      const ev = tick(s, dt, v.opts, v.rng);
      if (ev.includes('go')) sfx.go();
      if (ev.includes('round')) { newRoundSetup(); sfx.ready(); }
      if (ev.includes('over')) gameOver();
      if (s.phase === 'play') {
        const q = Math.ceil(s.timeLeft * 2);       // half-second ticks in the last 2 seconds
        if (q !== v.lastQ && s.timeLeft <= 2 && s.timeLeft > 0) sfx.tick(s.timeLeft < 1);
        v.lastQ = q;
        setTension(s.timeLeft < 1.5);
      } else setTension(false);
    },

    draw(ctx) { drawPlay(ctx, v, pauseBtn, overBtns, pauseBtns); },

    down(x, y) {
      const s = v.s;
      if (s.phase === 'over') return buttonsDown(overBtns, x, y);
      if (v.present.active) { v.diamondsWon += v.present.tap(x, y); return; }
      if (v.paused) return buttonsDown(pauseBtns, x, y);
      if (buttonsDown([pauseBtn], x, y)) return;
      if (s.phase !== 'play' && s.phase !== 'ready') return;
      let best = null, bd = 1e9;
      for (const id of s.tray) {
        const p = v.pos[id], tall = faceTopRows(v.people[id]) + 3;
        const inX = Math.abs(x - p.x) <= 8 + P.pickPad, inY = y >= p.y - tall - P.pickPad && y <= p.y + 3 + P.pickPad;
        const d = Math.abs(x - p.x) + Math.abs(y - (p.y - tall / 2));
        if (inX && inY && d < bd) { best = id; bd = d; }
      }
      if (best) {
        const p = v.pos[best];
        v.drag = { id: best, ox: p.x - x, oy: p.y - y - P.lift };
        p.x = x + v.drag.ox; p.y = y + v.drag.oy;
        v.look[best].happy = 0; sfx.pick();
      }
    },

    move(x, y) {
      if (!v.drag) return;
      const p = v.pos[v.drag.id];
      p.x = Math.max(6, Math.min(314, x + v.drag.ox)); p.y = Math.max(30, Math.min(178, y + v.drag.oy));
      v.hover = nearestSpot(p.x, p.y);
    },

    up(x, y) {
      const s = v.s;
      if (s.phase === 'over') return buttonsUp(overBtns, x, y);
      if (v.present.active) return;
      if (v.paused) return buttonsUp(pauseBtns, x, y);
      if (buttonsUp([pauseBtn], x, y)) return;
      if (!v.drag) return;
      const id = v.drag.id, p = v.pos[id];
      v.drag = null; v.hover = -1;
      const i = nearestSpot(p.x, p.y);
      if (i < 0 || s.phase !== 'play') { sfx.drop(); return; }
      const res = tryPlace(s, id, i, v.opts);
      if (res.result === 'correct') {
        const sp = s.spots[i];
        p.x = sp.x; p.y = sp.y;
        v.look[id].hop = 0.35; v.look[id].happy = 0.9;
        sparkle(sp.x, sp.y - 12); puff(sp.x, sp.y);
        floatText(sp.x, sp.y - 34, '+' + res.points);
        sfx.correct(R.maxPeople - s.tray.length);
        checkUnlock();
        if (res.slowedNow) { v.slowT = 2.5; sfx.go(); sparkle(160, 24, 14, ['#7fd4ff', '#ffffff', '#cfe6ff']); }
        if (presentsBetween(s.score - res.points, s.score, R.presentEvery) > 0) { v.drag = null; v.present.start(); }
        if (res.roundDone) {
          confetti(70); sfx.clear();
          for (const k in v.people) { v.look[k].happy = R.clearTime; v.look[k].hop = 0.4; }
        }
      } else if (res.result === 'wrong') {
        v.wrongT[i] = 0.4; sfx.wrong();
        if (res.hint) v.hintT[spotOf(s, id)] = 2.5;
      }
    },
  };

  function nearestSpot(x, y) {
    let best = -1, bd = 1e9;
    v.s.spots.forEach((sp, i) => {
      if (sp.filled) return;
      const dx = Math.abs(x - sp.x), dy = Math.abs(y - sp.y);
      if (dx <= P.dropRadiusX && dy <= P.dropRadiusY + 6 && y < sp.y + 16) {
        const d = dx + dy; if (d < bd) { bd = d; best = i; }
      }
    });
    return best;
  }

  // Secret friends: one per game, only with 4+ players, at the friend's unlock score.
  function checkUnlock() {
    const st = loadSettings();
    const id = nextUnlock(st.family, st.unlocked || [], v.s.score, v.opts.people.length, R.unlockMinPlayers, !!v.unlockedNow);
    if (!id) return;
    st.unlocked = [...(st.unlocked || []), id];
    const p = st.family.find((q) => q.id === id);
    const playing = st.family.filter((q) => q.on && isAvailable(q, st.unlocked)).length;
    if (playing < R.maxPeople) p.on = true;            // joins the next game if there's room
    saveSettings(st);
    v.unlockedNow = p; v.toastT = 3.5;
    setTimeout(() => sfx.best(), 250); confetti(60);
  }

  function gameOver() {
    const st = loadSettings();
    v.drag = null; setTension(false);
    sfx.over();
    if (v.s.score > st.best) {
      st.best = v.s.score; v.newBest = true;
      setTimeout(() => { sfx.best(); confetti(90); }, 700);
    }
    st.bestRound = Math.max(st.bestRound || 0, v.s.round);
    saveSettings(st);
  }

  scene.view = v;
  return scene;
}
