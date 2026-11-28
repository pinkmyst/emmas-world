// The family and secret friends. Looks are placeholders until photos arrive.
// Colour swatches and choices used by the character maker.

export const DEFAULT_FAMILY = [
  { id: 'p1', name: 'EMMA', on: true, builtIn: true, size: 'kid', build: 'slim', skin: '#f2c6a0', hair: '#6b3b22',
    hairStyle: 'pigtails', top: '#ff7fb0', bottomType: 'dress', bottom: '#ff5c9a', shoes: '#e2455e',
    extra: 'bow', accent: '#ffd84d', pattern: 'badge' },
  { id: 'p2', name: 'AMELIA', on: true, builtIn: true, size: 'bigkid', build: 'slim', skin: '#e8b48a', hair: '#2f2230',
    hairStyle: 'long', top: '#7fc8ff', bottomType: 'pants', bottom: '#4a5fa8', shoes: '#ffffff',
    extra: 'headband', accent: '#b78cf0', pattern: 'stripes' },
  { id: 'p3', name: 'ROSSANA', on: true, builtIn: true, size: 'adult', build: 'slim', skin: '#f2c6a0', hair: '#211a27',
    hairStyle: 'wavy', top: '#b78cf0', bottomType: 'dress', bottom: '#8a63d2', shoes: '#6b4ea8',
    extra: 'earrings', accent: '#ffd84d', pattern: 'none' },
  { id: 'p4', name: 'JAVIER', on: true, builtIn: true, size: 'tall', build: 'broad', skin: '#e8b48a', hair: '#3b2a20',
    hairStyle: 'short', top: '#7cc65a', bottomType: 'pants', bottom: '#5b4a3a', shoes: '#3a3a4a',
    extra: 'glasses', accent: '#ffd84d', pattern: 'none' },
  // secret friends: hidden until a game with 4+ players reaches unlockAt points
  { id: 'sarah', name: 'SARAH', on: false, builtIn: true, unlockAt: 5000, size: 'kid', build: 'slim', skin: '#fde0c5',
    hair: '#a87b54', hairStyle: 'curly', top: '#ffd84d', bottomType: 'shorts', bottom: '#4a6fd1', shoes: '#ff7fb0',
    extra: 'flower', accent: '#ff7fb0', pattern: 'none' },
  { id: 'nicole', name: 'NICOLE', on: false, builtIn: true, unlockAt: 5000, size: 'bigkid', build: 'slim', skin: '#e8b48a',
    hair: '#231d29', hairStyle: 'bangs', top: '#3fae8f', bottomType: 'pants', bottom: '#3a3a4a', shoes: '#ffffff',
    extra: 'none', accent: '#ffd84d', pattern: 'badge' },
  { id: 'juan', name: 'JUAN', on: false, builtIn: true, unlockAt: 5000, size: 'adult', build: 'broad', skin: '#e8b48a',
    hair: '#2f2230', hairStyle: 'short', top: '#4a6fd1', bottomType: 'pants', bottom: '#3a3a4a', shoes: '#8a5a3b',
    extra: 'beard', accent: '#ffd84d', pattern: 'none' },
  { id: 'claudia', name: 'CLAUDIA', on: false, builtIn: true, unlockAt: 5000, size: 'adult', build: 'slim', skin: '#f2c6a0',
    hair: '#7a4a2a', hairStyle: 'bun', top: '#ff9f43', bottomType: 'dress', bottom: '#e2455e', shoes: '#8a5a3b',
    extra: 'earrings', accent: '#ffd84d', pattern: 'none' },
  { id: 'luifern', name: 'LUIFER', on: false, builtIn: true, unlockAt: 5000, size: 'adult', build: 'broad', skin: '#e8b48a',
    hair: '#4a3328', hairStyle: 'short', top: '#ffffff', bottomType: 'pants', bottom: '#4a5fa8', shoes: '#3a3a4a',
    extra: 'cap', accent: '#e2455e', pattern: 'stripes' },
  { id: 'estefania', name: 'ESTEFI', on: false, builtIn: true, unlockAt: 5000, size: 'adult', build: 'slim', skin: '#f2c6a0',
    hair: '#c97b3a', hairStyle: 'ponytail', top: '#ffffff', bottomType: 'dress', bottom: '#4a6fd1', shoes: '#e2455e',
    extra: 'none', accent: '#ff7fb0', pattern: 'badge' },
  { id: 'chippy', name: 'CHIPPY', on: false, builtIn: true, unlockAt: 5000, kind: 'elf', size: 'tiny', build: 'slim',
    skin: '#fde0c5', hair: '#c97b3a', hairStyle: 'short', top: '#2f9e58', bottomType: 'shorts', bottom: '#2f9e58',
    shoes: '#2f9e58', extra: 'none', accent: '#ffd84d', pattern: 'none' },
  { id: 'oliver', name: 'OLIVER', on: false, builtIn: true, unlockAt: 5000, kind: 'dog', fur: '#ffffff', ears: '#ece2d4',
    accent: '#e2455e' },
];

export const SWATCH = {
  skin: ['#fde0c5', '#f2c6a0', '#e8b48a', '#c98e63', '#a86f4c', '#7a4e33', '#5a3825'],
  hair: ['#2f2230', '#4a3328', '#6b3b22', '#a0522d', '#c97b3a', '#e8c06a', '#f3e2a6', '#9a9aa6', '#e8e8ee', '#ff7fb0', '#7f9cff'],
  cloth: ['#ff7fb0', '#e2455e', '#ff9f43', '#ffd84d', '#7cc65a', '#3fae8f', '#7fc8ff', '#4a6fd1',
    '#b78cf0', '#6b4ea8', '#ffffff', '#8a8a99', '#3a3a4a', '#8a5a3b', '#5b4a3a'],
};

export const CHOICES = {
  size: [['kid', 'SMALL KID'], ['bigkid', 'BIG KID'], ['adult', 'GROWN-UP'], ['tall', 'TALL GROWN-UP']],
  build: [['slim', 'SLIM'], ['broad', 'BROAD']],
  hairStyle: [['short', 'SHORT'], ['buzz', 'BUZZ'], ['bob', 'BOB'], ['long', 'LONG'], ['bangs', 'LONG + BANGS'], ['wavy', 'LONG WAVY'], ['ponytail', 'PONYTAIL'],
    ['pigtails', 'PIGTAILS'], ['bun', 'BUN'], ['curly', 'CURLY']],
  bottomType: [['pants', 'PANTS'], ['shorts', 'SHORTS'], ['dress', 'DRESS']],
  pattern: [['none', 'PLAIN'], ['stripes', 'STRIPES'], ['badge', 'BADGE'], ['overalls', 'OVERALLS']],
  extra: [['none', 'NONE'], ['bow', 'BOW'], ['glasses', 'GLASSES'], ['headband', 'HEADBAND'], ['flower', 'FLOWER'],
    ['earrings', 'EARRINGS'], ['cap', 'CAP'], ['beard', 'BEARD'], ['mustache', 'MUSTACHE']],
};

export function newPerson(id) {
  return { id, name: 'NEW', on: true, size: 'kid', build: 'slim', skin: '#f2c6a0', hair: '#4a3328',
    hairStyle: 'short', top: '#ff9f43', bottomType: 'shorts', bottom: '#4a6fd1', shoes: '#e2455e',
    extra: 'none', accent: '#7fc8ff', pattern: 'none' };
}
