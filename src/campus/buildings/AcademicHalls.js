import { glass } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
export function setupAcademicHalls(state) {
  const { sides, face, tube, bead, PI, pick, cornice, windowBay, arch, cos, sin, color, cyl } = state;
  // Campus halls and copper mansard roofs
  function roof(w, z, t, d) {
    const copper = 0x65938b;
    for (let s of sides) {
      face(
        [-w / 2, t, z + (s * d) / 2],
        [w / 2, t, z + (s * d) / 2],
        [w / 2 - 3, t + 2.7, z + s * (d / 2 - 3.5)],
        [-w / 2 + 3, t + 2.7, z + s * (d / 2 - 3.5)],
        copper,
        26,
        [0, 0.79, 0.61 * s],
      );
      face(
        [(s * w) / 2, t, z - d / 2],
        [(s * w) / 2, t, z + d / 2],
        [s * (w / 2 - 3), t + 2.7, z + d / 2 - 3.5],
        [s * (w / 2 - 3), t + 2.7, z - d / 2 + 3.5],
        copper,
        26,
        [s * 0.67, 0.74, 0],
      );
      for (let j = -12; j <= 12; j++)
        tube(
          [j, t, z + (s * d) / 2],
          [j, t + 2.72, z + s * (d / 2 - 3.5)],
          0.039,
          0.04,
          0x427b76,
          4,
          26,
          false,
        );
    }
    bead(0, t + 2.7, z, w - 6, 0.152, d - 7, 0x78958b);
    for (let i = -2; i <= 2; i++) {
      bead(i * 5.22, t + 0.83, z + d / 2 - 1.76, 1.7, 1.32, 1.38, 0x416e67);
      bead(i * 5.22, t + 1.527, z + d / 2 - 1.66, 1.95, 0.16, 1.62, 0x6e9e91);
      bead(i * 5.22, t + 0.972, z + d / 2 - 1.046, 1.33, 0.784, 0.122, glass, 3);
    }
  }
  for (let s of sides) {
    for (let z of [-75, 88]) {
      let h = z === 42 ? 21 : 24;
      state.off = [s * (z < 0 ? (s < 0 ? 74 : 42) : 76), z < 0 ? 2 : -3.8, z];
      state.turn = (-s * PI) / 2;
      bead(0, h / 2, -9, 34, h, 18, pick([0x985c49, 0x895042, 0x995544]), 9);
      for (let j of [1, h - 5, h - 0.6]) bead(0, j, -9, 34.52, 0.52, 18.72, stone, 2);
      cornice(34, 18, -9, h);
      roof(35, -9, h + 1.5, 19);
      for (let i = -5; i <= 5; i++)
        for (let j = 0; j < 5; j++) {
          let y = (h * (j + 0.57)) / 5;
          windowBay(i * 3, y, 0, 1.51, h / 8, 1);
          if (j === 2 || j === 1) bead(i * 3, y + h / 16 + 0.24, 0.311, 2.12, 0.244, 0.463, trim);
        }
      for (let u of sides) {
        let o = state.off;
        state.off = [o[0] + s * 9, o[1], o[2] + s * u * 17];
        state.turn += (u * PI) / 2;
        for (let i = -2; i <= 2; i++)
          for (let j = 0; j < 5; j++) windowBay(i * 3, (h * (j + 0.57)) / 5, 0, 1.51, h / 8, 1);
        for (let x of [-8, 8]) bead(x, h * 0.5, 0.151, 0.858, h, 0.294, stone, 2);
        state.turn -= (u * PI) / 2;
        state.off = o;
      }
      state.turn = 0;
      state.off = [0, 0, 0];
    }
  }
  function transverseHall(s, z, y) {
    const X = 47.8,
      brick = y > 0 ? 0x894b39 : 0x8d5140,
      quoins = 0xd3c2aa,
      metal = 0x7aada2;
    state.turn = (-s * PI) / 2;
    state.off = [s * X, y, z];
    if (z > 32) {
      bead(0, -2.11, -23, 17.94, 4.32, 46.21, 0xbfae96, 2);
      for (let h of [-3.83, -0.29, -0.07]) bead(0, h, -23, 18.19, 0.196, 46.59, stone);
      for (const k of [-1, 0, 1]) {
        const x = k * 4.67;
        bead(x, -1.988, 0.149, 1.94, 2.8, 0.227, base);
        bead(x, -2.034, 0.256, 1.69, 2.448, 0.107, glass, 3);
        for (const v of [-0.85, 0, 0.85]) bead(x + v, -2.01, 0.311, 0.078, 2.491, 0.077, trim);
        for (const h of [-3.315, -1.741, -0.764]) bead(x, h, 0.31, 1.926, 0.115, 0.122, stone);
      }
    }
    bead(0, 12, -23, 17.6, 24, 46, brick, 9);
    bead(0, 1, -23, 18, 2, 46.32, base, 2);
    for (const [h, w] of [
      [1.94, 0.32],
      [14.03, 0.23],
      [14.37, 0.4],
      [14.66, 0.16],
      [23.56, 0.27],
      [24.04, 0.61],
      [24.43, 0.23],
      [24.7, 0.24],
    ]) {
      bead(0, h, -23, 18.18 + (h > 23 ? 0.56 : 0), w, 46.7 + (h > 23 ? 0.56 : 0), h > 24.5 ? metal : trim);
    }
    for (let side of sides) {
      for (let k = 0; k < 30; k++) bead(side * 8.006, 0.407 + k * 0.785, -0.669, 1.68, 0.758, 1.84, quoins);
      for (let j = 0; j < 1; j++) {
        const h = 24.83 + j * 3.01;
        let x = side * (9.34 - 6.11 * j),
          a = j > 0 ? -5.81 : 0.62,
          b = -46 - a;
        if (!j)
          face(
            [-9.34, h, a],
            [9.34, h, a],
            [3.23, h + 3.01, -5.81],
            [-3.23, h + 3.01, -5.81],
            metal,
            26,
            [0, 0.89, 0.43],
          );
        if (!j)
          face(
            [x, h, a],
            [x, h, b],
            [side * 3.23, h + 3.01, -40.19],
            [side * 3.23, h + 3.01, -5.81],
            metal,
            26,
            [side * 0.44, 0.9, 0],
          );
      }
      for (let i = 0; i < 40; i++) {
        let q = -4.9 - i * 0.93;
        tube(
          [9.35 * side, 24.835, q],
          [3.21 * side, 27.86, -23 + (q + 23) * 0.78],
          0.027,
          0.031,
          0x517e78,
          5,
          26,
          false,
        );
      }
      for (let q of [-11, -34]) {
        bead(side * 3, 28.2, q, 1.45, 2.68, 1.6, brick, 9);
        bead(side * 3, 29.61, q, 1.8, 0.3, 1.94, stone);
      }
    }
    bead(0, 27.83, -23, 6.52, 0.141, 34.62, metal);
    face(
      [-9.34, 24.83, -46.62],
      [9.34, 24.83, -46.62],
      [3.23, 27.84, -40.19],
      [-3.23, 27.84, -40.19],
      metal,
      26,
      [0, 0.89, -0.43],
    );
    for (let k = -12; k <= 12; k++)
      tube([k * 0.694, 24.82, 0.651], [k * 0.243, 27.855, -5.775], 0.034, 0.028, 0x51827c, 5, 26, false);
    bead(0, 26.08, -2.846, 2.41, 1.42, 2.62, metal);
    bead(0, 26.78, -2.846, 2.69, 0.195, 2.893, metal);
    bead(0, 26.224, -1.499, 1.722, 0.779, 0.098, glass, 3);
    bead(0, 26.224, -1.429, 0.078, 0.86, 0.087, trim);
    // Recessed double sashes, arched limestone surrounds, mouldings and divided lights.
    function bay(x, isFront) {
      const w = isFront ? 1.27 : 1.052,
        cream = 0xe7d9bf,
        reveal = 0x82776a;
      const pair = isFront && x === 0;
      bead(x, 4.534, 0.051, w * 2, 5.39, 0.238, glass, 3);
      arch(x, 7.215, 0.171, w, stone);
      for (let j = 0; j < 13; j++) {
        const archPt = (a, r, f) => [x + r * cos((a * PI) / 13), 7.215 + r * sin((a * PI) / 13), f];
        const archColor = j === 6 ? trim : color(quoins, j % 2 ? 0.976 : 1.04);
        face(
          archPt(j + 0.031, w + 0.146, 0.354),
          archPt(j + 0.031, w + 0.507, 0.354),
          archPt(j + 0.969, w + 0.507, 0.354),
          archPt(j + 0.969, w + 0.146, 0.354),
          archColor,
          26,
          [0, 0, 1],
        );
      }
      for (let side of sides) {
        bead(x + side * (w + 0.269), 4.511, 0.213, 0.526, 5.5, 0.34, quoins);
        bead(x + side * (w + 0.033), 4.537, 0.321, 0.169, 5.437, 0.15, reveal);
        bead(x + side * (w + 0.514), 4.537, 0.332, 0.109, 5.437, 0.156, trim);
      }
      bead(x, 4.485, 0.278, 0.19, 5.496, 0.22, cream);
      for (const b of sides) {
        const mid = x + b * w * 0.501;
        bead(mid, 5.811, 0.213, 0.92 * w, 0.049, 0.062, base);
        bead(mid, 6.224, 0.213, 0.92 * w, 0.049, 0.062, base);
        bead(mid, 7.008, 0.219, 0.91 * w, 0.277, 0.054, 0x9da9a5);
      }
      bead(x, 4.593, 0.345, 2 * w + 0.271, 0.106, 0.257, trim);
      bead(x, 5.067, 0.34, 2 * w + 0.289, 0.104, 0.263, cream);
      for (let j of [2.065, 3.5, 4.65, 4.894, 5.168, 6.351, 6.923, 7.185])
        bead(x, j, 0.27, 2 * w + 0.169, j === 4.894 ? 0.364 : 0.089, 0.218, j === 4.894 ? stone : cream);
      for (let j of [11.35, 16.414, 21.454]) {
        const grand = j === 16.414,
          attic = j > 19;
        const h = grand ? 3.83 : attic ? 2.37 : 2.99,
          v = pair ? 2.53 : grand ? 1.794 : 1.55;
        bead(x, j, 0.061, v + 0.19, h + 0.19, 0.175, reveal);
        for (let a of pair ? [-1, 1] : [0]) {
          const mid = x + a * v * 0.276,
            ww = pair ? v * 0.434 : v;
          bead(mid, j, 0.164, ww, h, 0.109, glass, 3);
          bead(mid, j + 0.107, 0.251, ww + 0.041, 0.085, 0.094, stone);
          for (let b of sides) bead(mid + (b * ww) / 2, j, 0.246, 0.061, h, 0.092, trim);
          bead(
            mid,
            j + h * 0.383,
            0.224,
            ww - 0.052,
            h * 0.199,
            0.04,
            color(0x96ada9, 1 + 0.13 * cos(x * 83 + j + a)),
          );
        }
        if (pair) bead(x, j, 0.198, 0.221, h, 0.162, grand ? trim : brick);
        bead(x, j - h / 2 - 0.074, 0.197, v + 0.398, 0.154, 0.433, trim);
        if (grand) {
          for (let side of sides) {
            bead(x + side * (v * 0.5 + 0.163), j, 0.179, 0.31, h, 0.327, quoins);
            bead(x + side * (v * 0.5 + 0.324), j, 0.249, 0.057, h, 0.191, stone);
          }
          for (let k of [0, 1, 2])
            bead(
              x,
              j + h / 2 + 0.115 + 0.176 * k,
              0.249,
              v + 0.647 + k * 0.225,
              0.181,
              0.47 + k * 0.109,
              k === 0 ? quoins : trim,
            );
        }
      }
    }
    for (let v of sides) {
      for (let k = 0; k < 30; k++) bead(v * 8.043, 0.405 + k * 0.785, -1.496, 1.66, 0.761, 2.83, quoins);
    }
    for (let h of [24.8, 24.99]) bead(0, h, 0.478, 18.68, 0.163, 0.276, 0x679b83);
    for (let k = -31; k <= 31; k++) {
      bead(k * 0.29, 23.755, 0.339, 0.155, 0.22, 0.638, base);
      bead(k * 0.29, 24.97, 0.471, 0.081, 0.426, 0.094, 0x5b9481);
    }
    for (let side of sides)
      for (let a = 0; a < 4; a++)
        cyl(side * (8.97 - a * 0.185), 25.07, 0.435, 0.116, 0.557 - a * 0.065, metal, 8, 26, 0.038);
    for (let k of [-1, 0, 1]) bay(4.67 * k, true);
    if (z < 32) {
      bead(0, 2.19, 1.086, 3.578, 4.38, 2.18, brick, 9);
      bead(0, 4.39, 1.086, 3.831, 0.222, 2.422, stone);
      bead(0, 1.484, 2.211, 2.18, 2.976, 0.157, 0x273339);
      bead(0, 2.96, 2.823, 2.55, 0.177, 1.42, 0x223136);
      for (let k of sides) {
        bead(k * 0.481, 1.474, 2.314, 0.861, 2.722, 0.086, glass, 3);
        bead(k * 0.087, 1.27, 2.414, 0.042, 0.467, 0.076, 0xaf8c53);
      }
    }

    for (let u of sides) {
      state.off = [s * (X + 23), y, z + s * u * 8.8];
      state.turn = u * s === 1 ? 0 : PI;
      for (let k = -5; k <= 5; k++) {
        const x = k * 4.036;
        bay(x, false);
        if (z > 32) {
          bead(x, -2.03, 0.191, 1.882, 2.79, 0.196, stone);
          bead(x, -2.03, 0.289, 1.652, 2.499, 0.105, glass, 3);
          bead(x, -2.03, 0.389, 0.074, 2.532, 0.083, trim);
          for (let h of [-3.24, -1.999, -0.852]) bead(x, h, 0.376, 1.67, 0.133, 0.088, trim);
        }
      }
      for (let k of [-2, -1, 0, 1, 2]) {
        let x = k * 3.91;
        cyl(x, 7.714, 0.913, 0.582, 12.013, stone, 16, 26, 0.5);
        for (let h of [1.876, 2.11, 13.49, 13.75]) bead(x, h, 0.913, 1.44, 0.248, 1.48, trim);
      }
      bead(0, 14.167, 1.14, 19.63, 0.774, 2.312, stone);
    }
    state.turn = 0;
    state.off = [0, 0, 0];
  }
  for (let s of sides) {
    transverseHall(s, 14.33, 2.21);
    transverseHall(s, 59.48, 0.41);
  }
}
