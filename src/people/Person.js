import { wardrobe } from '../config/people.ts';
import { population } from '../config/people.ts';
export function setupPerson(state) {
  const { sin, T, cos, tube, color, face, unit, rand, pick, add, mul, oval, sides, cyl, box, PI, cushion } =
    state;
  function umbrella(col) {
    const rim = (j, k) => [
      0.594 * k * sin((T * j) / 20),
      2.395 - 0.315 * k * k - 0.044 * (j % 2) * k,
      0.594 * k * cos((T * j) / 20),
    ];
    tube([0.208, 1.068, 0.25], [0, 2.444, 0], 0.015, 0.013, 0x63403a, 6, 44);
    for (let j = 0; j < 20; j++) {
      const shade = color(col, j % 4 < 2 ? 1 : 0.875);
      for (let k = 1; k <= 3; k++)
        face(
          rim(j, (k - 1) / 3),
          rim(j, k / 3),
          rim(j + 1, k / 3),
          rim(j + 1, (k - 1) / 3),
          shade,
          44,
          unit([0.28 * sin((T * j) / 20), 1, 0.28 * cos((T * j) / 20)]),
        );
    }
  }
  // Geometry shared across all views. Local +Z is forward.
  // Each pedestrian has independent gait phase, stature, colors, hair and accessories.
  state.seed = (Math.random() * 4294967296) >>> 0;
  const people = [],
    pose = new Float32Array(512 * 8);
  const roster = [],
    cuts = [0];
  function person(...args) {
    roster.push(args);
  }
  function stitch(
    x,
    z,
    route = 0,
    dir = 1,
    sit = false,
    heading = 0,
    speed = rand(0.95, 1.57),
    act = 0,
    seat = null,
  ) {
    let id = people.length + 1,
      s = rand(0.91, 1.09),
      coat = pick(wardrobe.coat),
      pants = pick(wardrobe.pants),
      shoe = pick(wardrobe.shoe),
      skin = pick(wardrobe.skin),
      hair = pick(wardrobe.hair);
    if (act === 7 || act === 8) s = 1;
    people.push({ act, seat, x, z, route, dir, sit, heading, speed, s, phase: rand(0, T) });
    state.part = id * 16;
    let hoodie = rand() < population.outfit.hoodieChance,
      hat = rand() < population.outfit.hatChance;
    const accent = pick(wardrobe.accent);
    const yarn = (c, f = 0.11) => add(mul(color(c), 1 - f), mul([1, 0.874, 0.83], f));
    coat = yarn(coat);
    pants = yarn(pants, 0.07);
    hair = yarn(hair, 0.047);
    oval(0, 1.064, 0, 0.276, 0.382, 0.216, coat, 11, 18, 7);
    oval(0, 0.904, 0, 0.262, 0.138, 0.199, coat, 9, 18);
    if (hoodie) oval(0, 1.303, -0.126, 0.302, 0.142, 0.194, color(coat, 0.9), 9, 18);
    // Facial features are sewn into a plump, round head
    oval(0, 1.586, 0.019, 0.289, 0.292, 0.272, skin, 12, 18, 9);
    oval(0, 1.74, -0.025, 0.307, 0.215, 0.283, hair, 12, 18, 7);
    oval(0, 1.606, -0.112, 0.302, 0.262, 0.219, hair, 10, 18);
    for (let k of sides) {
      oval(k * 0.271, 1.575, 0.024, 0.054, 0.069, 0.05, skin, 7, 18, 4);
      oval(k * 0.099, 1.576, 0.278, 0.022, 0.034, 0.015, 0x2b1c28, 7, 19, 4);
      oval(k * 0.159, 1.528, 0.244, 0.042, 0.023, 0.017, 0xf1887c, 6, 19, 4);
      oval(k * 0.241, 1.698, 0.1, 0.064, 0.118, 0.108, hair, 8, 18);
    }
    state.part = id * 16 + 7;
    oval(0, 1.505, 0.282, 0.035, 0.01, 0.009, 0x7d403b, 8, 19, 4);
    state.part = id * 16;
    oval(-0.086, 1.768, 0.186, 0.151, 0.073, 0.088, hair, 8, 18);
    if (!hat && rand() < 0.52) {
      oval(0, 1.422, -0.183, 0.279, 0.236, 0.154, hair, 9, 18);
      if (rand() < 0.6) oval(0, 1.841, -0.239, 0.143, 0.154, 0.146, hair, 8, 18);
    }
    if (id % 3 === 0 && id <= 200 && !hat && act !== 4) {
      cyl(0, 1.905, -0.015, 0.278, 0.14, 0x739dc3, 10, 47);
      box(0, 1.992, -0.015, 0.703, 0.054, 0.669, 0x9fcbed, 47);
      tube([0, 2.03, 0], [0.329, 2.03, 0.225], 0.013, 0.011, 0xf9b043, 6, 47);
      tube([0.329, 2.03, 0.225], [0.366, 1.708, 0.243], 0.01, 0.016, 0xf9b043, 6, 47);
      tube([0.366, 1.708, 0.243], [0.37, 1.608, 0.255], 0.022, 0.036, 0xffc851, 7, 47);
    }
    // Ordinary hats, plus warm hats and scarves that appear only in winter
    let mat = hat ? 18 : 20;
    if (hat || rand() < 0.58) {
      oval(0, 1.845, -0.028, 0.333, 0.209, 0.33, accent, 11, mat, 6);
      oval(0, 1.797, -0.02, 0.351, 0.093, 0.344, color(accent, 0.93), 11, mat);
      oval(0, 2.062, -0.037, 0.096, 0.098, 0.094, 0xfff4de, 8, mat);
    }
    oval(0, 1.327, 0.009, 0.302, 0.09, 0.259, accent, 10, 20);
    oval(0.119, 1.173, 0.202, 0.062, 0.184, 0.068, accent, 7, 20);
    if (!sit && (act === 4 || rand() < 0.73)) {
      let bag = pick([0x273d58, 0x9d5a3f, 0x384459, 0xb14542, 0xc48c4b, 0x406683]);
      state.part = id * 16 + 15;
      oval(0, 1.074, -0.217, 0.226, 0.295, 0.133, bag, 9, 18);
      oval(0, 0.994, -0.31, 0.166, 0.115, 0.078, color(bag, 1.29), 8, 18);
      box(0, 1.155, -0.345, 0.063, 0.05, 0.019, 0xfad8a2);
      for (let k of sides)
        tube([k * 0.152, 1.33, -0.136], [k * 0.191, 1.152, 0.137], 0.035, 0.03, bag, 6, 18);
    }
    if (!sit && act !== 12 && id !== 201 && (id % 4 !== 0 || id === 204)) {
      state.part = id * 16 + 14;
      umbrella([0xc6433e, 0x24445e, 0xe4a539, 0x367668, 0xa8456a, 0x689fc4][id % 6]);
    }
    if (act === 12) {
      state.part = id * 16 + 14;
      tube([-0.345, 0.85, 0.08], [-0.345, 2.87, 0.08], 0.018, 0.018, 0x856e54, 7);
      face([-0.345, 2.87, 0.08], [-0.345, 2.52, 0.08], [-0.345, 2.72, -0.495], null, 0x529ee5, 18, [1, 0, 0]);
      oval(-0.345, 2.895, 0.08, 0.047, 0.059, 0.047, 0xf7b13c, 8);
    }
    for (let k of sides) {
      let a = [k * 0.112, 0.882, 0],
        b = sit ? [k * 0.143, 0.778, 0.41] : [k * 0.119, 0.48, 0.013],
        c = sit ? [k * 0.143, seat === null ? 0.375 : 0.224, 0.523] : [k * 0.12, 0.099, 0];
      if (seat === 'blanket') {
        b = [k * 0.287, 0.895, 0.371];
        c = [-k * 0.148, 0.763, 0.582 + k * 0.071];
      }
      state.part = id * 16 + (sit ? 0 : k === 1 ? 1 : 3);
      tube(a, b, 0.128, 0.099, pants, 8, 18);
      oval(...b, 0.1, 0.1, 0.1, pants, 7, 18, 4);
      if (!sit) state.part++;
      tube(b, c, 0.099, 0.073, pants, 8, 18);
      oval(c[0], c[1] - 0.008, c[2] + 0.048, 0.104, 0.097, 0.174, shoe, 8, 18);
      oval(c[0], c[1] - 0.062, c[2] + 0.055, 0.107, 0.042, 0.171, 0xffecd6, 8, 18, 4);
      state.part = id * 16 + (sit ? 0 : k === 1 ? 5 : 6);
      let elbow = sit ? [k * 0.285, 1.103, 0.149] : [k * 0.312, 1.074, -0.012],
        hand = sit ? [k * 0.154, 0.984, 0.42] : [k * 0.333, 0.848, 0.073];
      const special =
        act === 1 || act === 2 || (act >= 6 && act <= 9) || ((act === 3 || act === 10) && k > 0);
      if (special) {
        state.part = id * 16 + (k > 0 ? 10 : 11);
        elbow = [k * 0.302, 1.058, 0.143];
        if (act === 1) hand = [k * 0.212, 1.119, 0.42];
        if (act === 2) hand = [k * 0.132, 0.99, 0.362];
        if (act === 3) hand = [0.219, 1.126, 0.41];
        if (act === 6) hand = [k * 0.19, 1.028, 0.39];
        if (act === 7 || act === 8) hand = [k * 0.161, 1.041, 0.47];
        if (act === 9) hand = [k * 0.186, 1.163, 0.428];
        if (act === 10) {
          elbow = [0.302, 1.068, -0.089];
          hand = [0.34, 0.856, -0.146];
        }
      }
      if (act === 4) hand = [k * 0.3, 1.119, 0.247];
      tube([k * 0.193, 1.287, 0], elbow, 0.099, 0.106, coat, 8, 18);
      oval(...elbow, 0.106, 0.11, 0.107, coat, 7, 18, 4);
      if (!sit && !special) state.part += 3;
      tube(elbow, hand, 0.105, 0.079, coat, 8, 18);
      oval(...hand, 0.078, 0.097, 0.086, skin, 7, 18, 4);
    }
    // 10 and 11 are articulated forearms, 12 a held object, 13 a page or a flying disc.
    state.part = id * 16 + 12;
    if (act === 1) {
      for (const k of sides) {
        const page = (x, d, y) => [k * x, 1.093 + d * 0.58 + x * 0.29 + y, 0.436 + d * 0.81];
        const sheet = (x1, x2, d1, d2, y, col) =>
          face(page(x1, d1, y), page(x1, d2, y), page(x2, d2, y), page(x2, d1, y), col, 26, [
            -k * 0.25,
            0.78,
            -0.56,
          ]);
        sheet(0, 0.262, -0.162, 0.162, -0.015, k === 1 ? 0x1a5361 : 0x236571);
        sheet(0, 0.247, -0.15, 0.15, 0, 0xffefce);
        for (let j = 0; j < 8; j++)
          sheet(0.029, j % 3 === 0 ? 0.184 : 0.223, j * 0.03 - 0.104, j * 0.03 - 0.098, 0.003, 0xa48665);
        tube(page(0, 0.158, -0.008), page(0.262, 0.158, -0.008), 0.012, 0.012, 0x376682, 5);
      }
      state.part = id * 16 + 13;
      face(
        [0, 1.019, 0.324],
        [0, 1.182, 0.55],
        [0.225, 1.244, 0.55],
        [0.225, 1.081, 0.324],
        0xffefce,
        26,
        [0, 0.8, -0.6],
      );
    } else if (act === 2) {
      box(0, 0.914, 0.384, 0.514, 0.027, 0.338, 0xb6bdc9);
      box(0, 0.93, 0.344, 0.466, 0.011, 0.192, 0x333444);
      for (let k = 0; k < 4; k++) box(0, 0.937, 0.29 + 0.039 * k, 0.444, 0.005, 0.01, 0x9eabba);
      box(0, 1.081, 0.543, 0.524, 0.336, 0.023, 0x576983);
      box(0, 1.084, 0.528, 0.485, 0.299, 0.011, 0xafd7f4, 43);
      for (let k = 0; k < 5; k++)
        box(-0.06, 1.14 - 0.032 * k, 0.52, 0.19 + 0.05 * sin(k), 0.011, 0.006, 0xf0f3ff);
      oval(0, 1.085, 0.56, 0.041, 0.037, 0.007, 0xd8e4f0, 9);
    } else if (act === 3) {
      cyl(0.133, 1.142, 0.428, 0.069, 0.202, 0xf4ecdd, 13, 26, 0.096);
      cyl(0.133, 1.135, 0.428, 0.082, 0.092, 0x965b36, 14, 26, 0.092);
      cyl(0.133, 1.248, 0.428, 0.101, 0.035, 0xeee6d3, 14);
      oval(0.133, 1.145, 0.514, 0.035, 0.039, 0.008, 0x355a4f, 8);
    } else if (act === 5 || act === 4) {
      state.part = id * 16;
      for (const k of sides) {
        oval(0.314 * k, 1.583, 0.033, 0.071, 0.112, 0.106, 0x272e40, 9, 18);
        oval(0.361 * k, 1.583, 0.033, 0.036, 0.082, 0.081, accent, 9, 18);
        for (let j = 0; j < 7; j++) {
          const q = (i) => [k * 0.341 * cos((i * PI) / 14), 1.6 + 0.386 * sin((i * PI) / 14), 0.015];
          tube(q(j), q(j + 1), 0.025, 0.025, 0x253048, 6);
        }
      }
    } else if (act === 6) {
      for (let j = 0; j < 3; j++) {
        const x = (j - 1) * 0.016,
          y = 1.059 + 0.061 * j,
          col = [0x24506e, 0xa34341, 0xf1b344][j];
        box(x, y, 0.375, 0.405, 0.056, 0.316, col);
        box(x, y, 0.389, 0.395, 0.037, 0.301, 0xffe8b5);
      }
    } else if (act === 7) {
      state.part = id * 16 + 13;
      cyl(0, 1.07, 0.52, 0.169, 0.041, 0xf04822, 22);
      cyl(0, 1.094, 0.52, 0.138, 0.015, 0xffb83d, 22);
      cyl(0, 1.104, 0.52, 0.105, 0.012, 0xfff2c3, 22);
    } else if (act === 9) {
      box(0, 1.14, 0.429, 0.361, 0.231, 0.142, 0x2a2936);
      box(0, 1.241, 0.429, 0.376, 0.052, 0.146, 0xb6bac5);
      box(0.108, 1.274, 0.439, 0.064, 0.027, 0.055, 0x9e3a31);
      tube([0, 1.14, 0.49], [0, 1.14, 0.614], 0.106, 0.113, 0x202230, 14);
      tube([0, 1.14, 0.614], [0, 1.14, 0.626], 0.09, 0.084, 0x40526b, 14);
      oval(-0.025, 1.167, 0.626, 0.016, 0.015, 0.009, 0xdeefff, 7);
    } else if (act === 10) {
      for (let k of sides) {
        tube([0.34 + k * 0.093, 0.86, -0.148], [0.34 + k * 0.093, 0.43, -0.521], 0.014, 0.014, 0x8a8d94);
        oval(0.34 + k * 0.143, 0.053, -0.641, 0.054, 0.054, 0.055, 0x272d35, 7);
      }
      box(0.34, 0.86, -0.148, 0.223, 0.043, 0.046, 0x35303b);
      cushion(0.34, 0.363, -0.611, 0.416, 0.549, 0.313, accent, 18, 0.06);
      for (let i = -2; i <= 2; i++)
        box(0.34 + i * 0.068, 0.36, -0.773, 0.026, 0.442, 0.023, color(accent, 0.82));
      box(0.34, 0.4, -0.791, 0.124, 0.067, 0.016, 0xf1f1de);
    }

    state.part = 0;
  }
  Object.assign(state, { people, pose, roster, cuts, person, stitch });
}
