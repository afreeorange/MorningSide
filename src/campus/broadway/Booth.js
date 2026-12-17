export function setupBooth(state) {
  const { frameAt, block, soot, ridge, face, rod, iv, sides } = state;
  // Chamfered window bay, standing seams, raised lower panels and a faceted cap.
  frameAt(-3.505, 1.134, 0, () => {
    const a = 0.799,
      b = 0.748,
      r = 0.23;
    const edge = [
      [-a + r, b],
      [a - r, b],
      [a, b - r],
      [a, -b + r],
      [a - r, -b],
      [-a + r, -b],
      [-a, -b + r],
      [-a, b - r],
    ];
    for (let i = 0; i < 8; i++) {
      const [x, z] = edge[i],
        [u, v] = edge[(i + 1) % 8],
        w = Math.hypot(u - x, v - z);
      frameAt((x + u) / 2, (z + v) / 2, Math.atan2(z - v, u - x), () => {
        block(0, 0.553, 0, w, 1.093, 0.089, soot);
        block(0, 1.612, 0, w, 1.117, 0.041, 0x39444a, 56);
        block(-w * 0.5, 1.643, 0.011, 0.063, 1.262, 0.072, soot);
        for (let j of [0.046, 0.164, 1.001, 1.096, 2.153, 2.27, 2.354])
          block(0, j, 0.019, w + 0.061, j === 2.27 ? 0.157 : 0.067, 0.152, ridge);
        for (let k = 0; k < (w > 0.5 ? 3 : 1); k++) {
          let d = w > 0.5 ? w / 3 : w;
          block(w > 0.5 ? (k - 1) * d : 0, 0.567, 0.052, d - 0.056, 0.735, 0.037, ridge);
          block(w > 0.5 ? (k - 1) * d : 0, 0.567, 0.074, d - 0.117, 0.67, 0.021, soot);
        }
      });
      const p = [x * 1.173, 2.365, z * 1.173],
        q = [u * 1.173, 2.365, v * 1.173],
        tip = [0, 2.675, 0];
      face(p, q, tip, null, 0x36383f, 26);
      rod(p, tip, 0.016, ridge);
      rod(p, q, 0.027, soot);
    }
    block(0, 2.314, 0, 1.582, 0.151, 1.481, soot);
    block(-0.22, 1.307, 0.781, 0.225, 0.344, 0.022, 0x7695ae);
    block(-0.22, 1.32, 0.798, 0.191, 0.243, 0.011, iv);
    for (let j = 0; j < 5; j++) block(-0.22, 1.416 - 0.029 * j, 0.806, 0.127, 0.008, 0.005, 0x646c77);
    block(0.104, 2.043, 0.779, 0.35, 0.032, 0.028, iv, 13);
    for (let k of sides) block(k * 0.286, 1.618, 0.781, 0.023, 1.046, 0.013, 0x303940);
  });
}
