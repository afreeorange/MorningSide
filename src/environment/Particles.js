import { weather } from '../config/weather.ts';
import { gold } from '../config/colors.ts';
import { red } from '../config/colors.ts';
export function setupParticles(state) {
  const { rand, pick, sides, ground, point, abs, oval, face, up, mesh } = state;
  // Butterflies follow loops over flower beds in summer.
  for (let i = 0; i < weather.butterflies; i++) {
    let x = rand(4, 17) * pick(sides),
      z = rand(-16, 33),
      y = ground(z) + rand(0.8, 3.65),
      color = pick([0xffcc44, 0xf68a38, 0x77bffd, 0xffffdc]);
    for (let s of sides) {
      state.part = -1000 - i;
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
    state.part = 0;
  }
  for (let i = 0; i < weather.petalsAndLeaves; i++) {
    let x = i % 4 === 0 ? rand(40, 94) * pick(sides) : rand(-28, 28),
      y = rand(0, 18),
      z = abs(x) > 39 ? rand(32, 48) : rand(-28, 87),
      q = rand(0.033, 0.085);
    if (abs(x) < 11 && (abs(z - 26) < 5 || abs(z + 17) < 5 || abs(z + 27) < 4 || abs(z - 59) < 4))
      x += x < 0 ? -10 : 10;
    state.part = -y;
    let m = i < 330 ? 15 : 24;
    oval(x, y, z, q, q * 0.56, q * 0.63, pick([...gold, ...red]), 5, m, 3);
    state.part = 0;
  }
  for (let i = 0; i < weather.birds; i++) {
    let x = rand(-46, 46),
      y = rand(27, 42),
      z = pick([-56, 69]) + rand(-11, 11);
    state.part = -100 - x;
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
    state.part = 0;
  }
  const air = mesh();
  state.data = null;
  Object.assign(state, { air });
}
