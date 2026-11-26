// Endless chiptune music: one original loop per world. Speeds up a little each round.
// Steps are eighth notes; 32 steps = 4 bars. Melody numbers are major-scale degrees (7 = octave up).

import { A, tone, noise, kick, midi } from './audio.js';
import { config } from '../config.js';

const SCALE = [0, 2, 4, 5, 7, 9, 11];
const _ = null;
const deg = (root, d) => root + SCALE[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);

const SONGS = {
  park: {
    root: 60, bpm: 104, lead: 'square', leadVol: 0.05, chords: [0, 4, 5, 3],
    melody: [4, _, 4, 5, 4, 2, 0, _, 1, _, 1, 2, 4, _, _, _, 5, _, 5, 4, 2, 4, 5, _, 5, _, 3, _, 2, _, 1, _],
    bass: [1, _, 5, _, 1, _, 5, 5], drums: 'bouncy',
  },
  school: {
    root: 65, bpm: 116, lead: 'pulse', leadVol: 0.06, chords: [0, 4, 3, 4],
    melody: [0, 2, 4, _, 4, _, 7, _, 6, 4, 2, _, 4, _, _, _, 5, 4, 3, _, 3, _, 2, _, 1, 2, 3, 4, 2, _, _, _],
    bass: [1, 1, 5, _, 1, _, 5, 1], drums: 'march',
  },
  house: {
    root: 67, bpm: 92, lead: 'triangle', leadVol: 0.11, chords: [0, 5, 3, 4],
    melody: [2, _, _, 4, 3, _, 2, _, 1, _, 2, _, 0, _, _, _, 2, _, _, 4, 5, _, 4, _, 2, _, 3, _, 4, _, _, _],
    bass: [1, _, _, _, 5, _, _, _], drums: 'soft', arp: true,
  },
};

const M = { on: false, song: 'park', step: 0, next: 0, tempo: 1, timer: null, tension: false };

function schedule() {
  if (!A.ok || !M.on) return;
  const s = SONGS[M.song];
  const stepDur = 60 / (s.bpm * M.tempo) / 2;
  while (M.next < A.ctx.currentTime + 0.15) {
    const i = M.step % 32, bar = Math.floor(i / 8), b = i % 8, t = M.next;
    const chordRoot = s.chords[bar];
    const m = s.melody[i];
    if (m !== null) tone(A.music, s.lead, midi(deg(s.root + 12, m)), t, stepDur * 1.6, s.leadVol);
    const bn = s.bass[b];
    if (bn) {
      const note = deg(s.root - 24, chordRoot + (bn === 5 ? 4 : 0));
      tone(A.music, 'triangle', midi(note), t, stepDur * 1.4, 0.16);
    }
    if (s.arp) {
      const ch = [0, 2, 4, 7][b % 4];
      tone(A.music, 'sine', midi(deg(s.root, chordRoot + ch)), t, stepDur * 0.9, 0.035);
    } else if (b % 2 === 1) {
      tone(A.music, 'square', midi(deg(s.root, chordRoot + (b === 3 ? 4 : 2))), t, stepDur * 0.5, 0.018);
    }
    // drums
    if (s.drums === 'bouncy') { if (b === 0 || b === 4) kick(A.music, t, 0.35); if (b === 2 || b === 6) noise(A.music, t, 0.08, 0.08, 2500); if (b % 2) noise(A.music, t, 0.03, 0.03); }
    if (s.drums === 'march') { if (b % 4 === 0) kick(A.music, t, 0.35); if (b === 2 || b === 6 || b === 7) noise(A.music, t, 0.07, 0.07, 2000); noise(A.music, t, 0.02, 0.02); }
    if (s.drums === 'soft') { if (b === 0) kick(A.music, t, 0.22); if (b === 4) noise(A.music, t, 0.1, 0.03, 3000); }
    if (M.tension) noise(A.music, t + stepDur / 2, 0.02, 0.04, 8000);
    M.next += stepDur;
    M.step++;
  }
}

export function startMusic(song) {
  try {
    if (!A.ok) return;
    if (song && song !== M.song) { M.song = song; M.step = 0; }
    if (!M.on) {
      M.on = true; M.next = A.ctx.currentTime + 0.05;
      M.timer = setInterval(() => { try { schedule(); } catch (e) { stopMusic(); } }, 30);
    }
  } catch (e) { /* music is optional */ }
}

export function setSong(song) { if (SONGS[song] && song !== M.song) { M.song = song; M.step = 0; } }
export function stopMusic() { M.on = false; if (M.timer) clearInterval(M.timer); M.timer = null; }
export function setTempoForRound(round) {
  M.tempo = Math.min(config.sound.tempoMax, 1 + config.sound.tempoUpPerRound * (round - 1));
}
export function setTension(on) { M.tension = on; }
export const SONG_IDS = Object.keys(SONGS);
