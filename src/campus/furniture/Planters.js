import { pick, rand, sides } from '../../engine/math.js';
import { stone, trim } from '../../config/colors.ts';
import { ground } from '../../campus/grounds/elevation.js';
export function planters(geo) {
  const { box, oval, lamp, flowerbeds } = geo;
  for (let s of sides) {
    for (let z of [-7.5, 7.5]) lamp(s * 18.1, ground(z) + 0.57, z);
    for (let z of [-13, 26.47, 33.99, 43.6, 57, 72, 87.56])
      for (let x of z < 20 ? [20.2] : [9.3, 32.87]) lamp(s * x, ground(z), z);
    for (let z of [-10, -4, 4, 45, 69]) {
      let y = z < 7 ? 2.39 : ground(z),
        x = s * (z < 7 ? 22.5 : z < 15 ? 19 : 31);
      box(x, y + 0.28, z, 2.4, 0.52, 1.42, stone, 2);
      box(x, y + 0.57, z, 2.5, 0.11, 1.55, trim);
      flowerbeds.push([x, y, z]);
      for (let i = 0; i < 12; i++)
        oval(
          x + rand(-1, 1),
          y + 0.7,
          z + rand(-0.47, 0.47),
          0.35,
          0.35,
          0.38,
          pick([0x608660, 0x8ea655, 0x98b66a]),
          8,
          21,
        );
    }
  }
}
