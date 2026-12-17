import { trim } from '../../config/colors.ts';
import { iron } from '../../config/colors.ts';
export function setupLandscape(state) {
  const { bead, sides, max, oval, color, rand, tube, sin, PI } = state;
  // South Field and College Walk. The narrow lawn runs between two parallel paths.
  function grass(x, z, w, d) {
    bead(x, -3.747, z, w, 0.089, d, 0x658044, 8);
    for (let side of sides) {
      bead(x + (side * w) / 2, -3.739, z, 0.142, 0.077, d + 0.134, trim);
      bead(x, -3.739, z + (side * d) / 2, w, 0.077, 0.14, trim);
    }
  }
  function hedge(x, z, w, d, h) {
    bead(x, -3.766 + h * 0.5, z, w, h, d, 0x43683a, 33);
    let along = d > w;
    for (let j = 0.22; j < max(d, w); j += 0.424) {
      let u = along ? x : x - w / 2 + j,
        v = along ? z - d / 2 + j : z;
      oval(
        u,
        -3.815 + h,
        v,
        along ? w * 0.545 : 0.377,
        0.131,
        along ? 0.377 : d * 0.545,
        color(0x578236, rand(0.85, 1.085)),
        7,
        33,
        4,
      );
    }
  }
  function chain(a, b, x, z, along = false) {
    let steps = Math.round((b - a) / 2.34),
      pt = (v, h) => [x + (along ? 0 : v), -3.774 + h, z + (along ? v : 0)];
    for (let i = 0; i <= steps; i++) {
      let t = a + ((b - a) * i) / steps;
      tube(pt(t, 0), pt(t, 0.67), 0.021, 0.018, iron, 6, 26);
      if (i === steps) break;
      for (let k = 0; k < 5; k++)
        tube(
          pt(t + (k * (b - a)) / steps / 5, 0.592 - 0.103 * sin((k * PI) / 5)),
          pt(t + ((k + 1) * (b - a)) / steps / 5, 0.592 - 0.103 * sin(((k + 1) * PI) / 5)),
          0.009,
          0.009,
          iron,
          4,
          26,
          false,
        );
    }
  }
  Object.assign(state, { grass, hedge, chain });
}
