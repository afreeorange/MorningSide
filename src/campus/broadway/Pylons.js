export function setupPylons(state) {
  const {
    lathe,
    T,
    sweep,
    sin,
    cos,
    sides,
    rod,
    ledge,
    beadlet,
    shade,
    granite,
    block,
    frameAt,
    PI,
    curve,
    abs,
    sculpture,
    westSnow,
    world,
  } = state;
  function urn() {
    // Reversed lip, ribbed bowl, turning under the foot and ring handles.
    lathe(
      0,
      6.633,
      0,
      [
        [0, 0.381],
        [0.045, 0.391],
        [0.078, 0.33],
        [0.108, 0.312],
        [0.131, 0.312],
        [0.15, 0.254],
        [0.186, 0.245],
        [0.265, 0.161],
        [0.298, 0.16],
        [0.309, 0.19],
        [0.336, 0.182],
        [0.354, 0.221],
        [0.41, 0.235],
        [0.461, 0.306],
        [0.561, 0.355],
        [0.703, 0.362],
        [0.826, 0.364],
        [0.921, 0.389],
        [1.027, 0.459],
        [1.087, 0.544],
        [1.121, 0.594],
        [1.163, 0.616],
        [1.193, 0.604],
        [1.196, 0.548],
        [1.153, 0.513],
        [1.04, 0.385],
        [1.01, 0.002],
      ],
      0xd9cbbb,
      44,
      52,
    );
    for (let j = 0; j < 32; j++) {
      const a = (j * T) / 32;
      sweep(
        [
          [0.209, 6.986, 0.01],
          [0.268, 7.021, 0.022],
          [0.338, 7.098, 0.031],
          [0.365, 7.197, 0.033],
          [0.369, 7.311, 0.025],
          [0.368, 7.336, 0.007],
        ].map(([r, y, d]) => [r * sin(a), y, r * cos(a), d]),
        0xe1d6c8,
        6,
      );
      for (let s of sides)
        rod(
          [0.425 * sin(a), 7.604, 0.425 * cos(a)],
          [0.522 * sin(a + s * 0.079), 7.703, 0.522 * cos(a + s * 0.079)],
          0.014,
          ledge,
          5,
        );
    }
    for (let s of sides) {
      sweep(
        [
          [s * 0.342, 7.178, 0, 0.051],
          [s * 0.423, 7.234, 0, 0.046],
          [s * 0.487, 7.364, 0, 0.038],
          [s * 0.491, 7.465, 0, 0.036],
          [s * 0.453, 7.525, 0, 0.03],
          [s * 0.382, 7.462, 0, 0.035],
        ],
        0xd4c4b5,
        9,
      );
      beadlet(s * 0.401, 7.197, 0, 0.079, 0.099, 0.092, 0xc9baa6);
      for (let k of sides) beadlet(s * 0.464, 7.211, k * 0.042, 0.025, 0.024, 0.031, shade, 7, 4);
      beadlet(s * 0.47, 7.181, 0, 0.039, 0.048, 0.03, ledge, 7);
    }
  }
  function pylon(s) {
    const course = (a, b, w, d, c = granite, z = 0) => block(0, (a + b) * 0.5, z, w, b - a, d, c, 52);
    course(-0.089, 0.332, 1.632, 2.452, 0xbba595, 0.437);
    course(0.332, 0.38, 1.591, 2.411, ledge, 0.437);
    course(0.38, 0.526, 1.49, 2.324, granite, 0.437);
    course(0.523, 0.568, 1.392, 2.26, shade, 0.437);
    course(0.568, 0.602, 1.413, 2.262, ledge, 0.437);
    // Narrow dark mortar beds, raised arrises and a projecting pedestal.
    let base = 0.602;
    for (const top of [1.743, 2.766, 3.781, 4.798, 5.914]) {
      course(base, top, 1.274, 1.22, granite);
      course(top, top + 0.009, 1.268, 1.212, shade);
      for (let k of sides)
        for (let l of sides)
          block(k * 0.551, (top + base) / 2, l * 0.584, 0.185, top - base, 0.117, 0xd0af9c, 52);
      base = top + 0.009;
    }
    course(0.59, 0.716, 1.285, 1.118, 0xc4a793, 0.951);
    course(0.716, 1.693, 1.249, 1.087, granite, 0.951);
    course(1.693, 1.715, 1.282, 1.098, shade, 0.951);
    course(1.715, 1.906, 1.327, 1.16, ledge, 0.951);
    course(1.906, 2.065, 1.19, 1.073, 0xe2d8ce, 1.044);
    for (let i = -5; i <= 5; i++)
      for (const k of sides)
        rod([i * 0.129, 0.383, 1.628], [i * 0.129 + k * 0.044, 0.511, 1.593], 0.013, ledge);
    for (let [y, h, w, c] of [
      [5.93, 0.038, 1.365, shade],
      [5.981, 0.064, 1.435, ledge],
      [6.125, 0.226, 1.369, granite],
      [6.25, 0.03, 1.43, shade],
      [6.281, 0.041, 1.492, ledge],
      [6.329, 0.056, 1.51, granite],
      [6.41, 0.116, 1.69, shade],
      [6.497, 0.075, 1.796, ledge],
      [6.55, 0.043, 1.751, shade],
      [6.603, 0.066, 1.818, ledge],
    ]) {
      course(y - h / 2, y + h / 2, w, w, c);
    }
    for (let i = 0; i < 4; i++)
      frameAt(0, 0, (i * PI) / 2, () => {
        for (let j = -7; j <= 7; j++) block(j * 0.101, 6.358, 0.787, 0.058, 0.073, 0.116, 0xe7c9af, 52);
        for (let j = -1; j <= 1; j++) {
          for (let k of sides)
            curve(
              7,
              0.012,
              ledge,
              (t) => [0.505 * j + k * (0.132 * t), 6.087 + 0.078 * t + 0.021 * cos(PI * t * 2), 0.701],
              4,
            );
          for (let k = -2; k <= 2; k++)
            rod(
              [j * 0.505, 6.072, 0.697],
              [j * 0.505 + 0.037 * k, 6.201 - 0.013 * abs(k), 0.703],
              0.015,
              ledge,
              5,
            );
        }
      });
    urn();
    sculpture(s < 0);
    westSnow.push([...world(s * 8.57, 7.824, 0), 0.564, 0.064, 0.567]);
  }
  for (const s of sides) frameAt(s * 8.57, 0, 0, () => pylon(s));
}
