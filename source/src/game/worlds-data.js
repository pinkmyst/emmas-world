// World data (pure): where the spots are, what each world sounds like, and store prices.
// Spot x,y = where the person's feet stand. Name plate is drawn just below.
// Two rows: back row y 82-104, front row y 131-132 (above the tray at y 150).

const OUT = [
  { x: 44, y: 88 }, { x: 124, y: 82 }, { x: 204, y: 86 }, { x: 282, y: 90 },
  { x: 96, y: 132 }, { x: 228, y: 132 },
];
const IN = [
  { x: 44, y: 104 }, { x: 124, y: 102 }, { x: 204, y: 104 }, { x: 282, y: 102 },
  { x: 88, y: 131 }, { x: 234, y: 131 },
];

export const WORLDS = {
  // the three free worlds
  park: { title: 'PARK', spot: 'stone', spots: OUT, song: 'park' },
  school: { title: 'SCHOOL', spot: 'mat', spots: IN, song: 'school' },
  house: {
    title: 'HOUSE', spot: 'cushion', song: 'house',
    spots: [{ x: 46, y: 104 }, { x: 126, y: 102 }, { x: 206, y: 104 }, { x: 280, y: 102 }, { x: 94, y: 131 }, { x: 226, y: 131 }],
  },
  // famous places sold in the Diamond Store (price in diamonds)
  toys: { title: 'TOY STORE', banner: 'STUFFY TOY STORE', spot: 'cushion', spots: IN, song: 'school', price: 5 },
  colombia: { title: 'COLOMBIA', banner: 'CARTAGENA, COLOMBIA', spot: 'cobble', spots: OUT, song: 'cumbia', price: 8 },
  paris: { title: 'PARIS', banner: 'PARIS, FRANCE', spot: 'cobble', spots: OUT, song: 'waltz', price: 10 },
  hawaii: { title: 'HAWAII', banner: 'HAWAII BEACH', spot: 'sand', spots: OUT, song: 'cumbia', price: 10 },
  london: { title: 'LONDON', banner: 'LONDON, ENGLAND', spot: 'stone', spots: OUT, song: 'school', price: 12 },
  japan: { title: 'JAPAN', banner: 'MOUNT FUJI, JAPAN', spot: 'stone', spots: OUT, song: 'japan', price: 12 },
  egypt: { title: 'EGYPT', banner: 'PYRAMIDS OF EGYPT', spot: 'sand', spots: OUT, song: 'japan', price: 15 },
  newyork: { title: 'NEW YORK', banner: 'ROCKEFELLER CENTER', spot: 'snow', spots: OUT, song: 'holiday', price: 15 },
  northpole: { title: 'NORTH POLE', banner: "SANTA'S NORTH POLE", spot: 'snow', spots: OUT, song: 'holiday', price: 20 },
  moon: { title: 'THE MOON', banner: 'THE MOON', spot: 'crater', spots: OUT, song: 'space', price: 25 },
};

export const BASE_WORLDS = ['park', 'school', 'house'];
export const SHOP_WORLDS = ['toys', 'colombia', 'paris', 'hawaii', 'london', 'japan', 'egypt', 'newyork', 'northpole', 'moon'];
export const ALL_WORLDS = [...BASE_WORLDS, ...SHOP_WORLDS];
