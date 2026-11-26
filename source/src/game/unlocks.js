// Secret friends (pure): who becomes unlocked by a score, and who is available to play.
// Friends unlock ONE AT A TIME, in list order: at most one per game.

// people: whole family list; unlocked: ids already unlocked; players: how many play this game.
// Returns the id of the friend unlocked by reaching `score`, or null.
export function nextUnlock(people, unlocked, score, players, minPlayers, alreadyThisGame) {
  if (alreadyThisGame || players < minPlayers) return null;
  const next = nextLocked(people, unlocked);
  return next && score >= next.unlockAt ? next.id : null;
}

export function isAvailable(p, unlocked) {
  return !p.unlockAt || unlocked.includes(p.id);
}

// The next locked friend in list order (Sarah before Nicole).
export function nextLocked(people, unlocked) {
  return people.find((p) => p.unlockAt && !unlocked.includes(p.id)) || null;
}

export function friendCounts(people, unlocked) {
  const all = people.filter((p) => p.unlockAt);
  return { found: all.filter((p) => unlocked.includes(p.id)).length, total: all.length };
}
