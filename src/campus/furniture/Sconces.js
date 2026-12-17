import { campusSettings } from '../../config/campus.ts';
export function setupSconces(state) {
  const { cos, sin, tube, block, sides, panel, unit, lathe, PI, wallLights } = state;
  // Cast-iron wall lantern. Local +z points out of the mounting surface.
  // y is the foot of the backplate. Scale the entire casting with the doorway.
  function sconce(x, y, z, size = 1) {
    size *= campusSettings.sconceScale;
    const origin = state.off;
    state.off = [
      origin[0] + x * cos(state.turn) + z * sin(state.turn),
      origin[1] + y,
      origin[2] + z * cos(state.turn) - x * sin(state.turn),
    ];
    state.scale = size;
    const iron = 0x26272c,
      lip = 0x48474a,
      relief = 0x353438,
      reach = 0.986;
    const peg = (a, b, r, R = r, c = iron) => tube(a, b, r, R, c, 5, 26, false);
    block(0, 0.322, 0.038, 0.164, 0.641, 0.139, iron);
    block(0, 0.619, 0.519, 0.157, 0.136, 0.97, iron);
    block(0, 0.69, 0.508, 0.191, 0.04, 1.071, lip);
    block(0, 0.077, 0.065, 0.181, 0.086, 0.139, relief);
    // Concave corbel, cast scroll on each side and the pendant.
    let profile = [
      [0.092, 0.054],
      [0.154, 0.141],
      [0.168, 0.264],
      [0.258, 0.286],
      [0.377, 0.305],
      [0.487, 0.355],
      [0.633, 0.49],
      [0.7, 0.5],
      [0.828, 0.577],
    ];
    for (let i = 1; i < profile.length; i++) {
      let [d, h] = profile[i - 1],
        [D, H] = profile[i];
      for (const k of sides)
        panel([k * 0.063, h, d], [k * 0.063, H, D], [k * 0.063, 0.6, D], [k * 0.063, 0.6, d], relief, [
          k,
          0,
          0,
        ]);
      panel([-0.063, h, d], [0.063, h, d], [0.063, H, D], [-0.063, H, D], iron, unit([0, d - D, H - h]));
    }
    for (const k of sides) {
      let prev;
      for (let i = 0; i <= 11; i++) {
        const a = 0.42 + i * 0.62,
          r = 0.147 - 0.009 * i,
          b = [k * 0.071, 0.433 + r * sin(a), 0.358 + r * cos(a)];
        if (i) peg(prev, b, 0.016, 0.016, lip);
        prev = b;
      }
      for (const h of [1.456, 2.338]) {
        const anchor = [k * 0.562, h - 0.085, 0.048];
        peg([k * 0.275, h, reach - 0.105], anchor, 0.014);
        tube([anchor[0], anchor[1], -0.24], anchor, 0.052, 0.044, iron, 6, 26);
      }
    }
    lathe(
      0,
      0,
      reach,
      [
        [0.328, 0.004],
        [0.441, 0.057],
        [0.467, 0.109],
        [0.49, 0.079],
        [0.643, 0.079],
        [0.685, 0.132],
        [0.734, 0.072],
        [0.822, 0.043],
        [0.916, 0.043],
        [0.94, 0.077],
        [0.972, 0.062],
        [0.997, 0.117],
        [1.071, 0.127],
      ],
      iron,
      8,
      26,
    );
    // Six curved supports pick up the molded lower cornice.
    const polar = (a, y, r) => [r * sin(a), y, reach + r * cos(a)];
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3;
      let p = polar(a, 1.015, 0.06);
      for (const [h, r] of [
        [1.066, 0.169],
        [1.194, 0.226],
        [1.264, 0.289],
        [1.269, 0.332],
        [1.218, 0.326],
      ]) {
        const q = polar(a, h, r);
        peg(p, q, 0.034, 0.038, relief);
        p = q;
      }
    }
    lathe(
      0,
      0,
      reach,
      [
        [1.283, 0.001],
        [1.283, 0.271],
        [1.321, 0.346],
        [1.36, 0.31],
        [1.427, 0.31],
        [1.451, 0.351],
        [1.492, 0.351],
        [1.514, 0.32],
        [1.602, 0.32],
        [1.632, 0.336],
        [1.661, 0.322],
        [2.21, 0.322],
        [2.244, 0.35],
        [2.301, 0.326],
        [2.349, 0.368],
        [2.378, 0.324],
        [2.454, 0.302],
        [2.476, 0.334],
        [2.512, 0.004],
      ],
      iron,
      6,
      26,
    );
    for (let h of [1.467, 1.632, 2.244, 2.362])
      lathe(
        0,
        h,
        reach,
        [
          [0, 0.352],
          [0.019, 0.354],
        ],
        lip,
        6,
        26,
      );
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3,
        b = a + PI / 6,
        n = [sin(b), 0, cos(b)];
      const pt = (u, v, d = 0.282) => [u * cos(b) + d * sin(b), v, reach - u * sin(b) + d * cos(b)];
      const fan = (j) => pt(0.122 * cos((PI * j) / 10), 2.077 + 0.135 * sin((PI * j) / 10));
      panel(pt(-0.122, 1.681), pt(0.122, 1.681), pt(0.122, 2.077), pt(-0.122, 2.077), 0xf6f2e4, n, 13);
      for (let j = 0; j < 10; j++) panel(pt(0, 2.077), fan(j), fan(j + 1), null, 0xf6f2e4, n, 13);
      peg(polar(a, 1.419, 0.32), polar(a, 2.361, 0.32), 0.025, 0.031, lip);
      for (let j = -3; j <= 3; j++) {
        const u = j * 0.037;
        panel(
          pt(u - 0.009, 1.516),
          pt(u + 0.009, 1.516),
          pt(u + 0.009, 1.601),
          pt(u - 0.009, 1.601),
          0x090d12,
          n,
        );
      }
      // Splayed crown tines above the corners and trefoils between them.
      const bend = i % 3 === 0 ? 0.015 : 0.192,
        tip = i % 3 === 0 ? 3.244 : 3.025;
      const q = (t, r) => polar(a, 2.432 + t * (tip - 2.432), 0.298 + bend * t * t + r);
      peg(q(0, 0), q(0.5, 0), 0.036, 0.022);
      peg(q(0.5, 0), q(0.855, 0), 0.022, 0.012);
      peg(q(0.855, 0), q(1, 0.012), 0.012, 0.001);
      const leaf = pt(0, 2.526, 0.254);
      for (const k of [-1, 0, 1]) peg(leaf, pt(k * 0.087, k ? 2.592 : 2.667, 0.3), 0.038, 0.004, relief);
      for (const k of sides) peg(pt(k * 0.12, 2.44, 0.276), pt(k * 0.105, 2.504, 0.29), 0.025, 0.019, lip);
    }
    wallLights.push([
      state.off[0] + sin(state.turn) * reach * size,
      state.off[1] + 1.91 * size,
      state.buildingZ + state.off[2] + cos(state.turn) * reach * size,
      size,
    ]);
    state.scale = 1;
    state.off = origin;
  }
  Object.assign(state, { sconce });
}
