import { base } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
export function setupEastGate(state) {
  const { sides, bead, cyl, lathe, bulbs, T, tube, sin, cos, PI, oval } = state;
  // Open iron gates, lanterns, sculpted limestone piers and railings.
  for (const s of sides) {
    const ink = 0x1b292b,
      x = s * 95.05,
      y = -3.78;
    if (s > 0) bead(s * 96.09, y - 0.107, 40, 10.66, 0.21, 33, 0xa05d51, 41);
    if (s > 0) bead(s * 98.76, y + 0.006, 40, 7.14, 0.047, 5.95, 0x97948c, 40);
    bead(71 * s, -0.92, 23.16, 49.9, 5.69, 0.865, base, 2);
    bead(71 * s, 2.01, 23.16, 50, 0.292, 1.212, trim);
    bead(71 * s, -0.847, 22.27, 49.9, 5.94, 1.67, base, 2);
    if (s < 0) continue;
    for (let v of sides) {
      let z = 40 + v * 3.37;
      for (let j = 0; j < 4; j++) {
        const h = y + 3.41 + j * 0.153;
        bead(x, h, z, 0.637, 0.092, 0.623, ink);
      }
      for (let u of sides) for (let w of sides) cyl(x + u * 0.207, y + 1.83, z + w * 0.2, 0.057, 3.66, ink);
      for (let h of [0.13, 0.38, 0.61, 2.898, 3.29]) bead(x, y + h, z, 0.56, 0.104, 0.56, ink);
      lathe(
        x,
        y,
        z,
        [
          [3.84, 0.31],
          [4.06, 0.137],
          [4.25, 0.213],
          [4.34, 0.28],
        ],
        ink,
        8,
      );
      cyl(x, y + 4.66, z, 0.206, 0.64, 0xffecd1, 6, 13, 0.314);
      bulbs.push([x, y + 4.66, z]);
      for (let k = 0; k < 6; k++) {
        const a = (T * k) / 6;
        tube(
          [x + 0.212 * sin(a), y + 4.34, z + 0.212 * cos(a)],
          [x + 0.327 * sin(a), y + 4.99, z + 0.327 * cos(a)],
          0.023,
          0.028,
          ink,
          5,
        );
      }
      cyl(x, y + 5.096, z, 0.38, 0.263, ink, 8, 26, 0.091);
      cyl(x, y + 5.3, z, 0.055, 0.22, ink);
      for (let i = 0; i < 19; i++) {
        let X = x - s * (0.33 + i * 0.152),
          h = 3.44 - 0.589 * sin((PI * i) / 18);
        cyl(X, y + h * 0.5, z, 0.031, h, ink, 6);
        cyl(X, y + h + 0.07, z, 0.062, 0.216, ink, 5, 26, 0.001);
        if (i < 18)
          tube(
            [X, y + h - 0.137, z],
            [X - 0.152 * s, y + 3.303 - 0.589 * sin((PI * (i + 1)) / 18), z],
            0.033,
            0.033,
            ink,
            6,
          );
        if (i % 2 === 0)
          for (const r of [0.584, 2.414]) {
            const arc = (j) => [X + 0.146 * cos((T * j) / 10), y + r + 0.149 * sin((T * j) / 10), z];
            for (let j = 0; j < 10; j++) tube(arc(j), arc(j + 1), 0.017, 0.018, ink, 4, 26, false);
          }
      }
      for (let h of [0.19, 0.408, 0.765, 2.255, 2.573]) bead(x - s * 1.67, y + h, z, 3.13, 0.058, 0.117, ink);
      for (let j = 0; j < 49; j++) {
        const Z = z + v * (0.29 + j * 0.243);
        cyl(x, y + 1.63, Z, 0.036, 3.21, ink, 6);
        cyl(x, y + 3.35, Z, 0.075, 0.218, ink, 5, 26, 0.002);
      }
      for (let h of [0.22, 0.547, 2.82, 3.072]) bead(x, y + h, z + 6.13 * v, 0.119, 0.094, 12.2, ink);
      const Z = z + 6.4 * v;
      bead(x, y + 2.694, Z, 1.83, 5.39, 1.49, stone, 2);
      for (let [h, w] of [
        [0.27, 2.24],
        [0.64, 2],
        [4.72, 1.96],
        [5.263, 2.15],
        [5.47, 2.24],
      ])
        bead(x, y + h, Z, w, 0.205, w - 0.382, trim);
      lathe(
        x,
        y + 5.505,
        Z,
        [
          [0, 0.57],
          [0.16, 0.54],
          [0.21, 0.33],
          [0.39, 0.22],
          [0.52, 0.46],
          [0.81, 0.59],
          [1.14, 0.66],
          [1.25, 0.81],
          [1.32, 0.788],
          [1.348, 0.562],
        ],
        stone,
        20,
        2,
      );
      const X = x + 1.14 * s;
      bead(X, y + 0.52, Z, 0.939, 1.04, 1.11, base, 2);
      lathe(
        X,
        y + 1.03,
        Z,
        [
          [0, 0.37, 0.44],
          [0.17, 0.319, 0.411],
          [1.27, 0.22, 0.327],
          [1.655, 0.252, 0.422],
          [1.84, 0.163, 0.188],
        ],
        trim,
        18,
        26,
        0.052,
      );
      oval(X, y + 3.071, Z, 0.219, 0.293, 0.207, trim, 11);
      bead(X + 0.278 * s, y + 2.227, Z, 0.179, 0.46, 0.565, stone, 2);
      for (let k of sides)
        tube([X, y + 2.69, Z + k * 0.325], [X + s * 0.271, y + 2.104, Z + k * 0.276], 0.151, 0.125, trim, 9);
    }
  }
}
