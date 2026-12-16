import { PI, pick, sides } from '../../engine/math.js';
import { stone, trim, base, glass } from '../../config/colors.ts';
export function academicHalls(geo) {
  const { face, tube, cyl, bead, arch, windowBay, cornice, roof } = geo;
  for (let s of sides) {
    for (let z of [-76, 81]) {
      let h = z === 42 ? 21 : 24;
      geo.off = [s * (z < 0 ? 48 : 57), z < 0 ? 2 : -3.8, z];
      geo.turn = (-s * PI) / 2;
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
        let o = geo.off;
        geo.off = [o[0] + s * 9, o[1], o[2] + s * u * 17];
        geo.turn += (u * PI) / 2;
        for (let i = -2; i <= 2; i++)
          for (let j = 0; j < 5; j++) windowBay(i * 3, (h * (j + 0.57)) / 5, 0, 1.51, h / 8, 1);
        for (let x of [-8, 8]) bead(x, h * 0.5, 0.151, 0.858, h, 0.294, stone, 2);
        geo.turn -= (u * PI) / 2;
        geo.off = o;
      }
      geo.turn = 0;
      geo.off = [0, 0, 0];
    }
  }
  function transverseHall(s, z, y) {
    const X = 43.8,
      brick = z < 0 ? 0x925142 : 0x8b5142,
      quoins = 0xd3c2aa,
      metal = 0x7aada2;
    geo.turn = (-s * PI) / 2;
    geo.off = [s * X, y, z];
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
      for (let k = 0; k < 30; k++) bead(side * 8.006, 0.407 + k * 0.785, -0.699, 1.68, 0.764, 1.81, quoins);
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
    function bay(x, isFront) {
      const w = isFront ? 1.14 : 1.023;
      bead(x, 4.534, 0.051, w * 2, 5.39, 0.238, glass, 3);
      arch(x, 7.215, 0.171, w, trim);
      for (let side of sides) bead(x + side * (w + 0.288), 4.511, 0.243, 0.558, 5.504, 0.417, quoins);
      for (let k of [-1, 0, 1]) bead(x + k * (w - 0.024), 4.589, 0.237, 0.115, 5.255, 0.115, trim);
      for (let j of [2.06, 3.448, 4.698, 4.947, 6.335, 7.205])
        bead(x, j, 0.27, 2 * w + 0.182, j === 4.698 ? 0.366 : 0.092, 0.216, trim);
      for (let j of [11.62, 17.324, 21.7]) {
        let t = j === 17.324 ? 2.947 : 2.215,
          v = j === 17.324 ? 1.85 : 1.513;
        bead(x, j, 0.044, v, t, 0.193, glass, 3);
        bead(x, j, 0.185, v, 0.088, 0.128, base);
        if (x === 0 && isFront) bead(x, j, 0.19, 0.151, t, 0.13, trim);
        bead(x, j - t / 2 - 0.076, 0.108, v + 0.351, 0.155, 0.34, trim);
        if (j === 17.324) {
          for (let side of sides) bead(x + side * (v * 0.5 + 0.111), j, 0.139, 0.212, t, 0.274, quoins);
          for (let k of [0, 1])
            bead(
              x,
              j + t / 2 + 0.16 + 0.159 * k,
              0.198,
              v + 0.62 + k * 0.281,
              0.178,
              0.436 + k * 0.102,
              trim,
            );
        }
      }
    }
    for (let k of [-1, 0, 1]) bay(4.69 * k, true);
    for (let u of sides) {
      geo.off = [s * (X + 23), y, z + s * u * 8.8];
      geo.turn = u * s === 1 ? 0 : PI;
      for (let k = -5; k <= 5; k++) bay(k * 4.036, false);
      for (let k of [-2, -1, 0, 1, 2]) {
        let x = k * 3.91;
        cyl(x, 7.714, 0.913, 0.582, 12.013, stone, 16, 26, 0.5);
        for (let h of [1.876, 2.11, 13.49, 13.75]) bead(x, h, 0.913, 1.44, 0.248, 1.48, trim);
      }
      bead(0, 14.167, 1.14, 19.63, 0.774, 2.312, stone);
    }
    geo.turn = 0;
    geo.off = [0, 0, 0];
  }
  for (let s of sides) {
    transverseHall(s, -2.43, 2.21);
    transverseHall(s, 42.63, -3.795);
  }

  // Set-back residence halls seen above the two corners of Butler
  for (let s of sides) {
    geo.turn = PI;
    geo.off = [s * 59, -3.81, 122];
    let h = s > 0 ? 43 : 40;
    bead(0, h / 2, -11, 37, h, 22, s > 0 ? 0x854f3d : 0x995a44, 9);
    cornice(37, 22, -11, h);
    for (let j = -6; j <= 6; j++) {
      for (let k = 0; k < 12; k++) {
        let y = 1.773 + (k * h) / 12;
        bead(j * 2.621, y, 0.112, 1.25, 1.91, 0.229, 0x504946, 3);
        bead(j * 2.621, y - 0.97, 0.2, 1.519, 0.151, 0.342, trim);
        bead(j * 2.621, y, 0.237, 1.322, 0.084, 0.104, base);
      }
      if (s < 0) bead(j * 2.621 + 1.3, h * 0.5, 0.044, 0.276, h, 0.26, stone);
    }
    if (s > 0) roof(38, -11, h + 1.55, 23);
    for (let j of [h - 7, h - 6, h - 1]) bead(0, j, 0.086, 37, 0.321, 0.4, stone);
    bead(s * 5.6, h + 2.48, -11, 4.63, 6.18, 6.431, 0x8b5946, 9);
  }
  geo.turn = 0;
  geo.off = [0, 0, 0];
}
