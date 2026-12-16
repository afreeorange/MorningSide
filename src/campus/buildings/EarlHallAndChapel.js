import { PI, T, cos, sin, sides } from '../../engine/math.js';
import { stone, trim, base, glass } from '../../config/colors.ts';
export function domedHalls(geo) {
  const { tube, cyl, lathe, bead, windowBay } = geo;
  // Domed buildings to either side of Low and the little brick house on the east walk.
  for (let s of sides) {
    const x = 51.7 * s,
      z = -44.3,
      roofColor = s < 0 ? 0x94b9b2 : 0x769c7a;
    bead(x, 8.42, z, 23.5, 12.615, 16.75, 0x8e5846, 9);
    bead(x, 9.36, z, 14.53, 14.11, 21.57, 0x894e40, 9);
    for (let w of [23.5, 14.53]) {
      let d = w > 16 ? 16.75 : 21.57,
        h = w > 16 ? 14.83 : 16.51;
      bead(x, h, z, w + 0.62, 0.548, d + 0.43, trim);
      bead(x, h + 0.47, z, w + 0.42, 0.494, d + 0.28, roofColor);
      for (let sign of sides) bead(x + sign * (w / 2 - 0.392), 8.71, z + d / 2, 0.956, 12.15, 0.47, stone);
    }
    for (let k = -3; k <= 3; k++) {
      bead(x + k * 1.87, 9.05, z + 10.831, 1.03, 7.51, 0.121, glass, 3);
      cyl(x + k * 1.871 - 0.84, 9.14, z + 11.1, 0.305, 9.478, stone, 11, 26, 0.274);
    }
    for (let j = -4; j <= 4; j++) {
      let u = x - 11.783 * s;
      bead(u, 8.33, z + j * 1.745, 0.136, 7.37, 0.946, glass, 3);
      bead(u - 0.131 * s, 8.61, z + j * 1.745 + 0.626, 0.361, 9.343, 0.355, trim);
    }
    for (let h of [3.12, 13.97, 14.43]) bead(x, h, z + 10.934, 14.86, 0.438, 1.133, stone);
    for (const [y, r, t, c] of [
      [16.73, 7.46, 0.686, base],
      [18.14, 7.108, 2.405, 0x875040],
      [19.28, 7.53, 0.414, trim],
      [19.67, 7.61, 0.42, roofColor],
    ])
      cyl(x, y, z, r, t, c, 44);
    for (let i = 0; i < 20; i++) {
      const a = (T * i) / 20,
        dx = sin(a),
        dz = cos(a);
      tube(
        [x + 7.05 * dx, 18.115, z + 7.05 * dz],
        [x + 7.24 * dx, 18.115, z + 7.24 * dz],
        0.693,
        0.692,
        stone,
        14,
      );
      tube(
        [x + 7.241 * dx, 18.115, z + 7.241 * dz],
        [x + 7.29 * dx, 18.115, z + 7.29 * dz],
        0.481,
        0.479,
        glass,
        14,
        26,
      );
    }
    let bands = [];
    for (let i = 0; i <= 16; i++) bands.push([19.87 + 3.94 * sin((PI * i) / 32), 7.383 * cos((PI * i) / 32)]);
    lathe(x, 0, z, bands, roofColor, 48, 26);
    cyl(x, 24.322, z, 0.654, 1.436, stone, 12);
    cyl(x, 25.118, z, 0.82, 0.237, roofColor, 14);
    cyl(x, 25.662, z, 0.63, 0.974, roofColor, 12, 26, 0.068);
    cyl(x, 26.71, z, 0.048, 1.21, 0xb79948, 8);
  }
  bead(45.5, 6.77, -20.92, 13.217, 9.233, 9.12, 0x974f38, 9);
  bead(45.5, 11.382, -20.92, 13.578, 0.309, 9.71, trim);
  bead(45.5, 12.371, -20.92, 13.51, 1.69, 9.636, 0x626774);
  for (let j = -2; j <= 2; j++) {
    for (let h of [5.2, 9.18]) windowBay(45.5 + j * 2.44, h, -16.298, 1.076, 1.972, 0);
    bead(45.5 + j * 2.44, 12.31, -16.022, 1.29, 1.401, 0.807, trim);
    bead(45.5 + j * 2.44, 12.33, -15.611, 0.84, 0.942, 0.13, glass, 3);
  }
  for (let j = -1; j <= 1; j++) bead(45.5 + j * 4.71, 13.4, -21.6, 0.861, 1.997, 0.825, 0x784231, 9);
}
