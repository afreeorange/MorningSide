import { T, pick, add, mul, color, rand, sides } from '../engine/math.js';
import { population } from '../config/people.ts';
import { wardrobe } from '../config/people.ts';
export function createStitcher(geo, people) {
  const { box, tube, oval } = geo;
  function stitch(x, z, route = 0, dir = 1, sit = false, heading = 0, speed = rand(0.95, 1.57)) {
    let id = people.length + 1,
      s = rand(0.91, 1.09),
      coat = pick(wardrobe.coat),
      pants = pick(wardrobe.pants),
      shoe = pick(wardrobe.shoe),
      skin = pick(wardrobe.skin),
      hair = pick(wardrobe.hair);
    people.push({ x, z, route, dir, sit, heading, speed, s, phase: rand(0, T) });
    geo.part = id * 16;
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
    geo.part = id * 16 + 7;
    oval(0, 1.505, 0.282, 0.035, 0.01, 0.009, 0x7d403b, 8, 19, 4);
    geo.part = id * 16;
    oval(-0.086, 1.768, 0.186, 0.151, 0.073, 0.088, hair, 8, 18);
    if (!hat && rand() < 0.52) {
      oval(0, 1.422, -0.183, 0.279, 0.236, 0.154, hair, 9, 18);
      if (rand() < 0.6) oval(0, 1.841, -0.239, 0.143, 0.154, 0.146, hair, 8, 18);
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
    if (!sit && rand() < 0.73) {
      let bag = pick([0x273d58, 0x9d5a3f, 0x384459, 0xb14542, 0xc48c4b, 0x406683]);
      oval(0, 1.074, -0.217, 0.226, 0.295, 0.133, bag, 9, 18);
      oval(0, 0.994, -0.31, 0.166, 0.115, 0.078, color(bag, 1.29), 8, 18);
      box(0, 1.155, -0.345, 0.063, 0.05, 0.019, 0xfad8a2);
      for (let k of sides)
        tube([k * 0.152, 1.33, -0.136], [k * 0.191, 1.152, 0.137], 0.035, 0.03, bag, 6, 18);
    }
    for (let k of sides) {
      let a = [k * 0.112, 0.882, 0],
        b = sit ? [k * 0.143, 0.778, 0.41] : [k * 0.119, 0.48, 0.013],
        c = sit ? [k * 0.143, 0.375, 0.56] : [k * 0.12, 0.099, 0];
      geo.part = id * 16 + (sit ? 0 : k === 1 ? 1 : 3);
      tube(a, b, 0.128, 0.099, pants, 8, 18);
      oval(...b, 0.1, 0.1, 0.1, pants, 7, 18, 4);
      if (!sit) geo.part++;
      tube(b, c, 0.099, 0.073, pants, 8, 18);
      oval(c[0], c[1] - 0.008, c[2] + 0.048, 0.104, 0.097, 0.174, shoe, 8, 18);
      oval(c[0], c[1] - 0.062, c[2] + 0.055, 0.107, 0.042, 0.171, 0xffecd6, 8, 18, 4);
      geo.part = id * 16 + (sit ? 0 : k === 1 ? 5 : 6);
      let elbow = sit ? [k * 0.285, 1.103, 0.149] : [k * 0.312, 1.074, -0.012],
        hand = sit ? [k * 0.154, 0.984, 0.42] : [k * 0.333, 0.848, 0.073];
      tube([k * 0.193, 1.287, 0], elbow, 0.099, 0.106, coat, 8, 18);
      oval(...elbow, 0.106, 0.11, 0.107, coat, 7, 18, 4);
      if (!sit) geo.part += 3;
      tube(elbow, hand, 0.105, 0.079, coat, 8, 18);
      oval(...hand, 0.078, 0.097, 0.086, skin, 7, 18, 4);
    }
    if (sit && rand() < 0.45) {
      box(0, 0.91, 0.367, 0.38, 0.02, 0.26, 0xc7cad1);
      box(0, 1.018, 0.49, 0.38, 0.224, 0.018, 0x64788b);
    }
    geo.part = 0;
  }
  return stitch;
}
