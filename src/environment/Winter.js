export function setupWinter(state) {
  const { bulbs, oval, sides, ground, rand, pick, flowerbeds, tube, frosted, add, westSnow, mesh } = state;
  const snowColour = 0xf1f6ff;

  for (let [x, y, z] of bulbs) oval(x, y + 0.363, z, 0.31, 0.105, 0.31, snowColour, 10, 22);
  for (let s of sides) {
    for (let x of [18.1])
      for (let z of [-7.5, 7.5]) oval(s * x, ground(z) + 0.578, z, 0.55, 0.132, 0.52, snowColour, 12, 22);
    for (let i = 0; i < 40; i++) {
      let x = rand(2.15, 20.5),
        z = pick([-7.6, 7.7, -18.69, 14.52]);
      if (x < 8) continue;
      oval(
        s * x,
        ground(z) - 0.036,
        z,
        rand(0.28, 1.05),
        rand(0.12, 0.3),
        rand(0.35, 0.61),
        snowColour,
        10,
        22,
      );
    }
    for (let z of [-0.9, 0.85]) oval(s * 1.85, 0.022, z, 0.44, 0.21, 0.73, snowColour, 12, 22);
  }
  for (let [x, y, z] of flowerbeds) oval(x, y + 0.93, z, 1.36, 0.25, 0.81, snowColour, 12, 22);
  state.buildingZ = 5;
  for (let i = 0; i < 24; i++) oval(-15.5 + i * 1.35, 23.74, -28.32, 0.99, 0.18, 0.55, snowColour, 9, 22);
  state.buildingZ = 0;
  // Two little snowColour friends above the steps
  function snowColourFriend(x, z, sz, scarf, rot) {
    state.off = [x, ground(z), z];
    state.scale = sz;
    state.turn = rot;
    oval(0, 0.43, 0, 0.56, 0.54, 0.55, snowColour, 18, 22, 10);
    oval(0, 1.13, 0, 0.429, 0.411, 0.41, snowColour, 18, 22, 10);
    oval(0, 0.865, 0, 0.458, 0.104, 0.445, scarf, 16, 18);
    oval(0.205, 0.69, 0.461, 0.096, 0.242, 0.07, scarf, 10, 18);
    oval(0, 1.44, 0, 0.406, 0.271, 0.4, scarf, 16, 18, 9);
    oval(0, 1.408, 0, 0.451, 0.115, 0.439, scarf, 16, 18);
    oval(0, 1.76, 0, 0.13, 0.13, 0.13, snowColour, 12, 22);
    for (let side of sides) {
      oval(0.135 * side, 1.177, 0.389, 0.041, 0.056, 0.034, 0x382d3a);
      oval(0.231 * side, 1.1, 0.348, 0.062, 0.03, 0.027, 0xffafa6);
      tube([0.35 * side, 0.61, 0], [0.75 * side, 0.925, 0], 0.043, 0.029, 0x785142);
      tube([0.65 * side, 0.84, 0], [0.68 * side, 1.019, 0], 0.032, 0.02, 0x785142);
    }
    tube([0, 1.095, 0.386], [0.048, 1.115, 0.62], 0.067, 0.008, 0xf78636, 10);
    for (let i = 0; i < 3; i++) oval(0, 0.26 + 0.18 * i, 0.534, 0.044, 0.043, 0.037, 0x423741);
    state.off = [0, 0, 0];
    state.scale = 1;
    state.turn = 0;
  }
  snowColourFriend(-6.97, 0.38, 0.99, 0xe24755, 0.32);
  snowColourFriend(-7.94, 0.59, 0.69, 0x5d9bbb, 0.75);
  for (let [p, q, u, v] of frosted) {
    tube(add(p, [0, 0.81 * u, 0]), add(q, [0, 0.81 * v, 0]), 0.48 * u, 0.45 * v, 0xf1f4fb, 5, 26, false);
  }
  for (const b of westSnow) oval(...b, 0xf1f4fb, 11, 22);
  const winter = mesh();
  Object.assign(state, { winter });
}
