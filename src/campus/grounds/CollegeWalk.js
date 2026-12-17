import { iron } from '../../config/colors.ts';
import { vegetation } from '../../config/vegetation.ts';
import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
export function setupCollegeWalk(state) {
  const { tube, oval, grass, bead, sides, cyl, sqrt, chain, hedge, lathe, stoneBench, PI } = state;
  // College Walk. Keep the north and south paths open past the paired halls.
  function rope(x, z, X, Z, y, spacing = 2.35, height = 0.745) {
    const l = Math.hypot(X - x, Z - z),
      count = Math.max(1, Math.round(l / spacing)),
      ink = 0x202b2d;
    const pt = (a, h) => [x + ((X - x) * a) / count, y + h, z + ((Z - z) * a) / count];
    for (let i = 0; i <= count; i++) {
      tube(pt(i, 0), pt(i, height), 0.03, 0.021, ink, 7, 26);
      tube(pt(i, 0), pt(i, 0.075), 0.052, 0.04, ink, 7, 26);
      oval(...pt(i, height + 0.012), 0.035, 0.039, 0.035, iron, 6, 26, 4);
      if (!i) continue;
      const link = (t) => pt(i - 1 + t, height - 0.042 - 0.198 * 4 * t * (1 - t));
      for (let k = 0; k < 6; k++) tube(link(k / 6), link((k + 1) / 6), 0.013, 0.013, ink, 5, 26, false);
    }
  }
  // Campus coordinates in metres, east +X and toward Butler +Z.
  // The paired tree rows start beyond the library sightline.
  const avenueTrees = vegetation.avenueTrees;
  const walkZ = 40,
    treeRows = vegetation.treeRows;
  grass(0, 82.7, 6.06, 50.8);
  bead(1, -3.782, walkZ, 195, 0.068, 6.1, 0x898987, 40);
  bead(0, -3.762, 40, 13.216, 0.044, 20.98, 0x959697, 40);
  for (const z of [31.34, 48.66]) {
    bead(0, -3.786, z, 191, 0.055, 3.83, 0x9e5344, 41);
    for (let v of sides) bead(0, -3.745, z + 1.86 * v, 191, 0.06, 0.132, 0xdbcdb9);
  }
  bead(0, -3.789, 27.41, 191, 0.048, 3.94, 0xd5c5ac, 1);
  bead(0, -3.79, 52.73, 191, 0.052, 4.42, 0xd5c5ac, 1);
  for (let s of sides) {
    grass(s * 21.18, 84.5, 24.47, 59);
    for (const z of treeRows) {
      const d = 3.765;
      for (let [a, b] of [
        [6.61, 33.64],
        [38.05, 93.85],
      ]) {
        grass(s * (a + b) * 0.5, z, b - a, d);
        for (const v of sides)
          rope(s * (a + 0.12), z + v * (d / 2 - 0.127), s * (b - 0.12), z + v * (d / 2 - 0.127), -3.704);
        for (const x of [a, b])
          rope(
            s * (x + (x === a ? 0.12 : -0.12)),
            z - d / 2 + 0.127,
            s * (x + (x === a ? 0.12 : -0.12)),
            z + d / 2 - 0.127,
            -3.704,
          );
      }
    }
    bead(s * 35.84, -3.77, 40, 4.42, 0.038, 20.82, 0x908d84, 40);
    for (let x of avenueTrees)
      for (let z of treeRows) {
        cyl(s * x, -3.701, z, 0.643, 0.029, 0x62554a, 20, 26);
        for (let k = -4; k <= 4; k++)
          bead(s * x + k * 0.121, -3.675, z, 0.058, 0.028, 1.17 * sqrt(1 - (k * k) / 26), 0x454336);
      }
    bead(s * 5.965, -3.748, 84.5, 5.81, 0.048, 59.4, 0xbcb4a8, 34);
    chain(57.3, 108.04, s * 3.14, 0, true);
    for (let x of [9.33, 32.88]) hedge(x * s, 84.5, 0.69, 58.6, 0.704);
    for (let z of [55.4, 113.62]) hedge(s * 21.13, z, 23.6, 0.731, 0.63);
    hedge(s * 22, 116, 28, 0.85, 0.93);
    for (let z of [56.24, 112.87]) {
      for (let x of [9.4, 32.8]) bead(s * x, -3.375, z, 0.967, 0.799, 1.055, stone, 2);
    }

    for (let j = 0; j < 2; j++) {
      let x = s * (19.5 + 9.5 * j),
        z = 54.32;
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
    for (let z of [59, 76, 92, 106]) stoneBench(s * 34.44, -3.774, z, (s * PI) / 2);
    for (let x of [12, 26, 33]) stoneBench(s * x, -3.768, 52.15, PI);
    for (let x of [13, 25]) stoneBench(s * x, -3.772, 28.14, 0);
  }
  for (let i = 0; i < 3; i++) cyl(0, -3.69 + i * 0.135, 54.06, 1.71 - i * 0.273, 0.14, stone, 48, 2);

  Object.assign(state, { rope, avenueTrees, treeRows });
}
