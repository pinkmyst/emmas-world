// Character maker: build a pixel person from choices and colour swatches, with a live preview.

import { config } from '../config.js';
import { SWATCH, CHOICES } from '../game/family.js';
import { cleanName } from '../art/font.js';
import { sprite } from '../art/people.js';

const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const COLOR_ROWS = [
  ['skin', 'SKIN', SWATCH.skin], ['hair', 'HAIR', SWATCH.hair], ['top', 'TOP', SWATCH.cloth],
  ['bottom', 'BOTTOM', SWATCH.cloth], ['shoes', 'SHOES', SWATCH.cloth], ['accent', 'EXTRA COLOUR', SWATCH.cloth],
];
const CHOICE_ROWS = [['size', 'SIZE'], ['build', 'BODY'], ['hairStyle', 'HAIR'], ['bottomType', 'OUTFIT'],
  ['pattern', 'TOP DESIGN'], ['extra', 'EXTRA']];

export function openMaker(root, person, onSave) {
  const p = JSON.parse(JSON.stringify(person));
  const el = $(`<div class="sheet-wrap maker"><div class="sheet" role="dialog" aria-label="Make a person">
    <h2>MAKE A PERSON</h2>
    <div class="maker-top"><canvas class="big" width="108" height="180"></canvas>
      <div><label class="lbl">NAME</label><input class="name" maxlength="${config.rules.nameMax}" value="${esc(p.name)}" autocomplete="off">
      <div class="poses"><button class="btn sm on" data-pose="idle">STAND</button><button class="btn sm" data-pose="happy">HAPPY</button><button class="btn sm" data-pose="held">HELD</button></div></div></div>
    <div class="opts"></div>
    <div class="foot"><button class="btn ghost cancel">CANCEL</button><button class="btn go save">SAVE</button></div>
  </div></div>`);
  root.appendChild(el);
  const cv = el.querySelector('canvas.big'), cx = cv.getContext('2d');
  let pose = 'idle';
  const draw = () => { cx.imageSmoothingEnabled = false; cx.clearRect(0, 0, 108, 180); cx.drawImage(sprite(p, pose), 0, 0, 108, 180); };

  el.querySelectorAll('[data-pose]').forEach((b) => b.addEventListener('click', () => {
    pose = b.dataset.pose; el.querySelectorAll('[data-pose]').forEach((q) => q.classList.toggle('on', q === b)); draw();
  }));
  const inp = el.querySelector('.name');
  inp.addEventListener('input', () => { p.name = cleanName(inp.value, config.rules.nameMax); });

  const opts = el.querySelector('.opts');
  const build = () => {
    opts.innerHTML = '';
    for (const [k, lbl] of CHOICE_ROWS) {
      const row = $(`<div class="orow"><label class="lbl">${lbl}</label><div class="chips"></div></div>`);
      for (const [val, txt] of CHOICES[k]) {
        const b = $(`<button class="btn sm ${p[k] === val ? 'on' : ''}">${txt}</button>`);
        b.addEventListener('click', () => { p[k] = val; build(); draw(); });
        row.querySelector('.chips').appendChild(b);
      }
      opts.appendChild(row);
    }
    for (const [k, lbl, list] of COLOR_ROWS) {
      const row = $(`<div class="orow"><label class="lbl">${lbl}</label><div class="chips sw"></div></div>`);
      for (const c of list) {
        const b = $(`<button class="swatch ${p[k] === c ? 'on' : ''}" style="background:${c}" aria-label="${lbl} ${c}"></button>`);
        b.addEventListener('click', () => { p[k] = c; build(); draw(); });
        row.querySelector('.chips').appendChild(b);
      }
      opts.appendChild(row);
    }
  };
  build(); draw();

  el.querySelector('.cancel').addEventListener('click', () => el.remove());
  el.querySelector('.save').addEventListener('click', () => {
    p.name = cleanName(p.name, config.rules.nameMax) || 'ME';
    el.remove(); onSave(p);
  });
}
