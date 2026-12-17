import { vegetation } from '../config/vegetation.ts';
export function setupTrees(state) {
  const { sub, unit, cross, abs, up, PI, T, sin, add, mul, cos, rand, tube } = state;
  // Small groups on the side plots of the two libraries and at the ends of College Walk.
  // Leave the patterned court, broad front steps and South Lawn axis unobstructed.
  const crowns = [],
    frosted = [],
    westSnow = [],
    westFlowers = [];
  let originalCrowns;
  // Lights follow each tapered piece of wood in its own radial frame.
  const bulbsXYZ = [];
  function wrapBough(a, b, r0, r1) {
    const delta = sub(b, a),
      L = Math.hypot(...delta),
      axis = unit(delta);
    const u = unit(cross(axis, abs(axis[1]) < 0.97 ? up : [1, 0, 0])),
      v = cross(axis, u);
    const turns = L / (r0 > 0.13 ? 0.133 : r0 > 0.07 ? 0.173 : 0.204);
    const count = Math.ceil((turns * Math.hypot(PI * (r0 + r1), L / turns)) / 0.103);
    for (let i = 0; i < count; i++) {
      const t = i / count,
        angle = T * turns * t + 0.1 * sin(i * 2.3) + r1 * 42,
        r = 0.016 + r0 + (r1 - r0) * t;
      const p = add(add(a, mul(delta, t)), add(mul(u, r * cos(angle)), mul(v, r * sin(angle))));
      bulbsXYZ.push(...p, 0.79 + 0.18 * sin(i * 312.21 + a[1]) + 0.12 * cos(i * 18.67));
    }
  }

  function courtyardTree(x, y, z, h, w, species, strung = false) {
    h *= vegetation.heightScale;
    w *= vegetation.radiusScale;
    strung = strung && vegetation.winterLights;
    const bark = 0x685040,
      twigs = 0x755b47;
    const root = [x, y - 0.043, z],
      a = [x + rand(-0.019, 0.019) * h, y + 0.244 * h, z + rand(-0.017, 0.017) * h],
      b = add(a, [rand(-0.031, 0.031) * h, 0.185 * h, rand(-0.035, 0.035) * h]),
      c = add(b, [rand(-0.035, 0.035) * h, 0.28 * h, rand(-0.03, 0.03) * h]);
    tube(root, a, 0.026 * h, 0.018 * h, bark, 10);
    tube(a, b, 0.018 * h, 0.015 * h, bark, 8);
    tube(b, c, 0.015 * h, 0.0064 * h, bark, 8);
    if (strung) {
      wrapBough(root, a, 0.026 * h, 0.018 * h);
      wrapBough(a, b, 0.018 * h, 0.015 * h);
      wrapBough(b, c, 0.015 * h, 0.0064 * h);
    }
    for (let i = 0; i < 5; i++) {
      const u = i * 1.257;
      tube(
        [x + cos(u) * 0.057 * h, y + 0.035, z + sin(u) * 0.057 * h],
        [x, y + 0.09 * h, z],
        0.006 * h,
        0.021 * h,
        bark,
        7,
      );
    }
    function limb(p, q, r1, r2) {
      tube(p, q, h * r1, h * r2, twigs, 6, 39, false);
      if (strung && r1 > 0.0038) wrapBough(p, q, h * r1, h * r2);
      if (r1 > 0.0038) frosted.push([p, q, h * r1, h * r2]);
    }
    const angle = rand(0, T);
    for (let j = 0; j < 11; j++) {
      const u = angle + j * 2.399 + rnd(),
        d = w * (0.66 - 0.038 * j) * rand(0.89, 1.14);
      const branch = j < 3 ? a : j < 8 ? b : c;
      const tip = [x + d * cos(u), y + h * (0.52 + 0.034 * j + rand(-0.036, 0.036)), z + d * sin(u)];
      const mid = [
        0.47 * branch[0] + 0.53 * tip[0] + rnd() * w * 0.6,
        0.59 * branch[1] + 0.41 * tip[1],
        0.47 * branch[2] + 0.53 * tip[2] + rnd() * w * 0.6,
      ];
      limb(branch, mid, 0.0102, 0.0067);
      limb(mid, tip, 0.0068, 0.0037);
      for (let k = 0; k < 3; k++) {
        const theta = u + 2.094 * k + rand(-0.57, 0.57),
          a2 = w * rand(0.145, 0.266);
        const q = add(tip, [a2 * cos(theta), rand(0.036, 0.145) * h, a2 * sin(theta)]);
        limb(tip, q, 0.0039, 0.00196);
        for (let m of [-1, 1]) {
          const phi = theta + m * rand(0.44, 1.39);
          const end = add(q, [0.161 * w * cos(phi), rand(0.022, 0.081) * h, 0.161 * w * sin(phi)]);
          limb(q, end, 0.00197, 0.00077);
          const spur = add(q, [0.112 * w * cos(phi + 1.34), 0.051 * h, 0.112 * w * sin(phi + 1.34)]);
          limb(q, spur, 0.00136, 0.00056);
        }
        crowns.push([
          q,
          rand(0.288, 0.461) * w,
          species,
          0.72 + 0.025 * j + rand(-0.07, 0.082),
          rand(0.02, 0.99),
        ]);
      }
    }
    function rnd() {
      return rand(-0.225, 0.225);
    }
  }
  Object.assign(state, { crowns, frosted, westSnow, westFlowers, bulbsXYZ, courtyardTree });
  Object.defineProperties(state, {
    originalCrowns: {
      get: () => originalCrowns,
      set: (value) => {
        originalCrowns = value;
      },
    },
  });
}
