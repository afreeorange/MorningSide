import { PI, T, cos, sin, pick, color, sides } from '../../engine/math.js';
import { stone, trim, base, glass } from '../../config/colors.ts';
export function buildingDetails(geo) {
  const { face, box, tube, cyl, oval, bead } = geo;
  function cornice(w, d, z, y) {
    for (let [h, r, t, c] of [
      [0, 0, 0.54, stone],
      [0.38, 0.18, 0.24, trim],
      [0.59, 0.08, 0.18, base],
      [0.78, 0.43, 0.23, trim],
      [1, 0.64, 0.22, stone],
      [1.2, 0.7, 0.18, trim],
      [1.42, 0.25, 0.3, base],
    ])
      box(0, y + h, z, w + r * 2, t, d + r * 2, c, 2);
  }
  function windowBay(x, y, z, w, h, detail = 1) {
    box(x, y, z, w + 0.32, h + 0.38, 0.24, base);
    box(x, y, z + 0.13, w, h, 0.13, pick([glass, 0x44515c, 0x283841, 0x465968]), 3);
    box(x, y - h / 2 - 0.1, z + 0.18, w + 0.55, 0.22, 0.46, trim);
    box(x, y + h / 2 + 0.1, z + 0.16, w + 0.4, 0.22, 0.37, trim);
    box(x, y, z + 0.205, 0.092, h, 0.06, 0x9d988c);
    if (detail) {
      for (let k of [-0.22, 0.15]) box(x, y + k * h, z + 0.21, w, 0.08, 0.06, 0xa19889);
    }
  }
  function spiral(x, y, z, s, rad, c, detail = 24) {
    let last;
    for (let i = 0; i <= detail; i++) {
      let a = (i / detail) * 3.95 * PI,
        r = rad * (1 - (0.88 * i) / detail),
        p = [x + sin(a) * r * s, y + cos(a) * r, z];
      if (i) tube(last, p, rad * 0.125, rad * 0.125, c, 5, 26, false);
      last = p;
    }
  }
  function column(x, y, z, h) {
    for (let [dy, r, t, c] of [
      [0.12, 0.89, 0.24, base],
      [0.32, 0.82, 0.16, trim],
      [0.44, 0.7, 0.1, base],
      [0.55, 0.75, 0.16, stone],
      [h - 0.83, 0.65, 0.13, trim],
      [h - 0.62, 0.75, 0.24, stone],
      [h - 0.28, 0.8, 0.26, trim],
    ])
      cyl(x, y + dy, z, r, t, c, 24);
    // Flutes and paired Ionic volutes
    let p, q;
    for (let i = 0; i <= 72; i++) {
      let a = (i * T) / 72,
        r = i % 3 === 1 ? 0.612 : 0.675,
        u = sin(a) * r,
        v = cos(a) * r,
        A = [x + u, y + 0.61, z + v],
        B = [x + u * 0.87, y + h - 0.76, z + v * 0.87];
      if (i) face(p, A, B, q, color(stone, i % 3 === 1 ? 0.88 : 1), 0, [sin(a - 0.04), 0, cos(a - 0.04)]);
      p = A;
      q = B;
    }
    box(x, y + h - 0.1, z, 1.72, 0.22, 1.59, trim);
    for (let side of sides) {
      let u = x + side * 0.641;
      tube([u, y + h - 0.421, z - 0.71], [u, y + h - 0.421, z + 0.796], 0.314, 0.321, base, 20);
      spiral(u, y + h - 0.421, z + 0.816, side, 0.307, trim, 32);
      for (let q = 0; q < 4; q++)
        oval(x + side * (0.05 + q * 0.089), y + h - 0.488, z + 0.727, 0.043, 0.108, 0.067, trim, 6, 26, 4);
    }
  }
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

  return { cornice, windowBay, spiral, column, arch, roof };
}
