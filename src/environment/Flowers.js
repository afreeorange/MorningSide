export function setupFlowers(state) {
  const { flowerbeds, rand, tube, oval, pick, sides, westFlowers, mesh } = state;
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
        z = rand(56.2, 112.8);
      oval(x, -3.56, z, 0.094, 0.062, 0.094, pick([0xffcd52, 0xfff7df, 0xfff7df]), 5, 18, 3);
    }

  for (const b of westFlowers) oval(...b, 5, 18, 3);
  const flowers = mesh();
  Object.assign(state, { flowers });
}
