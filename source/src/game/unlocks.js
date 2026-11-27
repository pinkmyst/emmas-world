// Secret friends (pure): who becomes unlocked by a score, and who is available to play.
// Friends unlock ONE AT A TIME (at most one per game), in a SHUFFLED order: each unlock
// picks a random friend among those still hidden whose score has been reached.

// people: whole family list; unlocked: ids already unlocked; players: how many play this game.
// rng: () => 0..1 (Math.random in the game, seeded in tests). Returns an id or null.
export function nextUnlock(people, unlocked, score, players, minPlayers, alreadyThisGame, rng = Math.random) {
  if (alreadyThisGame || players < minPlayers) return null;
  const ready = people.filter((p) => p.unlockAt && !unlocked.includes(p.id) && score >= p.unlockAt);
  if (!ready.length) return null;
  return ready[Math.floor(rng() * ready.length)].id;
}

export function isAvailable(p, unlocked) {
  return !p.unlockAt || unlocked.includes(p.id);
}

export function friendCounts(people, unlocked) {
  const all = people.filter((p) => p.unlockAt);
  return { found: all.filter((p) => unlocked.includes(p.id)).length, total: all.length };
}
