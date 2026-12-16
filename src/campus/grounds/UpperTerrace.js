import { abs, sides } from '../../engine/math.js';
import { stone, trim, base, patina } from '../../config/colors.ts';
export function upperTerrace(geo) {
  const { face, tube, cyl, oval, bead, lamp, roof } = geo;
  for (let s of sides) {
    // Light stone flagstaff bases and brass finials
    const fx = s * 23.07;
    for (let [y, w, d, c] of [
      [2.26, 1.67, 0.227, base],
      [2.45, 1.45, 0.18, trim],
      [2.967, 1.152, 0.955, stone],
      [3.52, 1.425, 0.196, trim],
    ])
      bead(fx, y, -17.6, w, d, w, c, 2);
    cyl(fx, 10.42, -17.6, 0.086, 13.66, 0xdbd9ce, 12, 26, 0.049);
    cyl(fx, 4.888, -17.6, 0.111, 2.61, patina, 10);
    for (let y of [3.72, 4, 6.14, 17.205]) cyl(fx, y, -17.6, 0.142, 0.142, 0xba955a, 12);
    oval(fx, 17.413, -17.6, 0.147, 0.153, 0.147, 0xc7994b, 12, 26);
    tube([fx + 0.061, 17.162, -17.58], [fx + 0.181, 5.872, -17.58], 0.011, 0.011, 0xb7a481, 4, 26);
    for (let j = 0; j < 2; j++) {
      const z = j ? -21.2 : -31.2,
        x = s * (j ? 20.041 : 23.8),
        w = j ? 8.27 : 13.12;
      bead(x, 2.452, z, w, 0.59, 2.286, base, 2);
      bead(x, 2.797, z, w + 0.168, 0.139, 2.422, trim);
      bead(x, 3.136, z, w - 0.14, 0.74, 2.245, 0x456734, 33);
      for (let k = -12; k <= 12; k++)
        oval(x + (k * w) / 26, 3.446, z, w / 29, 0.214, 1.131, 0x638441, 8, 33, 4);
    }
    for (let x of [17.37, 19.97, 22.44, 25.07, 27.76]) {
      let z = x < 21 ? -35.39 : -41.87;
      bead(s * x, 5.83, z, 2.637, 0.208, 0.408, trim);
      bead(s * x, 15.149, z, 2.693, 0.32, 0.65, trim);
      bead(s * x, 15.446, z, 2.675, 0.153, 0.544, base);
      for (let k = 0; k < 9; k++) bead(s * x + 0.281 * (k - 4), 14.929, z, 0.145, 0.15, 0.38, stone);
    }
    for (let i = 0; i < 33; i++) {
      let x = s * (15.895 + i * 0.426);
      // Ornament on the two roof returns
      for (let k = -1; k <= 1; k++)
        tube(
          [x, 20.913, -41.81],
          [x + k * 0.101, 21.366 - 0.112 * abs(k), -41.81],
          0.047,
          0.072,
          trim,
          6,
          26,
          false,
        );
    }
    // Dormitory side walls seen through the long gaps beyond the field
    let m = s * 40.45;
    for (let j = 0; j < 7; j++)
      for (let k = 0; k < 11; k++) {
        let z = 123.7 + j * 2.79,
          y = -2.1 + k * 3.43;
        bead(m, y, z, 0.243, 1.871, 1.361, 0x415465, 3);
        bead(m - s * 0.114, y - 0.924, z, 0.26, 0.107, 1.67, stone);
        bead(m - s * 0.112, y, z, 0.18, 0.08, 1.46, stone);
      }
  }
  // Cross paths and garden lawns behind the terrace
  for (let s of sides) {
    for (let [x, z, w, d, y] of [
      [31.88, -2.069, 18.88, 10.7, 2.4],
      [20.475, -25.73, 8.769, 6.232, 2.18],
      [29.475, -27.75, 6.344, 18.993, 2.18],
      [40.68, -27.33, 9.05, 20.29, 2.18],
      [40.74, -51.25, 8.55, 20.2, 2.18],
      [34.332, -72.2, 6.332, 19.33, 2.18],
      [44.7, 72.45, 13.13, 33.76, -3.78],
      [41.22, 34.32, 7.27, 2.62, -3.78],
      [38.55, 27.74, 11.08, 2.89, -3.78],
    ]) {
      bead(s * x, y + 0.032, z, w, 0.093, d, 0x527440, 8);
      for (let u of sides) {
        bead(s * x, y + 0.061, z + (u * d) / 2, w + 0.168, 0.083, 0.155, trim);
        bead(s * x + (u * w) / 2, y + 0.061, z, 0.153, 0.083, d, trim);
      }
    }
    for (let [x, z, w, d] of [
      [34.37, -57.205, 3.207, 83.06],
      [42.92, -39.055, 14.4, 2.473],
      [41.65, -12.465, 12.3, 6.317],
      [26.414, -18.076, 14.723, 1.688],
      [26.056, -28.742, 1.422, 20.622],
    ]) {
      bead(x * s, 2.161, z, w, 0.025, d, 0x986153, 34);
    }
    for (let k = 0; k < 4; k++) lamp(35.9 * s, 2.181, -18.5 - 11.24 * k);
    // Shallow roof lanterns and stepped metal parapets
    for (let z of [-49, -56, -63]) {
      const x = 23.32 * s;
      bead(x, 21.239, z, 3.553, 0.468, 4.462, base);
      for (let d of sides) {
        face(
          [x + d * 1.72, 21.474, z - 2.06],
          [x + d * 1.72, 21.474, z + 2.06],
          [x, 22.316, z + 1.684],
          [x, 22.316, z - 1.684],
          0x788792,
          26,
          [d * 0.48, 0.86, 0],
        );
        for (let j = -3; j <= 3; j++)
          tube(
            [x + d * 1.72, 21.494, z + j * 0.571],
            [x, 22.331, z + j * 0.48],
            0.043,
            0.043,
            trim,
            5,
            26,
            false,
          );
      }
    }
    for (let z of [-39.41, -72.84]) {
      bead(s * 18.43, 21.047, z, 4.844, 0.153, 5.22, 0x9fa59c);
      for (let j = -4; j <= 4; j++) bead(s * 18.43 + j * 0.557, 21.137, z, 0.042, 0.065, 5.14, 0x798a88);
    }
    for (let z of [-36.027, -76.8]) bead(s * 8.71, z < -60 ? 23.385 : 23.891, z, 6.6, 0.298, 4.476, 0x494441);
    for (let i = 0; i < 3; i++) bead(s * (6.64 + 1.968 * i), 24.122, -36.377, 1.61, 0.295, 2.977, 0x56504c);
    for (let x of [29.37, 21.37]) bead(x * s, 21.225, -56, 0.315, 0.216, x > 24 ? 28.42 : 38.74, 0x9d9b8c);
  }
  bead(0, 23.778, -33.635, 30.93, 0.145, 8.724, 0xb7b9b4);
  bead(0, 23.944, -34.074, 9.967, 0.24, 7.433, 0xd2d3ca);
  for (let i = -7; i <= 7; i++) bead(i * 1.945, 23.87, -33.657, 0.04, 0.086, 8.665, 0x959896);
}
