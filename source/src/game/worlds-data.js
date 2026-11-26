// World data (pure): where the spots are and what each world sounds like.
// Spot x,y = where the person's feet stand. Name plate is drawn just below.
// Two rows: back row y 84-104, front row y 131-132 (above the tray at y 150).

export const WORLDS = {
  park: {
    title: 'PARK',
    spot: 'stone',
    spots: [
      { x: 44, y: 88 }, { x: 124, y: 82 }, { x: 204, y: 86 }, { x: 282, y: 90 },
      { x: 96, y: 132 }, { x: 228, y: 132 },
    ],
    song: 'park',
  },
  school: {
    title: 'SCHOOL',
    spot: 'mat',
    spots: [
      { x: 44, y: 104 }, { x: 124, y: 102 }, { x: 204, y: 104 }, { x: 282, y: 102 },
      { x: 88, y: 131 }, { x: 234, y: 131 },
    ],
    song: 'school',
  },
  house: {
    title: 'HOUSE',
    spot: 'cushion',
    spots: [
      { x: 46, y: 104 }, { x: 126, y: 102 }, { x: 206, y: 104 }, { x: 280, y: 102 },
      { x: 94, y: 131 }, { x: 226, y: 131 },
    ],
    song: 'house',
  },
};
