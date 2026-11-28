// Saved settings (this browser only). Always works, even if storage is blocked.

import { config } from './config.js';
import { DEFAULT_FAMILY } from './game/family.js';
import { isAvailable } from './game/unlocks.js';
import { BASE_WORLDS, SHOP_WORLDS } from './game/worlds-data.js';

const LOOKS = 3;   // bump when built-in characters' looks change; their names and on/off are kept

const KEY = 'emmas-world-v2';   // new key so the real names replace old saved defaults
let mem = null;

function defaults() {
  return {
    family: JSON.parse(JSON.stringify(DEFAULT_FAMILY)),
    timer: { ...config.rules.timer },
    worlds: config.worldsOrder.slice(),
    music: true, sfx: true, best: 0, bestRound: 0, unlocked: [], looks: LOOKS,
    diamonds: 0, owned: [],   // Diamond Store: diamonds saved, famous places bought
  };
}

export function loadSettings() {
  if (mem) return mem;
  const d = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.unlocked)) d.unlocked = s.unlocked.filter((x) => typeof x === 'string');
      if (Array.isArray(s.family) && s.family.length) d.family = mergeFamily(s.family, (s.looks || 0) < LOOKS);
      if (s.timer) d.timer = { ...d.timer, ...s.timer };
      d.diamonds = Math.max(0, Math.floor(Number(s.diamonds) || 0));
      if (Array.isArray(s.owned)) d.owned = s.owned.filter((w) => SHOP_WORLDS.includes(w));
      const valid = (w) => BASE_WORLDS.includes(w) || d.owned.includes(w);
      if (Array.isArray(s.worlds) && s.worlds.length) d.worlds = s.worlds.filter(valid);
      if (!d.worlds.length) d.worlds = config.worldsOrder.slice();
      for (const k of ['music', 'sfx']) if (typeof s[k] === 'boolean') d[k] = s[k];
      d.best = Number(s.best) || 0; d.bestRound = Number(s.bestRound) || 0;
    }
  } catch (e) { /* storage blocked: use defaults */ }
  mem = d;
  return mem;
}

// Misspelled default names we shipped once: a save still holding one gets the corrected name.
const OLD_NAMES = { luifern: ['LUIFERN'] };

// Built-in people always exist (and can't be deleted); saved names and on/off win; custom people are kept.
function mergeFamily(saved, refreshLooks) {
  const out = DEFAULT_FAMILY.map((def) => {
    const old = saved.find((p) => p.id === def.id);
    if (!old) return JSON.parse(JSON.stringify(def));
    const base = refreshLooks ? JSON.parse(JSON.stringify(def)) : { ...JSON.parse(JSON.stringify(def)), ...old };   // missing fields fall back to defaults
    const name = !old.name || (OLD_NAMES[def.id] || []).includes(old.name) ? def.name : old.name;
    return { ...base, name, on: !!old.on, builtIn: true, unlockAt: def.unlockAt };
  });
  for (const p of saved) if (!DEFAULT_FAMILY.some((d) => d.id === p.id)) out.push({ ...p, builtIn: false });
  return out;
}

export function saveSettings(s) {
  mem = s;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* kept in memory only */ }
}

// Reset keeps what was earned: unlocked friends, best score, diamonds and bought places.
export function resetSettings() {
  const old = loadSettings(), d = defaults();
  d.unlocked = (old.unlocked || []).slice(); d.best = old.best || 0; d.bestRound = old.bestRound || 0;
  d.diamonds = old.diamonds || 0; d.owned = (old.owned || []).slice(); d.worlds = [...d.worlds, ...d.owned];
  mem = d; saveSettings(mem); return mem;
}

export function playingPeople(s) {
  return s.family.filter((p) => p.on && isAvailable(p, s.unlocked || [])).slice(0, config.rules.maxPeople);
}
