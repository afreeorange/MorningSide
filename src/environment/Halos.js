export function setupHalos(state) {
  const { bulbs, point, rooms, wallLights, mesh } = state;
  for (let [x, y, z] of bulbs) {
    for (let [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [1, 1],
      [-1, 1],
      [-1, -1],
    ])
      point([x, y, z], [u, v, 0], [1, 0.55, 0.15], 17);
  }
  for (const [x, y, z, nx, nz, w, h, u] of rooms) {
    for (let [a, b] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [1, 1],
      [-1, 1],
      [-1, -1],
    ]) {
      let dx = a * (w * 0.64 + 1.04);
      point([x + nz * dx, y + b * (h * 0.64 + 1.04), z - nx * dx], [a, b, 1 + u], [1, 0.64, 0.21], 17);
    }
  }
  for (const [x, y, z, k] of wallLights)
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [1, 1],
      [-1, 1],
      [-1, -1],
    ])
      point([x, y, z], [u, v, -k], [1, 0.55, 0.15], 17);
  const halos = mesh();
  Object.assign(state, { halos });
}
