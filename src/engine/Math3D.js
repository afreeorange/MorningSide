export function setupMath3D(state) {
  function rand(a = 0, b = 1) {
    state.seed = (Math.imul(1664525, state.seed) + 1013904223) >>> 0;
    return a + ((b - a) * state.seed) / 4294967296;
  }
  const pick = (a) => a[Math.floor(rand(0, a.length))],
    add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul = (a, t) => [a[0] * t, a[1] * t, a[2] * t],
    cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    unit = (a) => mul(a, 1 / (Math.hypot(...a) || 1)),
    up = [0, 1, 0];
  function color(c, t = 1) {
    return mul(typeof c === 'number' ? [(c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255] : c, t);
  }
  Object.assign(state, { rand, pick, add, sub, mul, cross, unit, up, color });
}
