// Boot: canvas scaling, the game loop, touch/mouse input and scene switching.

import { config } from './config.js';
import { createTitle } from './ui/title.js';
import { createPlay } from './ui/play.js';
import { createStore } from './ui/store.js';
import { openSettings } from './ui/settings.js';
import { loadSettings } from './store.js';
import { unlockAudio, setMusicOn, setSfxOn } from './audio/audio.js';

const { w: VW, h: VH } = config.view;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VW; canvas.height = VH;
const overlay = document.getElementById('overlay');

function fit() {
  const sw = window.innerWidth, sh = window.innerHeight;
  let s = Math.min(sw / VW, sh / VH);
  if (s >= 3) s = Math.floor(s * window.devicePixelRatio) / window.devicePixelRatio;   // crisp whole pixels
  canvas.style.width = Math.round(VW * s) + 'px';
  canvas.style.height = Math.round(VH * s) + 'px';
  document.body.classList.toggle('portrait', sh > sw * 1.1);
}
window.addEventListener('resize', fit);
fit();

const st = loadSettings();
setMusicOn(st.music); setSfxOn(st.sfx);

let scene = null, settingsOpen = false;
const scenes = {};
function go(name) { scene = scenes[name]; scene.enter(); }

const actions = {
  openSettings() {
    if (settingsOpen) return;
    settingsOpen = true;
    openSettings(overlay, () => { settingsOpen = false; go('title'); });
  },
  fullscreen() {
    try {
      const d = document.documentElement;
      if (!document.fullscreenElement && d.requestFullscreen) {
        d.requestFullscreen().then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) { /* ok */ } }).catch(() => {});
      } else if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    } catch (e) { /* not allowed here */ }
  },
};
scenes.title = createTitle(go, actions);
scenes.play = createPlay(go);
scenes.store = createStore(go);
go('title');

// input: one finger at a time
let active = null;
function toView(e) {
  const r = canvas.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * VW, ((e.clientY - r.top) / r.height) * VH];
}
canvas.addEventListener('pointerdown', (e) => {
  unlockAudio();
  if (settingsOpen || active !== null) return;
  active = e.pointerId;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
  const [x, y] = toView(e); scene.down(x, y);
  e.preventDefault();
});
canvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== active) return;
  const [x, y] = toView(e); scene.move(x, y);
  e.preventDefault();
});
const end = (e) => {
  if (e.pointerId !== active) return;
  active = null;
  const [x, y] = toView(e); scene.up(x, y);
};
canvas.addEventListener('pointerup', end);
canvas.addEventListener('pointercancel', end);
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (document.hidden && scene.pause) scene.pause(); });
window.addEventListener('keydown', (e) => { if ((e.key === 'p' || e.key === 'Escape') && scene.pause) scene.pause(); });

// loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  try {
    scene.update(dt);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, VW, VH);
    scene.draw(ctx);
  } catch (err) {
    console.error(err);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.__game = { scenes, go, get scene() { return scene; } };   // for tests
