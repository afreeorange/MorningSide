import { base, stone, trim, patina } from '../../config/colors.ts';
import { campusSettings } from '../../config/campus.ts';

const bronze = 0x574d40,
  seam = 0x9e9181,
  brass = 0xb7955c;

// Work in the library's north-facing frame, including for the two returns.
export function setupButlerDetails(state) {
  const {
    off,
    turn,
    roomID,
    seed,
    block,
    rod,
    sides,
    PI,
    frameAt,
    ivory,
    cos,
    sin,
    panel,
    oval,
    cyl,
    color,
  } = state;
  state.off = [0, -3.78, 125];
  state.turn = PI;
  const { columns, spacing } = campusSettings.butler;
  // Projecting entablature and its underside. Pack out the frieze, including
  // the two end blocks, so the inscription has a continuous stone backing.
  block(0, 20.43, 1.05, 61.64, 1.32, 0.52, stone);
  block(0, 20.563, -9.74, 81.41, 0.29, 21.36, ivory);
  block(0, 21.183, -11.34, 63.2, 0.32, 22.47, base);
  block(0, 19.427, -0.37, 55.3, 0.196, 2.82, base);
  for (const y of [19.79, 21.04, 21.37]) block(0, y, 1.305, 61.91, 0.083, 0.246, trim);
  for (let i = -55; i <= 55; i++) {
    block(i * 0.547, 21.178, 1.305, 0.332, 0.247, 0.294, ivory);
    if (i % 2 === 0) block(i * 0.514, 29.23, -2.622, 0.42, 0.28, 0.56, trim);
  }
  // The windows sit behind the shafts. Heavy bronze dividers and coffered soffit
  // read separately from the fine glazing bars at oblique angles.
  for (let i = -7; i <= 7; i++) {
    const x = i * spacing;
    block(x, 19.28, -0.373, 3.41, 0.138, 2.31, stone);
    block(x, 19.19, -0.373, 2.94, 0.077, 1.87, seam);
    block(x, 19.125, -0.373, 2.61, 0.062, 1.52, ivory);
    for (const s of sides) {
      block(x + s * 1.784, 14.64, -1.676, 0.098, 9.57, 0.27, bronze);
      block(x + s * 1.753, 14.64, -1.521, 0.038, 9.57, 0.045, brass);
    }
    for (let j = 0; j < 4; j++) block(x, 9.745 + 3.244 * j, -1.65, 3.67, 0.127, 0.17, bronze);
    if (Math.abs(i) > 1) {
      block(x, 8.69, -0.799, 1.19, 0.065, 0.11, bronze);
      for (const s of sides) block(x + s * 0.71, 8.69, -0.91, 0.168, 1.69, 0.314, ivory);
    } else {
      // Central wreaths, ribbons and a bound volume in relief.
      for (const s of sides) {
        block(x + s * 0.216, 8.676, -0.598, 0.39, 0.469, 0.124, trim);
        block(x + s * 0.22, 8.665, -0.521, 0.293, 0.354, 0.061, stone);
        for (let j = 0; j < 3; j++) block(x + s * 0.223, 8.74 - j * 0.077, -0.481, 0.2, 0.022, 0.03, seam);
        rod([x, 8.18, -0.45], [x + s * 0.3, 7.99, -0.51], 0.064, trim);
      }
      oval(x, 8.142, -0.442, 0.135, 0.105, 0.072, trim, 7, 26, 4);
    }
  }
  for (let j = 0; j < columns; j++) {
    const x = (j - (columns - 1) / 2) * spacing;
    block(x, 7.588, 0.142, 1.91, 0.146, 1.91, ivory);
    for (const y of [8.17, 18.618]) cyl(x, y, 0.142, y < 10 ? 0.707 : 0.644, 0.083, base, 24);
    for (const s of sides) {
      const u = x + s * 0.641;
      oval(u, 19.139, 1.002, 0.099, 0.099, 0.044, trim, 8, 26, 4);
      block(x + s * 0.712, 19.404, 0.901, 0.499, 0.133, 0.231, ivory);
    }
    // Joints across the tapered shafts.
    for (let k = 1; k <= 6; k++) {
      const y = 8.135 + k * 1.49;
      cyl(x, y, 0.142, 0.658 - k * 0.012, 0.027, base, 24);
    }
  }
  function sash(x, y, z, w, h) {
    for (const s of sides) {
      block(x + s * (w / 2 + 0.039), y, z, 0.095, h + 0.13, 0.125, bronze);
      block(x + s * (w / 2 + 0.17), y, z - 0.023, 0.14, h + 0.24, 0.25, ivory);
      block(x + (s * w) / 4, y, z, 0.037, h, 0.063, bronze);
    }
    for (let j = 0; j <= 4; j++)
      block(x, y + (j / 4 - 0.5) * h, z, w, j === 2 ? 0.099 : 0.045, 0.068, bronze);
    block(x, y - h / 2 - 0.273, z - 0.084, w + 0.454, 0.099, 0.244, seam);
    block(x, y + h / 2 + 0.25, z, w + 0.68, 0.104, 0.42, trim);
  }
  for (let j = -8; j <= 8; j++) {
    const x = j * 3.5;
    sash(x, 23.24, -0.012, 1.303, 2.358);
    if (Math.abs(j) < 8) sash(x, 27.55, -3.134, 1.327, 1.963);
  }
  for (const s of sides) {
    for (const u of [7.2, 10.8, 14.4, 18, 21.6, 25.2, 36]) {
      const x = u * s;
      sash(x, 3.95, 0.684, 1.775, 3.216);
      block(x, 2.046, 0.62, 2.03, 0.139, 0.428, trim);
      for (const a of sides) block(x + a * 0.792, 1.882, 0.542, 0.28, 0.292, 0.34, stone);
      block(x, 5.931, 0.54, 0.48, 0.56, 0.46, stone);
      block(x, 6.195, 0.653, 0.61, 0.104, 0.33, trim);
    }
    // Arched end bays. Cut individual wedge stones around the fanlight.
    const x = s * 36;
    for (let j = 0; j < 17; j++) {
      const p = (i, r) => [x + r * cos((i * PI) / 17), 13.67 + r * sin((i * PI) / 17), 1.019];
      panel(
        p(j + 0.027, 1.91),
        p(j + 0.027, 2.275),
        p(j + 0.973, 2.275),
        p(j + 0.973, 1.91),
        color(ivory, 0.965 + 0.046 * sin(j * 4)),
        [0, 0, 1],
      );
    }
    for (let j = 1; j < 10; j++)
      rod(
        [x, 13.67, 0.933],
        [x + 1.74 * cos((j * PI) / 10), 13.67 + 1.74 * sin((j * PI) / 10), 0.933],
        0.033,
        bronze,
      );
    for (let j = 0; j < 16; j++) {
      const p = (i) => [x + 0.78 * cos((i * PI) / 16), 13.67 + 0.78 * sin((i * PI) / 16), 0.953];
      rod(p(j), p(j + 1), 0.041, bronze);
    }
    for (const a of sides) {
      sash(x + a * 0.754, 18.38, 0.911, 1.03, 1.991);
      for (let j = 0; j < 7; j++) block(x + a * 2.016, 8.071 + j * 0.834, 0.938, 0.513, 0.796, 0.186, stone);
      block(x + a * 2.97, 13.73, 0.647, 0.145, 12.14, 0.233, ivory);
    }
    for (const y of [8.54, 9.29, 10.04, 11.78, 12.39, 13.01]) block(x, y, 0.926, 3.54, 0.065, 0.085, bronze);
    block(x, 10.941, 0.975, 3.65, 0.736, 0.18, base);
    for (let j = -6; j <= 6; j++) block(x + j * 0.261, 10.937, 1.074, 0.144, 0.498, 0.074, ivory);
    for (const y of [10.573, 11.297, 16.756]) block(x, y, 1.012, 4.49, 0.154, 0.357, trim);
    for (let j = 0; j < 14; j++) {
      const y = 7.99 + j * 0.848;
      block(s * 29.09, y, 0.885, 3.597, 0.824, 0.118, color(ivory, 0.967 + 0.025 * cos(j)));
    }
    for (const u of [27.62, 30.56]) block(s * u, 13.713, 0.921, 0.139, 12.021, 0.128, trim);
    frameAt(s * 40.5, -18.97, (s * PI) / 2, () => stackWindows(state, 10, 3.54));
  }
  frameAt(0, -37.34, PI, () => stackWindows(state, 22, 3.54));
  detailEntrance(state);
  Object.assign(state, { off, turn, roomID, seed });
}

