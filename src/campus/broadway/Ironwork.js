export function setupIronwork(state) {
  const {
    soot,
    curve,
    T,
    sin,
    cos,
    frameAt,
    cyl,
    gilt,
    PI,
    beadlet,
    block,
    granite,
    ridge,
    sides,
    rod,
    lathe,
    bulbs,
    world,
    tube,
  } = state;
  // Riveted openwork piers and two gate leaves folded back towards College Walk.
  function scroll(x, y, z, r, k, c = soot, width = 0.014, n = 12) {
    curve(
      n,
      width,
      c,
      (t) => {
        const q = r * (1 - 0.88 * t),
          a = T * t * 1.27;
        return [x + k * q * sin(a), y - q * cos(a), z];
      },
      4,
    );
  }
  function coronet(x, y, z, r) {
    frameAt(x, z, 0, () => {
      const ring = (h, a, b, c) => cyl(0, y + h * r, 0, a * r, 0.18 * r, c, 14, 26, b * r);
      ring(0.04, 0.735, 0.813, gilt);
      ring(0.19, 0.739, 0.824, 0xbf8835);
      ring(0.274, 0.859, 0.874, gilt);
      for (let i = 0; i < 6; i++)
        frameAt(0, 0, (T * i) / 6, () => {
          curve(8, r * 0.063, gilt, (t) => [
            0,
            y + r * (0.25 + 0.69 * sin(PI * 0.652 * t)),
            r * (0.824 + 0.16 * sin(PI * t) - 0.87 * t * t),
          ]);
          beadlet(0, y + r * 0.642, r * 0.785, 0.075 * r, 0.079 * r, 0.087 * r, gilt, 6, 4);
          beadlet(
            0,
            y + r * 0.165,
            r * 0.818,
            0.087 * r,
            0.069 * r,
            0.048 * r,
            i % 2 ? 0x943d31 : 0x364466,
            6,
            4,
          );
        });
      beadlet(0, y + 0.942 * r, 0, 0.161 * r, 0.161 * r, 0.161 * r, gilt, 8, 4);
      block(0, y + 1.225 * r, 0, 0.139 * r, 0.45 * r, 0.108 * r, gilt);
      block(0, y + 1.29 * r, 0, 0.395 * r, 0.114 * r, 0.114 * r, gilt);
    });
  }
  function lantern(s) {
    let x = 3.32 * s;
    frameAt(x, 0, 0, () => {
      block(0, 0.118, 0, 0.743, 0.247, 0.722, granite, 52);
      for (let h of [0.272, 0.382, 0.85, 1.2, 2.734, 3.173, 3.626, 3.701])
        block(0, h, 0, 0.611, 0.074, 0.611, soot);
      for (const h of [0.321, 1.137, 3.154, 3.751]) block(0, h, 0, 0.653, 0.039, 0.653, ridge);
      for (let j = 0; j < 4; j++)
        frameAt(0, 0, j * PI * 0.5, () => {
          for (let v of [-0.244, 0, 0.244]) block(v, 1.93, 0.245, 0.045, 3.493, 0.046, soot);
          for (let h of [0.613, 1.007, 1.477, 1.996, 2.523, 2.96, 3.413]) {
            for (let k of sides) {
              curve(
                10,
                0.014,
                soot,
                (t) => [k * (0.114 + 0.081 * cos(t * T)), h + 0.176 * sin(t * T), 0.246],
                4,
              );
              for (let v of sides) rod([k * 0.114, h + 0.177 * v, 0.246], [0, h, 0.257], 0.012, ridge, 4);
            }
            beadlet(0, h, 0.258, 0.041, 0.048, 0.031, ridge, 6, 4);
          }
          for (let k of sides) {
            scroll(0.193 * k, 3.887, 0, 0.108, k, soot, 0.018);
            curve(8, 0.021, soot, (t) => [k * (0.194 - 0.17 * t), 3.779 + 0.216 * t * t, 0]);
          }
        });
      lathe(
        0,
        0,
        0,
        [
          [3.713, 0.142],
          [3.829, 0.065],
          [3.881, 0.082],
          [3.924, 0.069],
          [4.01, 0.18],
          [4.066, 0.196],
          [4.126, 0.187],
          [4.165, 0.217],
        ],
        soot,
        12,
        26,
      );
      cyl(0, 4.376, 0, 0.16, 0.456, 0xffeabe, 8, 13, 0.241);
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4;
        rod([0.172 * sin(a), 4.112, 0.172 * cos(a)], [0.263 * sin(a), 4.637, 0.263 * cos(a)], 0.018, soot);
      }
      lathe(
        0,
        0,
        0,
        [
          [4.56, 0.269],
          [4.602, 0.308],
          [4.642, 0.278],
          [4.696, 0.178],
          [4.723, 0.119],
        ],
        soot,
        8,
        26,
      );
      coronet(0, 4.715, 0, 0.172);
      bulbs.push(world(x, 4.376, 0));
    });
  }
  function picket(x, y, z, b = 0) {
    block(x, (y + b) / 2, z, 0.038, y - b, 0.042, soot);
    for (let [h, w, a] of [
      [-0.247, 0.041, 0.123],
      [-0.157, 0.053, 0.041],
      [-0.068, 0.032, 0.084],
      [0.006, 0.058, 0.034],
      [0.061, 0.036, 0.069],
    ])
      cyl(x, y + h, z, w, a, ridge, 6, 26);
    cyl(x, y + 0.231, z, 0.048, 0.301, soot, 5, 26, 0.004);
    for (let k of sides)
      tube([x, y + 0.041, z], [x + 0.064 * k, y + 0.113, z], 0.024, 0.004, soot, 5, 26, false);
  }
  function crest(x) {
    frameAt(x, 0, 0, () => {
      block(0, 3.45, 0, 0.327, 0.473, 0.14, soot);
      for (let y of [3.261, 3.652, 3.705]) block(0, y, 0, 0.414, 0.039, 0.205, ridge);
      for (let s of sides) {
        for (let k of sides) scroll(0.079 * s, 3.381 + 0.135 * k, 0.083, 0.069, s, gilt, 0.009, 15);
        curve(9, 0.009, gilt, (t) => [s * 0.141 * sin(PI * t * 0.7), 3.301 + 0.099 * t * t, 0.084], 4);
        rod([0, 3.436, 0.082], [s * 0.025, 3.595, 0.082], 0.01, gilt);
      }
      cyl(0, 3.768, 0, 0.046, 0.121, soot, 7);
      coronet(0, 3.808, 0, 0.161);
    });
  }
  for (let s of sides) {
    lantern(s);
    frameAt(s * 3.32, -0.254, PI * 0.5 + 0.083 * s, () => {
      const h = (t) => 3.291 - 0.36 * sin(PI * t) + 0.346 * t ** 4;
      for (let j = 0; j < 18; j++) {
        let x = 0.154 + j * 0.166;
        picket(x, h(j / 17), 0, 0.077);
        if (j % 2 === 0)
          for (let y of [0.291, 0.821, 2.659])
            for (let k of sides) scroll(x + 0.084 * k, y, 0, 0.079, k, soot, 0.011, 10);
      }
      for (const y of [0.083, 0.168, 0.434, 0.677, 0.928, 2.535, 2.767])
        block(1.539, y, 0, 3.048, 0.051, 0.072, soot);
      for (let j of [0.049, 3.026]) block(j, h(j / 3) / 2, 0, 0.089, h(j / 3), 0.081, soot);
      for (let dh of [0, -0.181]) curve(18, 0.031, ridge, (t) => [0.051 + t * 2.96, h(t) + dh, 0]);
      curve(10, 0.021, gilt, (t) => [2.602 + 0.444 * t, h(t * 0.135 + 0.865) + 0.331 + 0.167 * t, 0]);
      coronet(3.028, 4.033, 0, 0.122);
    });
    for (let [a, b, n] of [
      [3.586, 7.945, 24],
      [9.15, s < 0 ? 16.29 : 10.59, s < 0 ? 38 : 8],
    ]) {
      const x = (a + b) * 0.5 * s;
      block(x, 0.132, 0, b - a, 0.269, 0.37, granite, 52);
      for (let j = 0; j < n; j++) picket(s * (a + ((b - a) * (j + 0.5)) / n), 3.059, 0, 0.238);
      for (let y of [0.292, 0.412, 2.771, 3.048]) block(x, y, 0, b - a, 0.056, 0.079, soot);
      for (let t of b - a < 2 ? [] : [a + 0.435, b - 0.478]) {
        block(s * t, 1.816, 0, 0.091, 3.161, 0.091, ridge);
        crest(s * t);
      }
    }
  }
}
