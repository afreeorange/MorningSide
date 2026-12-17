export function setupProps(state) {
  const { stitch, people, mesh, cushion, box, sides, tube, cyl, face, oval, sin, cos, PI } = state;
  // Special groups have reserved pose slots and separate activity clocks.
  const castSpec = [11, 3, 0, 6, 12, 0, 5, 6, 0, 11, 11, 4, 11, 11, 1, 3, 2, 0],
    performers = [];
  for (let i = 0; i < castSpec.length; i++)
    stitch(0, 0, 0, 1, i >= 14 && i < 17, 0, 0, castSpec[i], i >= 14 ? 'blanket' : null);
  performers.push(...people.splice(200));
  const cast = mesh();
  function cafeCart() {
    const green = 0x215453,
      cream = 0xffe4af,
      brass = 0xd09649;
    state.off = [18.2, -3.77, 26.93];
    cushion(0, 0.678, 0, 2.23, 0.936, 0.948, green, 26, 0.063);
    for (let j = -9; j <= 9; j++) box(j * 0.114, 0.69, 0.477, 0.018, 0.755, 0.025, 0x33706a);
    for (const k of sides) {
      for (let j of sides) {
        tube([k * 0.831, 0.274, j * 0.417], [k * 0.831, 0.274, j * 0.563], 0.254, 0.254, 0x293233, 18);
        tube([k * 0.831, 0.274, j * 0.563], [k * 0.831, 0.274, j * 0.58], 0.171, 0.171, brass, 14);
        tube([k * 0.831, 0.274, j * 0.58], [k * 0.831, 0.274, j * 0.597], 0.115, 0.115, green, 12);
      }
      cyl(k * 0.98, 1.895, -0.314, 0.031, 1.71, brass);
    }
    for (const y of [0.374, 1.035]) box(0, y, 0.48, 2.28, 0.036, 0.047, brass);
    cushion(0, 1.154, 0, 2.39, 0.097, 1.118, 0xd69566, 26, 0.026);
    for (let j = 0; j < 15; j++) {
      const x = (j - 7) * 0.189,
        c = j % 2 ? cream : 0x278079;
      for (let k of sides)
        face(
          [x - 0.095, 2.773, 0],
          [x - 0.095, 2.528, 0.798 * k],
          [x + 0.096, 2.528, 0.798 * k],
          [x + 0.096, 2.773, 0],
          c,
          26,
          [0, 0.95, k * 0.3],
        );
      box(x, 2.465, 0.781, 0.19, 0.139, 0.049, c);
      oval(x, 2.401, 0.781, 0.095, 0.073, 0.026, c, 8);
      box(x, 2.499, -0.781, 0.19, 0.11, 0.049, c);
    }
    cushion(0.51, 1.475, -0.099, 0.796, 0.53, 0.521, 0xb4513d, 26, 0.041);
    for (let j = -1; j <= 1; j++) {
      cyl(0.55 + j * 0.195, 1.822, -0.15, 0.067, 0.155, cream, 12, 26, 0.089);
      cyl(-0.82 + j * 0.195, 1.301, 0.14, 0.072, 0.182, cream, 10, 26, 0.09);
      cyl(-0.82 + j * 0.195, 1.32, 0.14, 0.083, 0.058, green, 10);
    }
    for (let j = 0; j < 5; j++) box(0.51, 1.345 + j * 0.048, 0.17, 0.633, 0.019, 0.01, 0xf5b589);
    box(0, 0.706, 0.509, 1.033, 0.565, 0.049, cream);
    cyl(0.021, 0.733, 0.585, 0.115, 0.207, green, 14, 26, 0.157);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 5; i++) {
        const at = (t) => [j * 0.095 - 0.042 + 0.021 * sin(t * 1.2), 0.863 + 0.025 * t, 0.563];
        tube(at(i), at(i + 1), 0.011, 0.01, green, 5);
      }
    for (let x of [-1.27, 1.27]) oval(x, 2.377, 0.806, 0.061, 0.084, 0.062, 0xffc678, 9, 13);
    state.off = [0, 0, 0];
  }
  cafeCart();
  const cartMesh = mesh();
  for (const [x, z] of [[16, 64]]) {
    box(x, -3.688, z, 3.99, 0.052, 2.91, 0xfef0cf, 45);
    for (let k = -15; k <= 15; k++)
      for (const s of sides) box(x + k * 0.125, -3.665, z + 1.49 * s, 0.043, 0.03, 0.124, 0xf6d9a7);
    cushion(x - 0.176, -3.427, z - 0.65, 0.612, 0.438, 0.49, 0xbe763d, 18, 0.035);
    for (let j = -3; j <= 3; j++)
      box(x - 0.176 + 0.079 * j, -3.436, z - 0.397, 0.013, 0.395, 0.013, 0x814723);
    for (let j = 0; j < 12; j++) {
      const curve = (i) => [
        x - 0.176 + 0.216 * cos((i * PI) / 12),
        -3.22 + 0.274 * sin((i * PI) / 12),
        z - 0.65,
      ];
      tube(curve(j), curve(j + 1), 0.024, 0.024, 0x99522c, 6);
    }
    cyl(16.06, -3.65, 64.38, 0.256, 0.039, 0xfff5dd, 18);
    for (let j = -1; j <= 1; j++)
      oval(
        16.03 + j * 0.139,
        -3.556,
        64.36 + 0.087 * cos(j * 3),
        0.081,
        0.098,
        0.083,
        j ? 0xb13432 : 0x8cad34,
        8,
        18,
      );
    cyl(16.431, -3.44, 64, 0.096, 0.426, 0x226064, 14);
    cyl(16.431, -3.18, 64, 0.082, 0.1, 0xc6d2da);
  }
  const blanket = mesh(),
    hiddenSeats = new Set();
  Object.assign(state, { performers, cast, cartMesh, blanket, hiddenSeats });
}
