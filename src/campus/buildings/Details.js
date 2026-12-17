import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { glass } from '../../config/colors.ts';
export function setupDetails(state) {
  const { box, pick, PI, sin, cos, tube, cyl, T, face, color, sides, oval } = state;
  // McKim's portico and drum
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
  function bead(x, y, z, w, h, d, c, m = 0) {
    // Small flat mouldings don't need rounded corners.
    box(x, y, z, w, h, d, c, m === 0 ? 26 : m);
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
  Object.assign(state, { cornice, windowBay, bead, spiral, column });
}
