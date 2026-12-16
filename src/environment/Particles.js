import { gold, red } from '../config/colors.ts';
import { abs, pick, up, color, rand, sides } from '../engine/math.js';
import { ground } from '../campus/grounds/elevation.js';
import { weather } from '../config/weather.ts';
export function particles(geo) {
  const { point, face, oval, mesh } = geo;
  // Butterflies follow loops over flower beds in summer.
  for (let i = 0; i < weather.butterflies; i++) {
    let x = rand(4, 17) * pick(sides),
      z = rand(-16, 33),
      y = ground(z) + rand(0.8, 3.65),
      color = pick([0xffcc44, 0xf68a38, 0x77bffd, 0xffffdc]);
    for (let s of sides) {
      geo.part = -1000 - i;
      for (let [a, b, c] of [
        [0, 0, 0],
        [s * 0.11, 0.08, 0.087],
        [s * 0.15, 0.085, 0.02],
        [s * 0.15, 0.085, 0.02],
        [s * 0.08, 0.04, -0.095],
        [0, 0, 0],
      ])
        point(
          [x, y, z],
          [a, b, c],
          [(color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255],
          25,
        );
    }
    geo.part = 0;
  }
  for (let i = 0; i < weather.airborne; i++) {
    let x = rand(-28, 28),
      y = rand(0, 18),
      z = rand(-28, 69),
      q = rand(0.033, 0.085);
    if (abs(x) < 11 && (abs(z - 26) < 5 || abs(z + 17) < 5 || abs(z + 27) < 4 || abs(z - 59) < 4))
      x += x < 0 ? -10 : 10;
    geo.part = -y;
    let m = i < weather.petalsAndLeaves ? 15 : 24;
    oval(x, y, z, q, q * 0.56, q * 0.63, pick([...gold, ...red]), 5, m, 3);
    geo.part = 0;
  }
  for (let i = 0; i < weather.birds; i++) {
    let x = rand(-46, 46),
      y = rand(27, 42),
      z = pick([-56, 69]) + rand(-11, 11);
    geo.part = -100 - x;
    for (let s of sides)
      face(
        [x, y, z - 0.22],
        [x + 0.39 * s, y + 0.08, z - 0.11],
        [x + 0.71 * s, y + 0.012, z + 0.13],
        [x, y, z + 0.09],
        0x3b3940,
        16,
        up,
      );
    geo.part = 0;
  }
  return mesh();
}
