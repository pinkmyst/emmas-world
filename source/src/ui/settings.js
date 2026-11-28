// Settings panel (HTML over the game): family names, who plays, timer, worlds, sound.

import { config } from '../config.js';
import { loadSettings, saveSettings, resetSettings } from '../store.js';
import { sprite } from '../art/people.js';
import { cleanName } from '../art/font.js';
import { newPerson } from '../game/family.js';
import { openMaker } from './maker.js';
import { setMusicOn, setSfxOn } from '../audio/audio.js';
import { isAvailable } from '../game/unlocks.js';
import { WORLDS, ALL_WORLDS, BASE_WORLDS } from '../game/worlds-data.js';

const R = config.rules;
const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function previewCanvas(p, scale = 3, pose = 'idle') {
  const c = document.createElement('canvas');
  c.width = 18 * scale; c.height = 30 * scale; c.className = 'pv';
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(sprite(p, pose), 0, 0, c.width, c.height);
  return c;
}

function silhouette(p) {
  const c = previewCanvas(p, 2), x = c.getContext('2d');
  x.globalCompositeOperation = 'source-in'; x.fillStyle = '#5b4660'; x.fillRect(0, 0, c.width, c.height);
  return c;
}

export function openSettings(root, onClose) {
  const st = JSON.parse(JSON.stringify(loadSettings()));
  const el = $(`<div class="sheet-wrap"><div class="sheet" role="dialog" aria-label="Settings">
    <h2>SETTINGS</h2>
    <section><h3>FAMILY <small>(2 to ${R.maxPeople} play)</small></h3><div class="fam"></div>
      <button class="btn add">+ ADD SOMEONE</button></section>
    <section><h3>TIMER</h3>
      <div class="row"><span>Start time</span><span class="step" data-k="start"></span></div>
      <div class="row"><span>Faster each round by</span><span class="choice" data-k="step"></span></div>
      <div class="row"><span>Fastest it gets</span><span class="step" data-k="min"></span></div></section>
    <section><h3>WORLDS</h3><div class="worlds"></div><p class="note">Buy more places in the Diamond Store.</p></section>
    <section><h3>SOUND</h3><div class="sound"></div></section>
    <div class="foot"><button class="btn ghost reset">RESET ALL</button><button class="btn go done">DONE</button></div>
  </div></div>`);
  root.appendChild(el);
  const fam = el.querySelector('.fam');

  function renderFamily() {
    fam.innerHTML = '';
    const unl = st.unlocked || [];
    const avail = (q) => isAvailable(q, unl);
    st.family.forEach((p, i) => {
      if (!avail(p)) {
        const lock = $(`<div class="person off locked"><span class="pvbox"></span><b class="qq">???</b>
          <span class="hint">Secret friend! Score ${p.unlockAt} in one game with ${R.unlockMinPlayers}+ people to unlock. One per game, in a surprise order.</span></div>`);
        lock.querySelector('.pvbox').appendChild(silhouette(p));
        fam.appendChild(lock);
        return;
      }
      const row = $(`<div class="person ${p.on ? '' : 'off'}">
        <span class="pvbox"></span>
        <input class="name" maxlength="${R.nameMax}" value="${esc(p.name)}" aria-label="Name" autocomplete="off">
        <label class="tog"><input type="checkbox" ${p.on ? 'checked' : ''}> PLAYS</label>
        ${p.kind === 'dog' || p.kind === 'elf' ? '' : '<button class="btn sm edit">EDIT</button>'}
        ${p.builtIn ? '' : '<button class="btn sm ghost del" aria-label="Remove">X</button>'}
      </div>`);
      row.querySelector('.pvbox').appendChild(previewCanvas(p, 2));
      const inp = row.querySelector('.name');
      inp.addEventListener('input', () => { const v = cleanName(inp.value, R.nameMax); p.name = v || p.name; });
      inp.addEventListener('blur', () => { inp.value = p.name; });
      const cb = row.querySelector('input[type=checkbox]');
      cb.addEventListener('change', () => {
        const n = st.family.filter((q) => q.on && avail(q)).length;
        if (cb.checked && n >= R.maxPeople) { cb.checked = false; flash(`Only ${R.maxPeople} can play at once`); return; }
        if (!cb.checked && n <= R.minPeople) { cb.checked = true; flash(`At least ${R.minPeople} need to play`); return; }
        p.on = cb.checked; renderFamily();
      });
      if (row.querySelector('.edit')) row.querySelector('.edit').addEventListener('click', () => openMaker(root, p, (np) => { st.family[i] = np; renderFamily(); }));
      const del = row.querySelector('.del');
      if (del) del.addEventListener('click', () => {
        st.family.splice(i, 1);
        if (st.family.filter((q) => q.on && avail(q)).length < R.minPeople) st.family.filter(avail).slice(0, R.minPeople).forEach((q) => { q.on = true; });
        renderFamily();
      });
      fam.appendChild(row);
    });
    el.querySelector('.add').disabled = st.family.length >= 12;
  }

  el.querySelector('.add').addEventListener('click', () => {
    const np = newPerson('p' + Date.now().toString(36));
    np.builtIn = false;
    np.on = st.family.filter((p) => p.on && isAvailable(p, st.unlocked || [])).length < R.maxPeople;
    openMaker(root, np, (made) => { st.family.push(made); renderFamily(); });
  });

  // timer steppers
  const limits = { start: [2, 12, 0.5], min: [0.75, 5, 0.25] };
  el.querySelectorAll('.step').forEach((sp) => {
    const k = sp.dataset.k, [lo, hi, inc] = limits[k];
    const draw = () => { sp.innerHTML = ''; mk('-', -inc); sp.appendChild($(`<b>${st.timer[k].toFixed(2).replace(/0$/, '')} s</b>`)); mk('+', inc); };
    const mk = (lbl, d) => {
      const b = $(`<button class="btn sm" aria-label="${d < 0 ? 'less' : 'more'}">${lbl}</button>`);
      b.addEventListener('click', () => {
        st.timer[k] = Math.round(Math.min(hi, Math.max(lo, st.timer[k] + d)) * 100) / 100;
        if (st.timer.min > st.timer.start) { if (k === 'min') st.timer.start = st.timer.min; else st.timer.min = st.timer.start; }
        el.querySelectorAll('.step').forEach((q) => q.redraw());
      });
      sp.appendChild(b);
    };
    sp.redraw = draw; draw();
  });
  const ch = el.querySelector('.choice');
  const drawStep = () => {
    ch.innerHTML = '';
    for (const v of [0.1, 0.25, 0.5]) {
      const b = $(`<button class="btn sm ${st.timer.step === v ? 'on' : ''}">${v} s</button>`);
      b.addEventListener('click', () => { st.timer.step = v; drawStep(); });
      ch.appendChild(b);
    }
  };
  drawStep();

  // worlds
  const wd = el.querySelector('.worlds');
  const drawWorlds = () => {
    wd.innerHTML = '';
    const mine = ALL_WORLDS.filter((w) => BASE_WORLDS.includes(w) || (st.owned || []).includes(w));
    for (const w of mine) {
      const on = st.worlds.includes(w);
      const b = $(`<button class="btn ${on ? 'on' : ''}">${esc(WORLDS[w].title)}</button>`);
      b.addEventListener('click', () => {
        if (on && st.worlds.length === 1) return flash('Keep at least one world');
        st.worlds = on ? st.worlds.filter((x) => x !== w) : mine.filter((x) => x === w || st.worlds.includes(x));
        drawWorlds();
      });
      wd.appendChild(b);
    }
  };
  drawWorlds();

  // sound
  const sd = el.querySelector('.sound');
  const drawSound = () => {
    sd.innerHTML = '';
    for (const [k, lbl] of [['music', 'MUSIC'], ['sfx', 'SOUNDS']]) {
      const b = $(`<button class="btn ${st[k] ? 'on' : ''}">${lbl} ${st[k] ? 'ON' : 'OFF'}</button>`);
      b.addEventListener('click', () => { st[k] = !st[k]; drawSound(); });
      sd.appendChild(b);
    }
  };
  drawSound();

  function flash(msg) {
    const f = $(`<div class="toast">${esc(msg)}</div>`);
    el.querySelector('.sheet').appendChild(f); setTimeout(() => f.remove(), 1600);
  }

  el.querySelector('.reset').addEventListener('click', () => {
    if (el.dataset.sure) { resetSettings(); el.remove(); onClose(); return; }
    el.dataset.sure = '1'; el.querySelector('.reset').textContent = 'TAP AGAIN TO RESET';
  });
  el.querySelector('.done').addEventListener('click', () => {
    for (const p of st.family) p.name = cleanName(p.name, R.nameMax) || 'ME';
    saveSettings(st); setMusicOn(st.music); setSfxOn(st.sfx);
    el.remove(); onClose();
  });
  renderFamily();
}
