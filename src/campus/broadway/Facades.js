export function setupFacades(state) {
  const { sides, frameAt, block, soot, cos, PI, sin, face, panel, rod, beadlet, lathe } = state;
  // West returns of the two halls visible immediately behind the pylons.
  for (const s of sides)
    frameAt(s < 0 ? -25.67 : 19.48, 0, 0, () => {
      const foot = s < 0 ? 5.947 : 4.147,
        ash = 0xd7c9b1,
        arr = 0xc6b398,
        blue = 0x364455;
      for (const k of sides)
        for (let i = 0; i < 30; i++)
          block(k * 8.036, foot + 0.406 + i * 0.785, 0.024, 1.677, 0.761, 0.29, ash, 26);
      for (let [y, d, h] of [
        [0.16, 0.493, 0.262],
        [1.736, 0.417, 0.254],
        [2.014, 0.532, 0.129],
        [14.306, 0.416, 0.33],
        [14.656, 0.473, 0.144],
      ]) {
        block(0, foot + y, 0.128, 17.957, h, d, ash);
      }
      for (let x of [-4.67, 0, 4.67]) {
        if (s > 0) {
          for (let k of sides) {
            let p = x + k * 0.757;
            block(p, 2.278, 0.177, 1.185, 2.476, 0.179, arr);
            block(p, 2.248, 0.268, 0.953, 2.24, 0.069, blue);
            for (let i = -3; i <= 3; i++) block(p + 0.139 * i, 2.24, 0.33, 0.031, 2.227, 0.048, soot);
            for (let j = -4; j <= 4; j++) block(p, 2.24 + 0.223 * j, 0.341, 1.031, 0.027, 0.039, soot);
          }
          block(x, 1.091, 0.22, 2.957, 0.146, 0.426, ash);
        }
        const h = foot + 6.036;
        block(x, h - 1.764, 0.141, 2.447, 3.532, 0.137, blue, 3);
        for (let i = 0; i < 24; i++) {
          const p = (j, r, z = 0.201) => [x + r * cos((PI * j) / 24), h + r * sin((PI * j) / 24), z];
          face([x, h, 0.182], p(i, 1.273, 0.182), p(i + 1, 1.273, 0.182), null, blue, 26);
          for (let [a, b, z, c] of [
            [1.171, 1.266, 0.245, ash],
            [1.266, 1.341, 0.255, arr],
            [1.341, 1.603, 0.231, i % 2 ? ash : 0xd1c2ad],
            [1.595, 1.66, 0.282, ash],
          ]) {
            panel(p(i, a, z), p(i, b, z), p(i + 1, b, z), p(i + 1, a, z), c);
          }
          if (i % 4 === 0) rod(p(i, 0.019, 0.219), p(i, 1.236, 0.219), 0.035, ash);
          beadlet(...p(i, 1.477, 0.246), 0.057, 0.061, 0.026, 0xc9b69b, 6, 4);
        }
        for (let k of sides) {
          block(x + k * 1.42, h - 1.811, 0.132, 0.457, 3.613, 0.219, ash);
          block(x + k * 1.264, h - 1.811, 0.239, 0.122, 3.641, 0.158, arr);
          block(x + k * 1.417, h, 0.243, 0.53, 0.153, 0.311, ash);
        }
        block(x, h - 1.772, 0.247, 0.115, 3.598, 0.155, ash);
        for (let y of [h, h - 1.218, h - 2.693]) block(x, y, 0.252, 2.453, 0.118, 0.126, ash);
        for (let i = -5; i < 6; i++)
          lathe(
            x + i * 0.235,
            foot + 2.055,
            0.271,
            [
              [0, 0.093],
              [0.085, 0.053],
              [0.212, 0.088],
              [0.328, 0.051],
              [0.476, 0.092],
            ],
            ash,
            8,
            26,
          );
        block(x, foot + 2.566, 0.245, 2.73, 0.141, 0.379, ash);
        for (let y of [11.151, 16.491, 21.246]) {
          block(x, foot + y, 0.116, 1.967, 3.411, 0.235, ash);
          block(x, foot + y, 0.238, 1.583, 3.047, 0.056, blue, 3);
          block(x, foot + y, 0.29, 1.59, 0.117, 0.066, ash);
          block(x, foot + y - 1.647, 0.19, 2.195, 0.182, 0.361, arr);
        }
      }
    });
}
