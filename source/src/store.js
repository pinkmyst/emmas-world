// Saved settings (this browser only). Always works, even if storage is blocked.

import { config } from './config.js';
import { DEFAULT_FAMILY } from './game/family.js';

const KEY = 'emmas-world-v2';   // new key so the real names replace old saved defaults
let mem = null;

function defaults() {
  return {
    family: JSON.parse(JSON.stringify(DEFAULT_FAMILY)),
    timer: { ...config.rules.timer },
    worlds: config.worldsOrder.slice(),
    music: true, sfx: true, best: 0, bestRound: 0,
  };
}

export function loadSettings() {
  if (mem) return mem;
  const d = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Array.isArray(s.family) && s.family.length) d.family = s.family;
      if (s.timer) d.timer = { ...d.timer, ...s.timer };
      if (Array.isArray(s.worlds) && s.worlds.length) d.worlds = s.worlds.filter((w) => config.worldsOrder.includes(w));
      if (!d.worlds.length) d.worlds = config.worldsOrder.slice();
      for (const k of ['music', 'sfx']) if (typeof s[k] === 'boolean') d[k] = s[k];
      d.best = Number(s.best) || 0; d.bestRound = Number(s.bestRound) || 0;
    }
  } catch (e) { /* storage blocked: use defaults */ }
  mem = d;
  return mem;
}

export function saveSettings(s) {
  mem = s;
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* kept in memory only */ }
}

export function resetSettings() { mem = defaults(); saveSettings(mem); return mem; }

export function playingPeople(s) {
  return s.family.filter((p) => p.on).slice(0, config.rules.maxPeople);
}
