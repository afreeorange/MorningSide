import { weather } from '../config/weather.ts';
import { gold } from '../config/colors.ts';
import { red } from '../config/colors.ts';
export function setupFoliage(state) {
  const { crowns, oval, T, rand, sqrt, cos, sin, abs, add, mul, face, sub, mesh, ground, pick, up } = state;
  // Soft overlapping lobes with a fine broken edge. The same branches carry all three foliage palettes.
  let courtSeed;
  let crownIndex = 0;
  for (const [p, r, k, v, f] of crowns) {
    if (crownIndex++ === state.originalCrowns) courtSeed = state.seed;
    const [x, y, z] = p,
      pig = [k, v, f];
    oval(x, y, z, r, r * 0.879, r * 1.044, pig, 9, 38, 6);
    for (let j = 0; j < 3; j++) {
      const a = (j * T) / 3 + f * T,
        b = rand(-0.66, 0.71),
        R = r * rand(0.267, 0.478),
        rh = 0.829 * sqrt(1 - b * b);
      oval(
        x + r * rh * cos(a),
        y + b * r * 0.832,
        z + r * rh * sin(a),
        R,
        0.907 * R,
        R,
        [k, v * rand(0.903, 1.083), f],
        6,
        38,
        4,
      );
    }
    let normalSeed;
    for (let j = 0; j < (x < -79 && z > 24 && z < 52 ? 87 : abs(x) > 38 ? 14 : 33); j++) {
      if (j === 14 && abs(x) > 38) {
        normalSeed = state.seed;
      }
      const a = rand(0, T),
        b = rand(-0.811, 0.991),
        rh = sqrt(1 - b * b);
      const dir = [rh * cos(a), b, rh * sin(a)],
        at = add(p, [r * dir[0] * 0.938, r * b * 0.821, r * dir[2] * 0.98]);
      const across = mul([-sin(a), 0.16, cos(a)], r * rand(0.04, 0.092));
      face(
        sub(at, across),
        add(at, across),
        add(at, mul(dir, r * rand(0.124, 0.225))),
        null,
        [k, v * 1.07, f],
        38,
        dir,
      );
    }
    if (x < -79 && z > 24 && z < 52) state.seed = normalSeed;
  }
  if (courtSeed !== undefined) state.seed = courtSeed;
  const foliage = mesh();
  for (let i = 0; i < weather.fallen; i++) {
    let x = rand(-20, 20),
      z = rand(-18, 33);
    if (abs(x) < 6 && rand() < 0.69) continue;

    let h = ground(z) + 0.023;
    if ((abs(z) > 2 && abs(z) < 7.4) || (z > 21.4 && z < 25.45))
      h = Math.ceil(ground(z) / 0.18) * 0.18 + 0.01;
    state.part = -1 - i * 0.063;
    let k = rand(0.03, 0.103);
    face([x - k, h, z], [x, h + 0.015, z + k], [x + k, h, z], [x, h, z - k], pick([...gold, ...red]), 23, up);
    state.part = 0;
  }
  const litter = mesh();

  Object.assign(state, { foliage, litter });
}
