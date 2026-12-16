// Minutes after midnight, representative New York days. Keep this order in sync with GLSL.
// Ground and canopy colors use RGB channels from 0 to 1.
// The winter lawn is snow covered. Winter uses bare branches.
export const seasons = [
  {
    name: 'Spring',
    rise: 375,
    set: 1175,
    sunHeight: 1.08,
    lawn: [0.436, 0.626, 0.256],
    leafShade: [0.422, 0.636, 0.214],
    leafLight: [0.741, 0.824, 0.386],
  },
  {
    name: 'Summer',
    rise: 330,
    set: 1230,
    sunHeight: 1.39,
    lawn: [0.317, 0.541, 0.173],
    leafShade: [0.165, 0.341, 0.132],
    leafLight: [0.437, 0.631, 0.21],
  },
  {
    name: 'Autumn',
    rise: 425,
    set: 1080,
    sunHeight: 0.94,
    lawn: [0.626, 0.599, 0.233],
    leafShade: [0.886, 0.335, 0.118],
    leafLight: [1, 0.738, 0.186],
  },
  {
    name: 'Winter',
    rise: 435,
    set: 990,
    sunHeight: 0.64,
    lawn: [0.924, 0.946, 0.99],
    leafShade: [0.6, 0.55, 0.5],
    leafLight: [0.9, 0.9, 1],
  },
];
export const daylight = seasons.map((s) => [s.rise, s.set]);
export const initialSeason = 0;
