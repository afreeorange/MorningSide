import { gold, red } from '../config/colors.ts';
import { T, cos, sin, sqrt, abs, pick, add, sub, mul, up, rand, sides } from '../engine/math.js';
import { ground } from '../campus/grounds/elevation.js';
import { weather } from '../config/weather.ts';
export function makeFoliage(geo) {
  const { face, tube, oval, mesh, flowerbeds, crowns } = geo;
  for (let [x, y, z] of flowerbeds) {
    for (let i = 0; i < 22; i++) {
      let q = x + rand(-1.09, 1.09),
        b = z + rand(-0.57, 0.57),
        h = y + rand(0.96, 1.28);
      tube([q, y + 0.78, b], [q, h, b], 0.016, 0.013, 0x82a15d, 5);
      oval(q, h, b, 0.104, 0.114, 0.096, pick([0xffc950, 0xf68bab, 0xfdf6d9, 0xcaa6ed]), 7, 18, 4);
    }
  }
  for (let s of sides)
    for (let i = 0; i < 64; i++) {
      let x = rand(9.89, 32.1) * s,
        z = rand(40.2, 87.8);
      oval(x, -3.56, z, 0.094, 0.062, 0.094, pick([0xffcd52, 0xfff7df, 0xfff7df]), 5, 18, 3);
    }

  const flowers = mesh();
  // Soft overlapping lobes with a fine broken edge. The same branches carry all three foliage palettes.
  for (const [p, r, k, v, f] of crowns) {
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
    for (let j = 0; j < 33; j++) {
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
  }
  const foliage = mesh();
  for (let i = 0; i < weather.fallen; i++) {
    let x = rand(-20, 20),
      z = rand(-18, 33);
    if (abs(x) < 6 && rand() < 0.69) continue;
    let h = ground(z) + 0.023;
    if ((abs(z) > 2 && abs(z) < 7.4) || (z > 21.4 && z < 25.45))
      h = Math.ceil(ground(z) / 0.18) * 0.18 + 0.01;
    let k = rand(0.03, 0.103);
    face([x - k, h, z], [x, h + 0.015, z + k], [x + k, h, z], [x, h, z - k], pick([...gold, ...red]), 23, up);
  }
  const litter = mesh();
  return { flowers, foliage, litter };
}