function stackWindows({ block, light, sides }, count, pitch) {
  const span = count * pitch + 1.35;
  for (const y of [1.061, 6.782, 7.38, 15.174, 19.74]) block(0, y, 0.15, span, 0.219, 0.456, stone);
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * pitch;
    for (const [y, h] of [
      [3.99, 3.1],
      [11.25, 6.36],
      [17.43, 2.91],
    ]) {
      block(x, y, 0.054, 1.99, h + 0.31, 0.184, seam);
      light(x, y, 0.175, 1.69, h, 0x35485a);
      block(x, y, 0.228, 0.076, h, 0.095, bronze);
      for (const s of sides) block(x + s * 0.816, y, 0.205, 0.084, h, 0.147, bronze);
      block(x, y, 0.238, 1.71, 0.117, 0.092, bronze);
      if (h > 5) for (const s of sides) block(x, y + s * 1.586, 0.243, 1.73, 0.081, 0.094, bronze);
      block(x, y - h / 2 - 0.106, 0.168, 2.26, 0.206, 0.549, trim);
    }
  }
}

function detailEntrance({ block, sides, rod, ivory }) {
  for (let j = 0; j < 6; j++) {
    const z = 4.66 - 0.64 * j;
    block(0, 0.162 + 0.164 * j, z + 0.315, 11.08, 0.062, 0.122, ivory);
    for (let i = -3; i <= 3; i++) block(i * 1.57, 0.187 + 0.164 * j, z, 0.019, 0.01, 0.556, seam);
  }
  for (const s of sides) {
    const x = s * 5.19;
    for (let j = 0; j < 3; j++) {
      const z = 4.65 - j * 1.6,
        y = 0.185 + j * 0.41;
      rod([x, y, z], [x, y + 0.92, z], 0.039, bronze);
      block(x, y + 0.048, z, 0.179, 0.097, 0.179, bronze);
    }
    rod([x, 1.036, 4.93], [x, 1.984, 1.24], 0.046, patina);
    for (const z of [4.93, 1.24]) {
      const y = z > 4 ? 1.036 : 1.984;
      rod([x, y, z], [x, y - 0.186, z], 0.046, patina);
    }
    for (let k = 0; k < 5; k++) {
      const y = 1.317 + k * 0.984;
      block(s * 2.061, y, 0.51, 0.416, 0.943, 0.361, stone);
    }
    block(s * 2.14, 5.616, 0.826, 0.35, 0.317, 0.546, ivory);
    block(s * 2.14, 5.439, 0.757, 0.24, 0.201, 0.388, base);
    block(s * 2.14, 5.288, 0.716, 0.164, 0.167, 0.248, stone);
  }
  block(0, 6.396, 0.962, 5.16, 0.129, 0.992, ivory);
  block(0, 6.09, 1.284, 4.68, 0.071, 0.254, base);
}
