import { gatePlanting } from '../../config/vegetation.ts';
export function setupPlanting(state) {
  const {
    block,
    sides,
    cyl,
    curve,
    cos,
    T,
    sin,
    frameAt,
    ridge,
    PI,
    wire,
    rand,
    oval,
    sqrt,
    unit,
    mul,
    face,
    sub,
    add,
    color,
    pick,
    westSnow,
    world,
    westFlowers,
    courtyardTree,
    crowns,
    tube,
  } = state;
  // Wide herringbone apron and a stone path flush with the campus walk.
  block(0, -0.082, 1.304, 32.77, 0.156, 3.953, 0xa75e4c, 41);
  block(0, -0.027, -0.798, 5.983, 0.049, 2.066, 0x898987, 40);
  for (let s of sides) block(s * 10.184, -0.091, 2.312, 13.92, 0.132, 2.013, 0xae6050, 41);
  block(0, -0.052, 1.556, 6.074, 0.109, 3.63, 0xb0aba1, 40);
  for (let k of sides) block(k * 3.066, -0.04, 1.539, 0.086, 0.094, 3.616, 0xd6ceb9);
  block(0, -0.066, 3.308, 32.9, 0.128, 0.212, 0xbfb7ae);
  for (let x of [-6.84, -4.85, 4.28]) {
    cyl(x, 0.001, 2.751, 0.304, 0.017, 0x554e48, 24, 26);
    for (let r of [0.145, 0.264])
      curve(24, 0.01, 0x857a6c, (t) => [x + r * cos(T * t), 0.012, 2.751 + r * sin(T * t)], 4);
    for (let i = -3; i <= 3; i++) block(x + i * 0.048, 0.012, 2.751, 0.017, 0.01, 0.304, 0x6b6155);
  }
  function planter(x, z) {
    frameAt(x, z, 0, () => {
      const gunmetal = 0x313036,
        ink = 0x24272d;
      for (let k of sides) for (let l of sides) block(k * 0.419, 0.091, l * 0.375, 0.138, 0.182, 0.139, ink);
      block(0, 0.513, 0, 1.037, 0.818, 0.942, gunmetal);
      for (let y of [0.144, 0.204, 0.869, 0.947])
        block(0, y, 0, 1.12, 0.06, 1.012, y === 0.947 ? ridge : ink);
      for (let j = 0; j < 4; j++)
        frameAt(0, 0, (j * PI) / 2, () => {
          const f = j % 2 ? 0.531 : 0.48,
            w = j % 2 ? 0.474 : 0.523;
          for (let a = -4; a <= 4; a++) block(a * w * 0.23, 0.523, f, 0.027, 0.639, 0.037, ink);
          for (let a = -2; a <= 2; a++)
            for (let k of sides) {
              const l = a * w * 0.382;
              wire(
                [
                  [l, 0.256, f + 0.026],
                  [l + k * 0.087, 0.539, f + 0.023],
                  [l, 0.817, f + 0.026],
                ],
                0.016,
                ridge,
                4,
              );
            }
          for (let y of [0.259, 0.539, 0.813]) block(0, y, f, 2 * w, 0.041, 0.051, ink);
          block(w, 0.502, f, 0.071, 0.748, 0.068, ridge);
        });
      const leaf = [0x4d742b, 0x609237, 0x537e34, 0x477339, 0x759743],
        r = rand(...gatePlanting.bushRadius);
      oval(0, 1.292, 0, r, 0.534, r * 0.862, 0x48682c, 17, 55, 10);
      for (let i = 0; i < 1130; i++) {
        const a = i * 2.39996,
          h = rand(-0.76, 1),
          rh = sqrt(1 - h * h) * rand(0.972, 1.041);
        const normal = unit([sin(a) * rh, h + 0.127, cos(a) * rh]);
        let p = [sin(a) * r * rh, 1.291 + 0.534 * h, r * 0.87 * cos(a) * rh];
        const dir = mul([cos(a), rand(-0.85, 0.85), -sin(a)], rand(0.018, 0.046)),
          u = mul(normal, rand(0.018, 0.057));
        face(
          sub(p, dir),
          add(p, u),
          add(p, dir),
          add(p, [0, 0.026, -0.006]),
          color(pick(leaf), 0.784 + 0.217 * h + rand(-0.052, 0.178)),
          55,
          normal,
        );
      }
      westSnow.push([...world(x, 1.723, z), 0.383, 0.138, 0.351]);
      // Variegated trailing ivy. Summer petunias use the seasonal flower mesh.
      for (let j = 0; j < 15; j++) {
        const a = (j * T) / 15,
          l = rand(0.127, 0.422) * (j % 3 === 0 ? 1.58 : 0.81),
          b = rand(0, T);
        const stem = (t) => [
          (0.404 + 0.194 * sin(t * 2.11)) * sin(a) + 0.042 * sin(t * 8 + b),
          1.053 + 0.076 * sin(PI * 1.55 * t) - l * t * t,
          (0.409 + 0.147 * sin(t * 1.991)) * cos(a),
        ];
        curve(6, 0.009, 0x537438, stem, 4);
        for (let i = 0; i < 10; i++) {
          let [u, y, v] = stem(i * 0.109),
            k = i % 2 ? 1 : -1;
          u += k * rand(0.014, 0.05);
          const tint = pick([0x96ad63, 0xa0b35f, 0xe1daab, 0x779953]);
          face(
            [u - 0.032, y, v],
            [u, y - 0.043, v + 0.047],
            [u + 0.029, y, v],
            [u, y + 0.026, v - 0.026],
            tint,
            55,
            unit([sin(a), 0.4, cos(a)]),
          );
          if (i % 4 === 0 && j % 3 !== 0) {
            const C = pick(gatePlanting.flowers);
            for (let k = 0; k < 5; k++) {
              const t = (k * T) / 5;
              westFlowers.push([
                ...world(x + u + 0.024 * sin(t), y + 0.024 * cos(t), z + v + 0.027),
                0.019,
                0.019,
                0.021,
                C,
              ]);
            }
            westFlowers.push([...world(x + u, y, z + v + 0.048), 0.011, 0.011, 0.012, 0xffdc98]);
          }
        }
      }
    });
  }
  for (let x of gatePlanting.planters) planter(x, 0.769);
  // A narrow planting strip on either side of the walk, behind the ironwork.
  state.off = [0, 0, 0];
  state.turn = 0;
  for (let [x, z, w, d] of [
    [-85.81, 27.912, 15.13, 2.464],
    [-85.1, 49.976, 14.653, 0.864],
  ]) {
    block(x, -3.681, z, w, 0.145, d, 0x516f37, 8);
    for (let k of sides) block(x, -3.642, z + (k * d) / 2, w, 0.212, 0.126, 0xc4b699);
    for (let j = 0; j < 35; j++)
      oval(
        x + (j - 17) * 0.418,
        -3.452,
        z + rand(-0.082, 0.082),
        0.37,
        rand(0.201, 0.42),
        0.309,
        pick([0x345c27, 0x527238, 0x496728]),
        7,
        55,
        4,
      );
  }
  for (const [x, z, h, w] of [
    [-89.71, 27.81, 12.7, 4.62],
    [-82.68, 27.95, 14.27, 4.68],
    [-89, 49.91, 12.98, 4.133],
    [-80.08, 49.93, 12.03, 3.618],
  ]) {
    courtyardTree(x, -3.632, z, h, w, 0);
    // Slender branchlets bridge the silhouette in winter.
    for (let i = crowns.length - 33; i < crowns.length; i++) {
      let [tip, r] = crowns[i];
      for (let d of sides) {
        let u = rand(0, T),
          a = add(tip, [0.66 * r * cos(u), r * 0.441, 0.66 * r * sin(u)]),
          b = add(a, [0.463 * r * cos(u + 0.68 * d), r * 0.319, 0.463 * r * sin(u + 0.68 * d)]);
        tube(tip, a, 0.023, 0.013, 0x564437, 5, 39, false);
        tube(a, b, 0.014, 0.006, 0x594539, 4, 39, false);
        for (let s of sides)
          tube(
            b,
            add(b, [0.214 * r * cos(u + s), 0.282 * r, 0.214 * r * sin(u + s)]),
            0.008,
            0.002,
            0x574237,
            4,
            39,
            false,
          );
      }
    }
  }
}
