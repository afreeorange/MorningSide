import { sides } from '../../engine/math.js';
import { stone, trim, iron } from '../../config/colors.ts';
export function southLawn(geo) {
  const { cyl, lathe, bead, grass, hedge, chain } = geo;
  // South Field and College Walk. The narrow lawn runs between two parallel paths.
  grass(0, 64.6, 8.82, 50.6);
  bead(0, -3.766, 31.71, 126, 0.033, 4.08, 0x92949a, 34);
  bead(0, -3.751, 31.62, 15.6, 0.033, 12.22, 0xaaa6a0, 34);
  for (let s of sides) {
    grass(s * 21.18, 64.6, 24.47, 50.6);
    for (let z of [27.84, 35.32]) {
      grass(s * 29.03, z, 42.1, 2.86);
      for (let v of [-1, 1]) chain(-20.95, 20.95, s * 29.03, z + v * 1.46);
    }
    bead(s * 6.79, -3.748, 64.68, 4.14, 0.048, 51.07, 0xbcb4a8, 34);
    chain(39.34, 89.82, s * 4.63, 0, true);
    for (let x of [9.33, 32.88]) hedge(x * s, 64.61, 0.69, 50.73, 0.704);
    for (let z of [39.72, 89.46]) hedge(s * 21.13, z, 23.6, 0.731, 0.63);
    hedge(s * 22, 96, 28, 0.85, 0.93);
    for (let z of [41.06, 89.18]) {
      for (let x of [9.4, 32.8]) bead(s * x, -3.375, z, 0.967, 0.799, 1.055, stone, 2);
    }
    for (let j = 0; j < 2; j++) {
      let x = s * (19.5 + 9.5 * j),
        z = 38.4;
      for (let t of sides) bead(x + t * 3.71, -3.18, z, 1.06, 1.29, 1.05, stone, 2);
      for (let y of [-3.62, -2.705]) bead(x, y, z, 7.97, 0.235, 0.827, trim);
      for (let k = -7; k <= 7; k++)
        lathe(
          x + 0.427 * k,
          -3.52,
          z,
          [
            [0, 0.14],
            [0.156, 0.14],
            [0.4, 0.065],
            [0.58, 0.132],
            [0.73, 0.123],
          ],
          stone,
          8,
          26,
        );
    }
    for (let z of [38, 52, 68, 81]) {
      let x = s * 35.55;
      for (let j = 0; j < 4; j++) bead(x + 0.142 * j * s, -3.363, z, 0.121, 0.082, 2.49, 0x8b5132);
      for (let j = 0; j < 3; j++) bead(x + s * 0.54, -3.142 + 0.154 * j, z, 0.1, 0.123, 2.49, 0x895132);
      for (let k of sides) bead(x + s * 0.251, -3.555, z + k * 0.88, 0.506, 0.429, 0.085, iron);
    }
  }
  for (let i = 0; i < 3; i++) cyl(0, -3.69 + i * 0.135, 38.52, 1.71 - i * 0.273, 0.14, stone, 48, 2);
}
