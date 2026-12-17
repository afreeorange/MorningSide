import { glass } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { stone } from '../../config/colors.ts';
import { campusSettings } from '../../config/campus.ts';
import { patina } from '../../config/colors.ts';
export function setupButlerLibrary(state) {
  const { cos, PI, sin, face, bead, windowBay, sides, abs, oval, T, column } = state;
  // Butler Library, south end of the walk. Local front faces campus north.
  function arch(x, y, z, w, c) {
    for (let j = 0; j < 30; j++) {
      const p = (i, r, d) => [x + cos((i * PI) / 30) * r, y + sin((i * PI) / 30) * r, z + d];
      face([x, y, z], p(j, w, 0), p(j + 1, w, 0), null, glass, 3, [0, 0, 1]);
      for (let [a, b, d, stoneColor] of [
        [w, w + 0.17, 0.11, base],
        [w + 0.17, w + 0.51, 0.14, c],
        [w + 0.51, w + 0.59, 0.21, trim],
      ])
        face(p(j, a, d), p(j, b, d), p(j + 1, b, d), p(j + 1, a, d), stoneColor, 26, [0, 0, 1]);
    }
    for (let i of [-1, 0, 1]) {
      let u = i * 0.48 * w,
        h = Math.sqrt(w * w - u * u);
      bead(x + u, y + h * 0.5, z + 0.04, 0.084, h, 0.08, 0x796952);
    }
    bead(x, y + w + 0.31, z + 0.254, 0.513, 0.85, 0.245, trim);
  }
  state.turn = PI;
  state.off = [0, -3.78, 125];
  const ivory = 0xe0d8c9,
    lintel = 0xb6b1a6,
    umber = 0x926353,
    butlerSlate = 0x435165;
  bead(0, 3.65, -9.45, 81, 7.3, 19.7, ivory, 2);
  bead(0, 14.13, -10.85, 81, 13.75, 17.5, stone, 2);
  for (let [y, h, w, d, z, c] of [
    [0.56, 1.12, 81.6, 20.66, -9.6, base],
    [6.956, 0.26, 81.6, 21.28, -9.82, base],
    [7.22, 0.31, 81.9, 21.58, -9.81, trim],
    [7.47, 0.17, 81.4, 21.14, -9.8, stone],
    [20.06, 0.37, 81.96, 21.86, -9.9, base],
    [20.32, 0.25, 82.46, 22.28, -9.9, trim],
    [20.9, 0.43, 81.58, 21.52, -9.92, ivory],
  ])
    bead(0, y, z, w, h, d, c, 2);
  for (let x of [-36, -25.2, -21.6, -18, -14.4, -10.8, -7.2, 7.2, 10.8, 14.4, 18, 21.6, 25.2, 36]) {
    windowBay(x, 3.95, 0.44, 1.775, 3.216, 1);
  }
  for (let s of sides) {
    let x = 36 * s;
    bead(31.87 * s, 13.87, -0.65, 1.811, 13.02, 2.76, ivory, 2);
    bead(x, 13.74, -0.72, 6.51, 12.37, 2.59, umber, 9);
    bead(39.89 * s, 13.74, -0.534, 1.65, 12.37, 2.587, trim, 2);
    bead(x, 16.92, 0.68, 6.72, 0.231, 0.46, ivory);
    for (let a of sides) {
      windowBay(x + a * 0.754, 18.38, 0.68, 1.03, 1.991, 0);
      bead(x + a * 1.985, 10.61, 0.732, 0.413, 6.32, 0.452, ivory);
      bead(x + a * 2.02, 13.63, 0.795, 0.59, 0.32, 0.59, trim);
    }
    bead(x, 10.576, 0.65, 3.536, 6.13, 0.321, glass, 3);
    for (let row of [7.78, 10.81, 11.09, 13.64]) bead(x, row, 0.888, 3.64, 0.2, 0.166, trim);
    for (let u of [-0.84, 0, 0.84]) bead(x + u, 10.58, 0.875, 0.103, 6.05, 0.112, base);
    arch(x, 13.67, 0.828, 1.76, ivory);
  }
  for (let i = -7; i <= 7; i++) {
    let x = i * 3.68;
    bead(x, 14.63, -1.92, 3.65, 9.97, 0.235, 0x1b2533, 3);
    for (let j = -2; j <= 2; j++) bead(x + j * 0.705, 14.63, -1.72, 0.059, 10, 0.12, 0x514e48);
    for (let j = 0; j < 13; j++) bead(x, 9.745 + j * 0.811, -1.76, 3.67, 0.067, 0.16, 0x56534b);
    bead(x, 8.72, -1.54, 3.666, 2.36, 0.957, stone);
    bead(x, 9.856, -1.46, 3.68, 0.193, 1.18, trim);
    if (abs(i) > 1) windowBay(x, 8.68, -1.03, 1.13, 1.41, 0);
    else {
      bead(x, 8.688, -0.977, 2.792, 1.75, 0.55, base);
      for (let k = 0; k < 14; k++)
        oval(
          x + 0.88 * cos((k * T) / 14),
          8.69 + 0.59 * sin((k * T) / 14),
          -0.625,
          0.19,
          0.15,
          0.12,
          stone,
          6,
          26,
          3,
        );
    }
  }
  for (let i = 0; i < campusSettings.butler.columns; i++)
    column(
      (i - (campusSettings.butler.columns - 1) / 2) * campusSettings.butler.spacing,
      7.52,
      0.142,
      campusSettings.butler.columnHeight,
    );
  for (let s of sides) bead(s * 29.09, 13.68, -0.82, 3.665, 12.31, 3.399, trim, 2);
  bead(0, 20.408, -0.881, 61.42, 1.799, 3.69, stone, 2);
  bead(0, 20.41, 0.0 + 1.314, 57, 1.2, 0.075, ivory, 7);
  for (let [y, w, c] of [
    [19.56, 1.274, trim],
    [19.845, 1.184, lintel],
    [21, 1.239, base],
    [21.31, 1.586, trim],
    [21.57, 1.85, ivory],
  ])
    bead(0, y, 0.55, 62.29, 0.194, w, c);
  bead(0, 23.41, -11.726, 63.23, 4.215, 22.93, ivory, 2);
  bead(0, 27.5, -14.3, 57.27, 4.271, 21.82, stone, 2);
  for (let i = -8; i <= 8; i++) {
    let x = i * 3.5;
    windowBay(x, 23.24, -0.246, 1.303, 2.358, 1);
    for (let s of sides) bead(x + s * 1.36, 23.43, -0.132, 0.2, 3.55, 0.31, trim);
    if (abs(i) < 8) windowBay(x, 27.55, -3.365, 1.327, 1.963, 0);
  }
  for (let [w, z, y] of [
    [63, -11.75, 25.255],
    [57.7, -14.193, 29.414],
  ]) {
    for (let [dy, dd, c] of [
      [0, 0, base],
      [0.235, 0.333, trim],
      [0.43, 0.484, base],
      [0.632, 0.6, y > 28 ? patina : ivory],
    ])
      bead(0, y + dy, z, w + dd * 2, 0.21, 22.955 + dd, c);
  }
  for (let i = -60; i <= 60; i++) bead(i * 0.489, 25.16, -0.163, 0.263, 0.271, 0.245, trim);
  for (let i = -28; i < 29; i++) bead(i, 30.255, -2.45, 0.063, 0.68, 0.073, patina);
  bead(0, 30.58, -2.45, 57, 0.069, 0.073, patina);
  for (let i = 0; i < 6; i++) bead(0, 0.093 + 0.164 * i, 4.66 - i * 0.64, 11, 0.184, 0.673, base);
  bead(0, 0.498, 1.062, 11, 0.952, 1.5, base);
  bead(0, 3.332, 0.669, 2.66, 4.852, 0.488, 0x25272c);
  bead(0, 4.767, 0.939, 2.161, 1.372, 0.075, glass, 3);
  for (let i = -1; i <= 1; i++) bead(i * 0.52, 4.767, 1.003, 0.042, 1.42, 0.068, 0x504339);
  for (let s of sides) {
    bead(s * 1.659, 3.29, 0.837, 0.52, 4.727, 0.585, trim);
    bead(s * 0.644, 2.6, 0.986, 0.886, 2.42, 0.119, 0x273238, 3);
  }
  bead(0, 5.914, 0.98, 4.59, 0.462, 0.691, trim);
  bead(0, 6.235, 1.04, 4.893, 0.208, 0.79, stone);
  for (let x = -24; x <= 24; x += 1.45) bead(x, 6.737, 0.687, 0.369, 0.235, 0.459, stone);
  state.turn = 0;
  state.off = [0, 0, 0];

  Object.assign(state, { arch, ivory, butlerSlate });
}
