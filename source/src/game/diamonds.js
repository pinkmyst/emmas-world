// Diamonds and the Diamond Store (pure, no DOM).
// A present appears each time a game's score passes another `every` points (7000, 14000, ...).
// Opening it gives a random 1..20 diamonds. Diamonds buy famous places (worlds).

import { WORLDS, SHOP_WORLDS } from './worlds-data.js';

// How many presents a score jump earns (usually 0 or 1).
export function presentsBetween(before, after, every) {
  if (every <= 0 || after <= before) return 0;
  return Math.floor(after / every) - Math.floor(before / every);
}

export function rollDiamonds(rng, min = 1, max = 20) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function priceOf(worldId) { return WORLDS[worldId] ? WORLDS[worldId].price || 0 : 0; }

// What happens if you tap a store card.
export function shopStatus(worldId, owned, diamonds) {
  if (!SHOP_WORLDS.includes(worldId)) return { state: 'unknown' };
  if (owned.includes(worldId)) return { state: 'owned' };
  const price = priceOf(worldId);
  return diamonds >= price ? { state: 'can-buy', price } : { state: 'need-more', price, missing: price - diamonds };
}

// Buy a place: returns the new { diamonds, owned, worlds } or null if not allowed.
// A bought place is switched on in the world rotation straight away.
export function buy(worldId, save) {
  const st = shopStatus(worldId, save.owned, save.diamonds);
  if (st.state !== 'can-buy') return null;
  return {
    diamonds: save.diamonds - st.price,
    owned: [...save.owned, worldId],
    worlds: save.worlds.includes(worldId) ? save.worlds : [...save.worlds, worldId],
  };
}

export function totalShopPrice() { return SHOP_WORLDS.reduce((n, w) => n + priceOf(w), 0); }
