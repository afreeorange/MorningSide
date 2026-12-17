import { stone } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { campusSettings } from '../../config/campus.ts';
import { glass } from '../../config/colors.ts';
import { patina } from '../../config/colors.ts';
export function setupLowLibrary(state) {
  const {
    box,
    cornice,
    sides,
    windowBay,
    PI,
    column,
    abs,
    bead,
    spiral,
    T,
    oval,
    sin,
    cos,
    cyl,
    face,
    sqrt,
    tube,
    unit,
    smoothQuad,
    color,
    rand,
  } = state;
  state.buildingZ = 5;
  box(0, 11.4, -57, 59, 18.48, 29, stone, 2);
  box(0, 11.5, -56, 43, 18.68, 40, stone, 2);
  box(0, 11.4, -57, 32.4, 18.48, 48, stone, 2);
  box(0, 3.96, -54, 32.4, 3.6, 52, base, 2);
  for (let [w, d, z] of [
    [59, 29, -57],
    [43, 40, -56],
    [32.4, 52, -54],
  ]) {
    cornice(w, d, z, 19.5);
    box(0, 5.57, z, w + 0.65, 0.42, d + 0.65, trim);
    box(0, 5.2, z, w + 0.36, 0.29, d + 0.36, stone);
    box(0, 2.7, z, w + 0.5, 0.65, d + 0.51, base, 2);
  }
  for (let s of sides) {
    for (let x of [17.7, 20.2, 23.2, 26, 28.5]) {
      let z = x < 21 ? -36 : -42.5;
      windowBay(s * x, 11.2, z, 1.45, 6.9);
      windowBay(s * x, 16.7, z, 1.42, 2.4);
      box(s * (x - 1.18), 12, z + 0.08, 0.58, 12.4, 0.42, trim, 2);
    }
    for (let i = 0; i < 9; i++) {
      state.turn = (-s * PI) / 2;
      state.off = [s * 16.25, 0, -34 - i * 2.9];
      windowBay(0, 11, 0, 1.6, 6);
      state.turn = 0;
      state.off = [0, 0, 0];
    }
  }
  for (let i = 0; i < campusSettings.low.columns; i++) {
    let x = (i - (campusSettings.low.columns - 1) / 2) * campusSettings.low.spacing;
    column(x, 5.76, -29.35, campusSettings.low.columnHeight);
    box(x, 11.17, -32.85, 1.07, 10.88, 0.48, 0xcfba9e, 2);
  }
  for (let i = -4; i <= 4; i++) {
    let x = i * 3.29;
    if (abs(i) > 1) {
      for (let [y, h] of [
        [8.52, 3.71],
        [14.23, 2.98],
      ]) {
        bead(x, y, -32.95, 1.78, h + 0.31, 0.34, 0x93847a);
        bead(x, y, -32.69, 1.54, h, 0.2, 0x273342, 3);
        for (let j of [-0.46, -0.17, 0.145, 0.47]) bead(x, y + j * h, -32.556, 1.57, 0.072, 0.108, 0x675e52);
        for (let a of sides) bead(x + a * 0.758, y, -32.52, 0.084, h, 0.14, 0x675e52);
        if (y < 10 && i % 3 === 0) bead(x, y + h * 0.22, -32.57, 1.42, h * 0.47, 0.12, 0xc7bda7);
        bead(x, y + h * 0.432, -32.455, 0.78, 0.35, 0.251, base);
        for (let j = -3; j <= 3; j++) bead(x, y + h * 0.432 + j * 0.035, -32.32, 0.67, 0.024, 0.06, 0x554f48);
      }
    }
  }
  // Central bronze doors, transom, carved lintel and coffered ceiling
  bead(0, 9.84, -32.7, 4.76, 8.13, 0.6, 0x9c8f7e);
  bead(0, 9.27, -32.31, 3.76, 7.12, 0.29, 0x292526);
  for (let s of sides) {
    bead(s * 2.191, 9.37, -32.292, 0.556, 7.31, 0.523, stone);
    bead(s * 1.012, 7.38, -32.088, 1.705, 3.21, 0.194, 0x272c2b);
    bead(s * 0.966, 7.639, -31.97, 1.361, 2.304, 0.06, glass, 3);
    for (let yy of [7.28, 8.48]) bead(s * 0.966, yy, -31.916, 1.399, 0.063, 0.082, 0x504339);
    bead(s * 0.966, 7.65, -31.922, 0.047, 2.307, 0.066, 0x504339);
    bead(s * 0.69, 10.44, -32.088, 0.848, 1.839, 0.194, glass, 3);
    bead(s * 0.12, 7.12, -31.94, 0.054, 0.77, 0.069, 0xc69352);
    for (let i = 0; i < 5; i++)
      bead(s * 2.19, 12.35 + i * 0.112, -31.952, 0.56 + i * 0.058, 0.095, 0.22, trim);
    spiral(0.442 * s, 14.28, -32.18, s, 0.524, stone);
  }
  for (let [y, w, h, d, c] of [
    [12.88, 5.03, 0.24, 1, trim],
    [13.12, 5.25, 0.14, 1.12, base],
    [13.48, 5.44, 0.23, 1.26, stone],
    [13.69, 5.61, 0.15, 1.48, trim],
  ])
    bead(0, y, -32.59, w, h, d, c);
  for (let i = -13; i <= 13; i++) bead(0.18 * i, 13.29, -31.99, 0.105, 0.167, 0.25, trim);
  for (let i = -8; i <= 8; i++) bead(i * 1.8, 16.79, -30.93, 0.13, 0.12, 4.08, 0xcdbc9e);
  for (let z of [-31.91, -30.26, -28.61]) bead(0, 16.78, z, 31, 0.1, 0.129, base);
  box(0, 18.24, -31, 32.4, 2.94, 6, stone, 2);
  for (let y of [16.83, 17.2, 17.42, 18.64, 18.85, 19.36]) box(0, y, -30.98, 32.82, 0.13, 6.46, trim);
  for (let i = -36; i <= 36; i++) box(i * 0.44, 19.1, -27.8, 0.24, 0.32, 0.4, trim);
  box(0, 18.04, -27.81, 32, 0.99, 0.11, trim, 4);
  box(0, 22.26, -54, 31.8, 2.6, 51.3, stone, 2);
  box(0, 22.28, -28.32, 26, 2.48, 0.09, stone, 5);
  box(0, 23.63, -54, 32.3, 0.22, 51.85, trim);
  for (let x of [-15.207, -11.717, 11.717, 15.207]) {
    for (let i = 0; i < 24; i++) {
      let a = (T * i) / 24;
      oval(x + sin(a) * 0.37, 18.06 + cos(a) * 0.369, -27.677, 0.081, 0.091, 0.08, 0x615b4e, 6, 26, 3);
    }
  }
  for (let s of sides) {
    bead(s * 14.02, 22.24, -28.171, 0.83, 2.62, 0.45, trim);
    for (let i = 0; i < 4; i++)
      bead(s * 14.02, 21.02 + i * 0.064, -28.07, 1.14 - i * 0.09, 0.079, 0.425, base);
  }
  for (let i = -78; i <= 78; i++) bead(i * 0.205, 17.497, -27.775, 0.11, 0.141, 0.087, 0x948571);
  for (let y of [19.51, 19.84, 20.37, 20.81]) bead(0, y, -27.91, 32.6, 0.117, 1.26, trim);
  for (let x = -15.93; x < 16; x += 0.41) bead(x, 20.166, -27.66, 0.26, 0.36, 0.399, 0xbcae9e);

  const dz = -56;
  function octagon(y, r, h, c) {
    state.off = [0, 0, dz];
    state.turn = PI / 8;
    cyl(0, y, 0, r, h, c, 8, 2);
    state.turn = 0;
    state.off = [0, 0, 0];
  }
  octagon(26.98, 18.67, 11.9, stone);
  box(0, 27.08, dz, 16, 11.9, 34.62, stone, 2);
  for (let i = 0; i < 44; i++) {
    const arc = (j, r, z) => [cos((j * PI) / 44) * r, 23.7 + sin((j * PI) / 44) * r, z];
    face([0, 23.7, -38.56], arc(i, 7.28, -38.56), arc(i + 1, 7.28, -38.56), null, glass, 3);
    for (let [r, R, z, c] of [
      [7.25, 7.48, -38.45, base],
      [7.48, 7.93, -38.39, trim],
      [7.92, 8.08, -38.32, stone],
    ])
      face(arc(i, r, z), arc(i, R, z), arc(i + 1, R, z), arc(i + 1, r, z), c);
  }
  for (let i = -6; i <= 6; i++) {
    let x = i * 1.04,
      h = sqrt(52 - x * x);
    box(x, 23.7 + h / 2, -38.35, i % 4 === 0 ? 0.23 : 0.08, h, 0.19, 0xa79981);
  }
  for (let i = 1; i < 7; i++) box(0, 23.7 + i, -38.39, 2 * sqrt(52 - i * i), 0.09, 0.15, 0xa79881);
  for (let i = -7; i < 7; i++)
    for (let k = 0; k < 7; k++)
      for (let d of [-1, 1]) {
        const x = (i + 0.5) * 1.04,
          y = k + 0.5;
        if (x * x + y * y > 50) continue;
        tube(
          [x - 0.51, 23.7 + y - 0.49 * d, -38.291],
          [x + 0.51, 23.7 + y + 0.49 * d, -38.291],
          0.023,
          0.023,
          0xaba28e,
          4,
          26,
          false,
        );
      }
  for (let k = -2; k <= 2; k++) bead(k * 0.202, 31.274, -38.23, 0.17, 1.242, 0.39, trim);

  for (let [y, r, h, c] of [
    [32.02, 18.96, 0.32, base],
    [32.45, 19.28, 0.5, trim],
    [32.92, 19.58, 0.44, stone],
    [33.27, 19.65, 0.19, trim],
    [33.52, 17.24, 0.5, base],
    [33.9, 17.38, 0.32, trim],
    [34.2, 16.7, 0.28, stone],
  ])
    r > 18 ? octagon(y, r, h, c) : cyl(0, y, dz, r, h, c, 80);
  // A continuous roof balustrade and palmettes wrap the octagonal drum.
  for (let f = -2; f <= 2; f++) {
    state.turn = (f * PI) / 4;
    state.off = [sin(state.turn) * 17.995, 0, dz + cos(state.turn) * 17.995];
    for (let j = -17; j <= 17; j++) {
      let x = j * 0.428;
      bead(x, 32.64, 0.147, 0.25, 0.325, 0.452, stone);
      bead(x, 32.31, 0.071, 0.168, 0.128, 0.288, 0x9b9284);
      if (j % 2 === 0) {
        for (let l = -2; l <= 2; l++)
          tube(
            [x, 33.312, 0.165],
            [x + l * 0.112, 33.84 - l * l * 0.063, 0.16],
            0.048,
            0.074,
            stone,
            5,
            26,
            false,
          );
      } else oval(x, 33.4, 0.18, 0.172, 0.144, 0.11, trim, 7, 26, 4);
    }
  }
  state.turn = 0;
  state.off = [0, 0, 0];
  for (let i = 0; i < 100; i++) {
    let arc = (q, y) => [17.35 * sin((q * T) / 100), y, dz + 17.35 * cos((q * T) / 100)];
    tube(arc(i, 33.79), arc(i, 34.98), 0.028, 0.028, patina, 5, 26, false);
    for (let y of [34.31, 34.98]) tube(arc(i, y), arc(i + 1, y), 0.022, 0.022, patina, 5, 26, false);
  }
  const domePoint = (i, j, u = 0) => {
    let a = (i * T) / 76,
      b = (j * PI) / 48;
    return [
      (campusSettings.low.domeRadius + u) * cos(b) * sin(a),
      34.28 + (campusSettings.low.domeHeight + u) * sin(b),
      dz + (campusSettings.low.domeRadius + u) * cos(b) * cos(a),
    ];
  };
  for (let i = 0; i < 76; i++)
    for (let j = 0; j < 24; j++) {
      let a = domePoint(i, j),
        b = domePoint(i + 1, j),
        c = domePoint(i + 1, j + 1),
        d = domePoint(i, j + 1);
      const domeN = (p) => unit([p[0], (p[1] - 34.28) * 3.06, p[2] - dz]);
      smoothQuad(a, b, c, d, domeN(a), domeN(b), domeN(c), domeN(d), color(0xc4bdb1, rand(0.985, 1.015)), 6);
      if (i % 4 === 0)
        face(
          domePoint(i - 0.052, j, 0.05),
          domePoint(i + 0.052, j, 0.05),
          domePoint(i + 0.052, j + 1, 0.05),
          domePoint(i - 0.052, j + 1, 0.05),
          0xcfc9ba,
        );
    }
  cyl(0, 43.86, dz, 1.05, 0.3, 0xb7ac99, 24);
  state.buildingZ = 0;
}
