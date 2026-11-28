// Every tunable number lives here. Logic files read from this; nothing else hard-codes values.
// Group `rules` = gameplay; group `style` = looks and sound. Settings saved by the player
// override rules.timer and the family list (see src/store.js).

export const config = {
  view: { w: 320, h: 180 },          // logical pixel-art resolution, scaled up to the screen

  rules: {
    timer: {
      start: 5,        // seconds to place each person in round 1
      step: 0.25,      // each new round is this much faster
      min: 1.5,        // never faster than this
    },
    firstReady: 1.6,   // "ROUND 1 ... GO!" pause before the clock runs
    readyTime: 1.1,    // pause before later rounds
    clearTime: 1.9,    // celebration after a round
    pointsPerPlace: 10,    // x round number
    bonusPerSecond: 5,     // x whole seconds left when placed
    hintAfterWrong: 2,     // wrong drops of one person before their spot glows
    maxPeople: 6,
    minPeople: 2,
    nameMax: 10,   // signs stay inside the screen and don't touch at 10 letters
    unlockMinPlayers: 4,   // secret friends unlock only in games with at least this many people
    presentEvery: 7000,    // a present with 1-20 diamonds each time a game passes another 7000 points
    slowAfter: 5000,       // once a game passes this score the timer gets easier:
    slowBonus: 0.5,        //   + this many seconds straight away,
    slowStepFactor: 0.5,   //   and each new round speeds up by only this share of the usual step
  },

  play: {
    trayTop: 150,      // tray strip y
    trayFeet: 177,     // feet line of waiting people
    dropRadiusX: 24,   // how close the feet must land to a spot
    dropRadiusY: 20,
    pickPad: 5,        // extra touch area around a person
    lift: 7,           // a held person floats above the finger
  },

  style: {
    ink: '#3a2a3f',
    inkSoft: '#5b4660',
    paper: '#fff8ec',
    gold: '#ffd84d',
    goldDark: '#d99a1e',
    good: '#7cd66b',
    warn: '#ffb03a',
    danger: '#ff5a5f',
    hudBg: 'rgba(42,28,48,0.72)',
    trayWood: ['#b07a4a', '#8a5a3b', '#6b4229', '#c9925c'],
    letterbox: '#2a1c30',
  },

  sound: {
    master: 0.55,
    music: 0.5,
    sfx: 0.8,
    tempoUpPerRound: 0.035,
    tempoMax: 1.45,
  },

  worldsOrder: ['park', 'school', 'house'],
};
