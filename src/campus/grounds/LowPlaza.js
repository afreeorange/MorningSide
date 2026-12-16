import { T, cos, sin, cross, sides } from '../../engine/math.js';
import { stone, trim, base, iron } from '../../config/colors.ts';
import { ground } from '../../campus/grounds/elevation.js';
import { fountain } from '../landmarks/Fountain.js';
export function lowPlaza(geo) {
  const { tube, cyl, lathe, oval, bead, lamp, galleryLamp } = geo;
  for (let s of sides) {
    galleryLamp(s * 14.28, -19.3);
    fountain(geo, s * 17.5, 14.4);
    const pale = 0xddcdb8,
      verdigris = 0x497770;
    // Piers, stone urns, and openings in the retaining wall
    for (let x of [22.3, 34.7, 44.4]) {
      bead(x * s, 0.61, 7.722, 1.53, 5.584, 1.094, stone, 2);
      for (let [y, w, h] of [
        [-1.94, 1.73, 0.4],
        [2.47, 1.665, 0.25],
        [3.51, 1.61, 0.17],
        [3.68, 1.794, 0.185],
        [3.866, 1.56, 0.19],
      ])
        bead(x * s, y, 7.71, w, h, 1.413, trim, 2);
      lathe(
        s * x,
        3.94,
        7.68,
        [
          [0, 0.567],
          [0.123, 0.598],
          [0.23, 0.43],
          [0.37, 0.323],
          [0.468, 0.346],
          [0.55, 0.499],
          [0.827, 0.618],
          [1.17, 0.71],
          [1.302, 0.831],
          [1.409, 0.86],
          [1.437, 0.756],
          [1.294, 0.655],
          [1.043, 0.485],
        ],
        pale,
        28,
        2,
      );
      for (let k = 0; k < 16; k++) {
        let a = (k * T) / 16;
        tube(
          [x * s + 0.445 * sin(a), 4.498, 7.68 + 0.445 * cos(a)],
          [x * s + 0.615 * sin(a), 4.81, 7.68 + 0.615 * cos(a)],
          0.062,
          0.087,
          stone,
          5,
          26,
          false,
        );
      }
    }
    for (let [a, b] of [
      [22.3, 26.3],
      [29.74, 34.7],
      [44.4, 51],
    ]) {
      bead((s * (a + b)) / 2, 2.935, 7.43, b - a, 1.128, 0.69, pale, 2);
    }
    for (let x = 26.48; x < 29.72; x += 0.407)
      lathe(
        x * s,
        2.41,
        7.415,
        [
          [0, 0.151],
          [0.147, 0.159],
          [0.27, 0.098],
          [0.49, 0.141],
          [0.625, 0.13],
          [0.91, 0.071],
          [1, 0.147],
          [1.112, 0.151],
        ],
        stone,
        10,
        26,
      );
    for (let [y, h, d] of [
      [3.538, 0.208, 0.934],
      [3.693, 0.107, 0.846],
      [2.428, 0.167, 0.945],
      [1.835, 0.179, 1.03],
      [1.58, 0.218, 0.77],
    ]) {
      bead(s * 28.4, y, 7.469, 12.415, h, d, trim, 2);
      bead(s * 47.72, y, 7.469, 6.58, h, d, trim, 2);
    }
    for (let x of [24.015, 32.86]) {
      for (let z of [10.87, 17.93]) {
        let w = x < 30 ? 6.85 : 6.77;
        bead(x * s, -2.14, z, w, 0.111, 4.688, 0x5a7936, 8);
        for (let b of sides) {
          bead(s * x, -2.13, z + 2.399 * b, w + 0.165, 0.107, 0.121, pale);
          bead(s * (x + w * 0.5 * b), -2.13, z, 0.124, 0.107, 4.831, pale);
        }
      }
    }
    // A side flight on each end of the cross axis.
    for (let k = 0; k < 24; k++) {
      let x = 35.595 + 0.355 * k,
        h = 0.18 * (k + 1);
      bead(x * s, -2.16 + h * 0.5, 14.4, 0.357, h, 4.14, stone, 1);
      bead((x - 0.163) * s, -2.19 + h, 14.4, 0.073, 0.066, 4.164, trim);
    }
    for (let v of sides) {
      let z = 14.4 + 2.06 * v;
      for (let k = 0; k < 9; k++) {
        const X = 35.48 + 1.051 * k,
          h = -2.01 + 0.532 * k;
        cyl(X * s, h + 0.45, z, 0.044, 0.97, verdigris, 8);
        cyl(X * s, h + 0.086, z, 0.089, 0.165, iron, 9);
      }
      tube([35.365 * s, -1.09, z], [44.065 * s, 3.316, z], 0.061, 0.061, verdigris, 10);
      tube([35.365 * s, -1.44, z], [44.065 * s, 2.966, z], 0.03, 0.03, verdigris, 7);
      lamp(35.144 * s, -2.16, z + v * 0.296);
    }
    bead(46 * s, 0.021, 14.4, 4.33, 4.275, 4.16, stone, 2);
    bead(56.34 * s, 0.032, 14.38, 16.855, 4.301, 13.77, stone, 2);
    bead(48.635 * s, 0.129, 9.749, 9.51, 4.27, 4.446, base, 2);
    bead(53.94 * s, 2.349, 14.43, 20.01, 0.111, 2.77, 0xaa6449, 34);
    for (let k = 0; k <= 11; k++) {
      const x = (44.046 + 1.787 * k) * s;
      bead(x, 0.016, 21.249, 1.75, 4.089, 0.607, stone, 2);
    }
    for (let x of [20.58, 33.84]) {
      for (let z of [9.15, 19.61]) {
        for (let k of [-1, 0, 1]) {
          let bx = s * (x + k * 0.591);
          cyl(bx, -1.786, z, 0.224, 0.743, iron, 12, 26, 0.29);
          cyl(bx, -1.427, z, 0.305, 0.084, 0x162b2c, 16);
          cyl(bx, -1.382, z, 0.247, 0.012, 0x111619, 16);
          for (let j = 0; j < 10; j++) {
            let a = (T * j) / 10;
            tube(
              [bx + 0.227 * sin(a), -2.12, z + 0.227 * cos(a)],
              [bx + 0.29 * sin(a), -1.47, z + 0.29 * cos(a)],
              0.014,
              0.019,
              0x445253,
              4,
              26,
              false,
            );
          }
        }
      }
    }
    // Edge rails and the divided flight at the portico
    for (let [x, start, end] of [
      [20.43, -7.37, -2.06],
      [20.43, 2.04, 7.39],
      [0.43, -27.91, -19.045],
      [13.08, -27.91, -19.045],
    ]) {
      let y1 = ground(start) + 0.98,
        y2 = ground(end) + 0.98;
      for (let j = 0; j <= 6; j++) {
        let z = start + ((end - start) * j) / 6;
        cyl(s * x, ground(z) + 0.477, z, 0.032, 1.01, verdigris, 8);
        cyl(s * x, ground(z) + 0.095, z, 0.081, 0.108, iron, 8);
      }
      tube([s * x, y1, start], [s * x, y2, end], 0.043, 0.043, verdigris, 9);
      for (let z of [start, end]) oval(s * x, ground(z) + 0.98, z, 0.074, 0.074, 0.074, verdigris, 7, 26);
    }
    for (let z of [-10, -16]) bead(s * 23.349, 2.541, z, 6.64, 0.71, 1.109, 0x4d693d, 33);
  }
}
