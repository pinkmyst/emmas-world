// Pets: a small four-legged dog drawn into the same 18x30 grid as the people (feet on row 28).
// Used when person.kind === 'dog'. Colours: p.fur (body), p.ears, p.accent (collar).

import { shade } from './px.js';

const EYE = '#2a1c30', NOSE = '#2a1c30', TONGUE = '#ff7f9a', TAG = '#ffd84d';

export const DOG_FACE_ROWS = 13;   // rows from the feet line up to the top of the head

export function drawDog(g, p, pose, blink) {
  const fur = p.fur || '#ffffff', furD = shade(fur, -0.12), furDD = shade(fur, -0.22);
  const ears = p.ears || '#e9dfd2';
  const held = pose === 'held', happy = pose === 'happy';
  // tail (up and wagging when happy)
  if (happy || held) { g.set(1, 17, fur); g.set(1, 18, fur); g.set(2, 19, fur); g.set(2, 20, fur); }
  else { g.set(1, 19, fur); g.set(1, 20, fur); g.set(2, 21, fur); }
  // far legs (a little darker), then near legs; legs dangle apart when held
  const s = held ? 1 : 0;
  g.rect(6 + s, 25, 1, 3, furDD); g.rect(13 + s, 25, 1, 3, furDD);
  g.rect(3 - s, 25, 2, 3, furD); g.rect(10 - s, 25, 2, 3, furD);
  g.rect(3 - s, 28, 2, 1, fur); g.rect(10 - s, 28, 2, 1, fur);
  // body
  g.rect(2, 21, 11, 5, fur);
  g.rect(3, 25, 9, 1, furD);                 // belly shade
  g.rect(3, 21, 7, 1, shade(fur, 0.1));      // back light
  // head
  g.rect(10, 15, 6, 6, fur);
  g.rect(14, 18, 3, 3, fur);                 // snout
  g.rect(10, 20, 4, 1, furD);
  g.set(16, 18, NOSE);
  g.rect(10, 15, 2, 5, ears); g.set(9, 16, ears); g.set(9, 17, ears);   // floppy ear
  if (blink) g.set(13, 17, furDD); else g.rect(13, 16, 1, 2, EYE);
  if (happy || held) { g.set(15, 20, EYE); g.set(16, 20, EYE); g.set(15, 21, TONGUE); }
  else g.set(15, 20, furDD);
  // collar with a gold tag
  g.rect(10, 21, 3, 1, p.accent || '#e2455e'); g.set(11, 22, TAG);
}
