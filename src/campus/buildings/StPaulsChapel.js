import chapelLetters from '../../assets/lettering/chapel.json';
export function setupStPaulsChapel(state) {
  const {
    PI,
    block,
    tube,
    cos,
    sin,
    panel,
    color,
    sides,
    point,
    arch,
    T,
    unit,
    brace,
    rod,
    mould,
    limestone,
    frameAt,
    oval,
    deep,
    lathe,
    cyl,
    bulbs,
    abs,
    crowns,
  } = state;
  // St. Paul's Chapel. The west portico faces Low, with the apse at the east end.
  state.off = [65.5, 2.178, -41.68];
  state.turn = -PI / 2;
  {
    const clay = 0x934835,
      burnt = 0x763b30,
      russet = 0xa65b43,
      edge = 0x663229,
      green = 0x506e48,
      ivory = 0xeddabe,
      trav = 0xd9bfa0,
      dust = 0xba987c,
      shadow = 0x332b29,
      gilt = 0xc79c5c,
      jet = 0x3b3a35;
    const wall = (x, y, z, w, h, d, c = clay) => block(x, y, z, w, h, d, c, 48);
    const disc = (x, y, z, r, c, n = 24) => tube([x, y, z - 0.045], [x, y, z], r, r, c, n, 26);
    function band(x, y, z, r, R, c, steps = 24, start = 0, end = PI, depth = 0.055) {
      for (let i = 0; i < steps; i++) {
        const p = (j, r, d = 0) => [
          x + r * cos(start + ((end - start) * j) / steps),
          y + r * sin(start + ((end - start) * j) / steps),
          z - d,
        ];
        panel(p(i, r), p(i, R), p(i + 1, R), p(i + 1, r), c, [0, 0, 1]);
        if (depth > 0)
          for (let q of [r, R]) {
            const a = start + ((end - start) * (i + 0.5)) / steps,
              s = q === r ? -1 : 1;
            panel(p(i, q), p(i + 1, q), p(i + 1, q, depth), p(i, q, depth), color(c, 0.9), [
              s * cos(a),
              s * sin(a),
              0,
            ]);
          }
      }
    }
    function crucifix(x, y, z, h, c) {
      block(x, y + h * 0.5, z, h * 0.155, h, h * 0.175, c);
      block(x, y + h * 0.63, z, h * 0.723, h * 0.164, h * 0.175, c);
      block(x, y + 0.057 * h, z, 0.343 * h, 0.112 * h, 0.297 * h, c);
      for (const s of sides) block(x + s * h * 0.353, y + h * 0.63, z, h * 0.062, h * 0.227, h * 0.21, c);
      block(x, y + 0.976 * h, z, h * 0.21, h * 0.057, h * 0.21, c);
    }
    function uvFace(pts, uv, normal, material, tint = 0) {
      for (const j of pts.length === 3 ? [0, 1, 2] : [0, 1, 2, 2, 3, 0])
        point(pts[j], normal, [uv[j][0], uv[j][1], tint], material);
    }
    function tiles(a, b, c, d, n, w, h) {
      uvFace(
        [a, b, c, d],
        [
          [0, 0],
          [w, 0],
          [w, h],
          [0, h],
        ],
        n,
        50,
      );
    }
    function arch(x, y, z, r, h, col, glass = false) {
      // Spring line at y. The round head and lower panes share a single lead pattern.
      const at = (u, v) => [x + u, y + v, z],
        uv = (p) => [0.5 + (p[0] - x) / (r * 2), (p[1] - y + h) / (r + h)];
      const part = (...p) =>
        glass
          ? uvFace(p, p.map(uv), [0, 0, 1], 51, x + z)
          : panel(p[0], p[1], p[2], p[3] || null, col, [0, 0, 1]);
      if (h > 0) part(at(-r, -h), at(r, -h), at(r, 0), at(-r, 0));
      const q = (i) => at(r * cos((i * PI) / 16), r * sin((i * PI) / 16));
      for (let i = 0; i < 16; i++) part(at(0, 0), q(i), q(i + 1));
    }
    function mosaic(x, y, z, s) {
      const d = (x0, y0, a, c) =>
        panel([x0 - a, y0, z], [x0, y0 - a, z], [x0 + a, y0, z], [x0, y0 + a, z], c, [0, 0, 1]);
      disc(x, y, z - 0.01, 0.353 * s, shadow, 16);
      for (let k = 0; k < 12; k++) {
        const a = (k * T) / 12;
        d(x + cos(a) * 0.3 * s, y + sin(a) * 0.3 * s, 0.052 * s, k % 2 ? gilt : ivory);
      }
      block(x, y, z, 0.093 * s, 0.508 * s, 0.039, ivory);
      block(x, y, z, 0.489 * s, 0.092 * s, 0.039, ivory);
      for (const k of sides) {
        d(x + k * 0.688 * s, y, 0.208 * s, gilt);
        for (let j of sides) d(x + k * 0.489 * s, y + 0.25 * s * j, 0.069 * s, 0x758576);
      }
    }
    function frieze(w, y, z, count) {
      block(0, y, z, w, 1.104, 0.132, burnt, 48);
      for (const k of sides) {
        block(0, y + k * 0.584, z + 0.041, w + 0.064, 0.135, 0.186, ivory);
        block(0, y + k * 0.689, z + 0.011, w + 0.117, 0.059, 0.232, trav);
        block(k * (w * 0.5 - 0.106), y, z + 0.069, 0.206, 1.072, 0.128, trav);
      }
      for (let j = 0; j < count; j++)
        mosaic(
          ((j - (count - 1) * 0.5) * (w - 0.34)) / count,
          y,
          z + 0.113,
          Math.min(1.27, (w - 0.34) / (1.87 * count)),
        );
    }
    function pediment(w, y, z, h, back) {
      const r = w * 0.5;
      panel([-r, y, z], [r, y, z], [0, y + h, z], null, clay, [0, 0, 1], 48);
      for (const s of sides) {
        const x = s * (r + 0.326);
        tiles(
          [x, y + 0.153, z + 0.362],
          [0, y + h + 0.297, z + 0.362],
          [0, y + h + 0.297, back],
          [x, y + 0.153, back],
          unit([h * s, r, 0]),
          (z - back) * 5,
          r * 3.45,
        );
        for (const [v, size, col] of [
          [-0.21, 0.108, dust],
          [-0.048, 0.233, trav],
          [0.117, 0.114, ivory],
          [0.208, 0.077, green],
        ])
          brace(x, y + v, 0, y + h + v + 0.138, z + 0.179, size, 0.465, col);
        rod([x, y + 0.148, z + 0.393], [0, y + h + 0.275, z + 0.393], 0.055, green);
      }
      rod([0, y + h + 0.34, back], [0, y + h + 0.34, z + 0.327], 0.112, green, 8);
    }
    // The four arms of the church step out from a central square.
    wall(0, 7.79, 0, 16.32, 15.58, 16.32);
    mould(16.32, 16.32, 0, [
      [0.335, 0.666, 0.095, limestone],
      [9.36, 0.193, 0.188, ivory],
      [10.76, 0.138, 0.125, ivory],
      [15.44, 0.192, 0.159, dust],
      [15.59, 0.215, 0.27, trav],
    ]);
    for (let i = 0; i < 4; i++)
      frameAt(0, 0, (i * PI) / 2, () => {
        tiles(
          [-8.54, 15.706, 8.54],
          [8.54, 15.706, 8.54],
          [6.675, 17.052, 6.675],
          [-6.675, 17.052, 6.675],
          unit([0, 1.865, 1.346]),
          76,
          6,
        );
        rod([8.54, 15.79, 8.54], [6.675, 17.137, 6.675], 0.093, green);
        block(8.039, 7.946, 8.039, 0.53, 15.44, 0.53, russet, 48);
        for (let j of [9.3, 10.776, 15.51]) block(8.041, j, 8.041, 0.738, 0.17, 0.738, ivory);
        for (let k of sides) frameAt(k * 6.411, 8.221, 0, () => frieze(2.947, 10.05, 0, 1));
      });

    // West gable, marble wreath and relief over the narthex.
    wall(0, 8.236, 9.419, 10.424, 16.472, 4.506);
    pediment(10.51, 16.414, 11.724, 2.319, 5.24);
    crucifix(0, 19.045, 11.778, 1.174, ivory);
    const cy = 15.742;
    for (const k of sides) {
      block(k * 3.619, 14.105, 11.776, 2.28, 0.205, 0.135, trav);
      block(k * 4.321, 15.33, 11.776, 0.218, 2.67, 0.135, trav);
      brace(k * 4.329, 16.57, k * 2.413, 17.424, 11.768, 0.213, 0.151, ivory);
      band(0, cy, 11.853, 2.357, 2.554, ivory, 16, k > 0 ? -0.736 : PI - 0.736, k > 0 ? 0.736 : PI + 0.736);
    }
    disc(0, cy, 11.832, 2.294, edge, 48);
    disc(0, cy, 11.883, 2.07, dust, 48);
    disc(0, cy, 11.93, 1.863, 0xe1c7a8, 48);
    band(0, cy, 11.974, 1.774, 1.856, ivory, 48, 0, T);
    for (let j = 0; j < 54; j++) {
      const a = (j * T) / 54;
      oval(2.073 * cos(a), cy + 2.073 * sin(a), 11.987, 0.115, 0.123, 0.102, j % 2 ? ivory : trav, 6, 26, 4);
    }
    for (let j = 0; j < 8; j++) {
      const a = (j * T) / 8;
      const x = 1.101 * cos(a),
        y = cy + 1.101 * sin(a);
      band(x, y, 11.991, 0.266, 0.344, trav, 12, 0, T);
      disc(x, y, 11.966, 0.218, 0xd2b896, 12);
    }
    band(0, cy, 12.014, 0.588, 0.726, ivory, 24, 0, T);
    crucifix(0, cy - 0.511, 12.017, 1.052, trav);
    // Three deeply recessed doorways under the loggia.
    for (let i = -1; i <= 1; i++) {
      const x = 3.202 * i,
        w = i ? 1.71 : 2.47,
        h = i ? 3.264 : 5.081;
      block(x, 1.126 + h * 0.5, 11.755, w + 0.44, h + 0.288, 0.171, dust);
      block(x, 1.111 + h * 0.5, 11.909, w, h, 0.184, shadow);
      for (let k of sides)
        for (let j = 0; j < 3; j++) {
          let Y = 1.12 + (h * (j + 0.5)) / 3;
          block(x + k * w * 0.238, Y, 12.011, w * 0.407, h * 0.282, 0.06, 0x4e3730);
          block(x + k * w * 0.238, Y, 12.055, w * 0.345, h * 0.226, 0.056, 0x342c29);
        }
      block(x, 1.309 + h, 11.95, w + 0.667, 0.218, 0.522, ivory);
      block(x, 1.549 + h, 11.89, w + 0.323, 0.263, 0.335, limestone);
      for (const k of sides) rod([x + k * 0.097, 2.041, 12.089], [x + k * 0.097, 2.646, 12.089], 0.034, gilt);
    }
    block(0, 0.529, 14.279, 17.75, 1.077, 5.609, limestone, 2);
    block(0, 1.062, 14.29, 17.88, 0.106, 5.652, 0xe8d7be, 1);
    for (const k of sides) {
      frameAt(k * 6.704, 14.159, 0, () => {
        wall(0, 5.158, 0, 4.217, 9.977, 5.023);
        block(0, 0.47, 0, 4.322, 0.884, 5.174, limestone, 2);
        for (let x of [-1.903, 1.903]) wall(x, 5.12, 2.562, 0.41, 8.686, 0.171, russet);
        for (let dx of [-1.54, 1.54]) block(dx, 5.134, 2.52, 0.07, 8.17, 0.056, edge);
        arch(0, 3.715, 2.565, 0.728, 2.607, edge);
        band(0, 3.715, 2.698, 0.699, 1.013, russet, 24, 0, PI, 0.164);
        band(0, 3.715, 2.724, 0.701, 0.781, deep, 24);
        for (const s of sides) wall(0.865 * s, 2.377, 2.583, 0.289, 2.683, 0.215);
        frieze(4.274, 10.057, 2.598, 1);
      });
      frameAt(k * 8.818, 12.68, (k * PI) / 2, () => {
        wall(0, 4.83, -0.478, 7.99, 9.548, 0.932);
        block(0, 0.352, 0, 8.073, 0.702, 0.192, limestone);
        for (const y of [3.376, 7.237]) {
          arch(-1.378, y, 0.029, 0.311, 1.533, shadow);
          band(-1.378, y, 0.11, 0.304, 0.447, russet, 13);
          block(-1.378, y - 1.559, 0.079, 0.777, 0.129, 0.218, trav);
        }
        for (let x of [-3.723, 0.732, 3.783]) wall(x, 5, 0.048, 0.296, 8.822, 0.152);
        frieze(7.943, 10.057, 0.062, 4);
      });
    }
    for (const x of [-4.938, -1.646, 1.646, 4.938]) {
      const z = 16.243;
      lathe(
        x,
        0,
        z,
        [
          [1.071, 0.713],
          [1.238, 0.713],
          [1.293, 0.653],
          [1.366, 0.659],
          [1.456, 0.583],
          [1.547, 0.527],
        ],
        trav,
        28,
        26,
      );
      cyl(x, 5.258, z, 0.569, 7.533, 0xe8d7be, 36, 26, 0.478);
      lathe(
        x,
        0,
        z,
        [
          [8.917, 0.492],
          [9.023, 0.544],
          [9.092, 0.495],
          [9.166, 0.563],
          [9.369, 0.653],
          [9.491, 0.673],
        ],
        trav,
        32,
        26,
      );
      block(x, 9.498, z, 1.438, 0.189, 1.419, ivory);
      for (let s of sides)
        for (let p of sides) oval(x + s * 0.501, 9.322, z + p * 0.512, 0.158, 0.144, 0.148, ivory, 9, 26);
    }
    frameAt(0, 13.891, 0, () => {
      mould(17.812, 5.776, 0, [
        [9.488, 0.202, 0, trav],
        [10.006, 1.002, -0.116, clay],
        [10.659, 0.126, 0.037, ivory],
        [10.835, 0.267, 0.124, trav],
        [11.052, 0.235, 0.273, dust],
        [11.226, 0.147, 0.375, limestone],
        [11.405, 0.237, 0.14, trav],
        [11.543, 0.098, 0.222, ivory],
      ]);
    });
    for (let k of sides) frameAt(6.79 * k, 16.857, 0, () => frieze(4.129, 10.11, 0, 1));
    block(0, 10.089, 16.956, 10.046, 1.181, 0.437, ivory);
    for (const k of sides) block(0, 10.094 + k * 0.609, 16.963, 10.269, 0.096, 0.496, trav);
    // Trajan letters inset into the stone lintel.
    const outlines = chapelLetters,
      phrase = 'PRO · ECCLESIA · DEI',
      alphabet = 'PROECLSIAD';
    const widths = [0.6, 0.66, 0.78, 0.643, 0.716, 0.62, 0.521, 0.292, 0.73, 0.742];
    const step = (c) => (c === ' ' ? 0.248 : c === '·' ? 0.187 : widths[alphabet.indexOf(c)] + 0.097);
    let pen = -[...phrase].reduce((a, c) => a + step(c), 0) * 0.369;
    for (const ch of phrase) {
      const w = step(ch) * 0.738;
      if (ch === '·') disc(pen + 0.058, 10.092, 17.201, 0.04, edge, 8);
      else if (ch !== ' ') {
        const glyph = outlines[alphabet.indexOf(ch)];
        const at = (u, v) => [pen + 0.000715 * u, 9.818 + 0.000747 * v, 17.189];
        for (let j = 0; j < glyph.length; j += 6) {
          const [a, b, l, r, R, L] = glyph.slice(j, j + 6);
          panel(at(l, a), at(r, a), at(R, b), at(L, b), 0x704633, [0, 0, 1]);
        }
      }
      pen += w;
    }
    function rail(w, n) {
      block(0, 12.852, 0, w, 0.179, 0.396, trav);
      block(0, 12.975, 0, w + 0.102, 0.075, 0.466, ivory);
      for (let i = 0; i <= n; i++) {
        const x = ((i - n * 0.5) * (w - 0.65)) / n;
        block(x, 12.166, 0, 0.671, 1.224, 0.383, ivory);
        if (i < n)
          for (let j = 1; j <= 6; j++) {
            const X = x + 0.272 + (j * ((w - 0.65) / n - 0.544)) / 7;
            lathe(
              X,
              11.526,
              0,
              [
                [0, 0.158],
                [0.161, 0.139],
                [0.214, 0.081],
                [0.413, 0.146],
                [0.531, 0.119],
                [0.886, 0.074],
                [1.088, 0.141],
                [1.204, 0.139],
              ],
              trav,
              8,
              26,
            );
          }
      }
    }
    frameAt(0, 16.859, 0, () => rail(17.831, 6));
    for (let s of sides) frameAt(s * 8.738, 14.004, (s * PI) / 2, () => rail(5.646, 2));
    // Six pale treads and the pair of globe standards.
    for (let i = 0; i < 6; i++) {
      const y = (1.107 * (6 - i)) / 6;
      block(0, y / 2, 17.34 + i * 0.436, 11.669, y, 0.459, 0xd4c4ac, 1);
      block(0, y - 0.035, 17.552 + i * 0.436, 11.678, 0.071, 0.057, ivory);
    }
    for (let k of sides) {
      for (let j = 0; j < 3; j++)
        block(
          k * 6.136,
          (1.182 - 0.315 * j) / 2,
          17.515 + 0.898 * j,
          0.899,
          1.182 - 0.315 * j,
          0.921,
          trav,
          2,
        );
      const x = k * 6.11,
        z = 17.324;
      lathe(
        x,
        1.174,
        z,
        [
          [0, 0.383],
          [0.245, 0.341],
          [0.373, 0.227],
          [0.916, 0.198],
          [0.982, 0.266],
          [1.147, 0.14],
          [2.231, 0.112],
          [2.419, 0.182],
          [2.639, 0.118],
          [2.794, 0.148],
        ],
        0x39665a,
        12,
        26,
      );
      for (let j = -1; j <= 1; j++) {
        const h = j ? 4.146 : 4.443;
        rod([x, 3.719, z], [x + j * 0.278, h, z], 0.041, 0x39665a);
        oval(x + j * 0.278, h, z, 0.171, 0.212, 0.171, 0xffefc9, 10, 13);
      }
      bulbs.push([state.off[0] - z, state.off[1] + 4.262, state.off[2] + x]);
      block(k * 7.79, 0.127, 18.294, 2.267, 0.258, 3.089, 0x435c30, 8);
      block(k * 7.872, 0.497, 19.453, 2.154, 0.847, 0.652, 0x425b29, 33);
      for (let i = 0; i < 7; i++)
        oval(k * (6.99 + i * 0.304), 0.879, 19.465, 0.275, 0.222, 0.378, 0x577340, 7, 33, 4);
    }

    // The axial brick walk meets the broad stone landing between the hedges.
    block(0, 0.045, 20.397, 17.72, 0.115, 1.305, limestone, 1);
    block(0, 0.037, 25.15, 7.76, 0.115, 8.28, 0xa35e49, 41);
    for (const s of sides) {
      block(s * 3.945, 0.039, 25.15, 0.156, 0.119, 8.28, trav);
      block(s * 4.672, 0.425, 24.606, 0.812, 0.782, 6.44, 0x405828, 33);
      block(s * 6.935, 0.425, 21.825, 3.91, 0.782, 0.883, 0x405828, 33);
    }

    // Transepts. Recessed fanlights above the three lights and marble spandrels.
    for (const s of sides)
      frameAt(0, 0, (s * PI) / 2, () => {
        const z = 10.43;
        wall(0, 8.05, 9.207, 9.6, 16.1, 2.446);
        frameAt(0, 9.207, 0, () =>
          mould(9.6, 2.446, 0, [
            [0.33, 0.644, 0.123, limestone],
            [15.974, 0.183, 0.126, trav],
          ]),
        );
        pediment(9.6, 16.07, z, 2.248, 5.55);
        for (const k of sides) {
          wall(k * 4.534, 7.945, z, 0.569, 15.23, 0.22, russet);
          frameAt(k * 4.174, z + 0.118, 0, () => frieze(1.175, 10.05, 0, 1));
          frameAt(k * 4.803, 9.23, (k * PI) / 2, () => frieze(2.319, 10.05, 0, 1));
          const x = k * 6.31;
          block(x, 1.656, 8.236, 1.353, 2.931, 0.102, jet);
          for (let j of sides) block(x + j * 0.746, 1.634, 8.339, 0.17, 2.902, 0.296, trav);
          arch(x, 3.061, 8.301, 0.733, 0, trav);
          band(x, 3.061, 8.539, 0.663, 0.924, ivory, 16, 0, PI, 0.385);
          block(x, 3.026, 8.424, 1.93, 0.154, 0.471, ivory);
          block(x, 0.141, 8.61, 2.139, 0.285, 0.91, limestone, 1);
        }
        arch(0, 10.659, z + 0.025, 3.237, 5.888, shadow);
        arch(0, 10.659, z + 0.045, 2.591, 5.317, null, true);
        for (let [r, R, d, c] of [
          [2.53, 2.687, 0.235, trav],
          [2.69, 3.057, 0.168, burnt],
          [3.08, 3.532, 0.334, ivory],
          [3.526, 3.64, 0.419, dust],
        ]) {
          band(0, 10.659, z + d, r, R, c, 32, 0, PI, d);
        }
        for (let j = 1; j < 18; j++) {
          const a = (j * PI) / 18;
          rod(
            [3.08 * cos(a), 10.659 + 3.08 * sin(a), z + 0.339],
            [3.54 * cos(a), 10.659 + 3.54 * sin(a), z + 0.339],
            0.012,
            dust,
            4,
          );
        }
        block(0, 10.646, z + 0.177, 5.502, 0.202, 0.31, ivory);
        for (let i = 1; i < 12; i++) {
          let a = (i * PI) / 12;
          rod(
            [1.42 * cos(a), 10.65 + 1.42 * sin(a), z + 0.129],
            [2.58 * cos(a), 10.65 + 2.58 * sin(a), z + 0.129],
            i % 2 ? 0.028 : 0.063,
            i % 2 ? jet : trav,
          );
        }
        band(0, 10.659, z + 0.16, 1.36, 1.504, ivory);
        band(0, 10.659, z + 0.155, 0.939, 1.066, trav);
        for (const k of sides) {
          for (const x of [0.857, 2.605]) {
            cyl(x * k, 7.977, z + 0.212, 0.127, 5.203, trav, 10, 26);
            for (let y of [5.425, 10.462]) block(x * k, y, z + 0.199, 0.411, 0.252, 0.39, ivory);
          }
          block(3.025 * k, 7.984, z + 0.169, 0.664, 5.431, 0.234, clay, 48);
          block(3.39 * k, 7.978, z + 0.239, 0.256, 5.45, 0.32, ivory);
          block(3.328 * k, 10.625, z + 0.239, 0.755, 0.248, 0.462, ivory);
          for (let j of [1.52, 4.13]) block(k * j, 2.89, z + 0.116, 0.24, 4.547, 0.196, trav);
          block(2.82 * k, 2.951, z + 0.038, 2.24, 3.57, 0.063, russet, 48);
        }
        for (let bay = -1; bay <= 1; bay++)
          for (let j of sides) {
            block(1.712 * bay + 0.237 * j, 7.986, z + 0.094, 0.037, 5.112, 0.064, jet);
            block(1.712 * bay + 0.649 * j, 7.986, z + 0.103, 0.064, 5.112, 0.067, dust);
          }
        for (const y of [6.473, 7.793, 9.111]) block(0, y, z + 0.091, 5.161, 0.047, 0.046, jet);
        block(0, 5.144, z + 0.218, 7.29, 0.327, 0.467, ivory);
        block(0, 4.863, z + 0.119, 7.08, 0.209, 0.251, dust);
        block(0, 2.399, z + 0.073, 2.188, 3.601, 0.119, jet);
        for (let k of sides) block(k * 1.148, 2.422, z + 0.222, 0.212, 3.897, 0.315, trav);
        block(0, 4.321, z + 0.213, 2.663, 0.297, 0.398, ivory);
        for (let i = 0; i < 3; i++)
          block(0, 0.1 * (3 - i), z + 0.284 + i * 0.392, 3.52, 0.2 * (3 - i), 0.411, limestone, 1);
      });

    // Eastern choir and the half-round apse.
    frameAt(0, 0, PI, () => {
      wall(0, 7.547, 11.372, 10.194, 15.094, 6.574);
      frameAt(0, 11.372, 0, () =>
        mould(10.194, 6.574, 0, [
          [0.33, 0.654, 0.114, limestone],
          [14.956, 0.195, 0.148, trav],
        ]),
      );
      pediment(10.194, 15.058, 14.657, 2.911, 5.921);
      for (let k of sides)
        frameAt(k * 5.098, 11.4, (k * PI) / 2, () => {
          frieze(6.528, 10.054, 0.017, 3);
          for (let j = -1; j <= 1; j++) {
            let x = j * 1.979;
            arch(x, 7.559, 0.024, 0.503, 4.884, null, true);
            band(x, 7.559, 0.121, 0.51, 0.727, burnt, 12, 0, PI, 0.124);
            block(x, 2.591, 0.085, 1.431, 0.18, 0.19, trav);
          }
        });
      frameAt(0, 14.268, 0, () => {
        cyl(0, 6.495, 0, 4.075, 12.99, clay, 32, 48);
        for (let [y, h, r, c] of [
          [0.327, 0.652, 4.24, limestone],
          [9.345, 0.165, 4.219, trav],
          [10.712, 0.154, 4.202, ivory],
          [12.914, 0.244, 4.276, dust],
        ])
          cyl(0, y, 0, r, h, c, 32, 26);
        for (let j = -4; j <= 4; j++)
          frameAt(0, 0, (j * PI) / 8, () => {
            if (abs(j) < 4) {
              arch(0, 7.261, 4.093, 0.637, 4.401, null, true);
              band(0, 7.261, 4.206, 0.644, 0.851, russet, 12, 0, PI, 0.189);
              block(0, 2.791, 4.086, 1.688, 0.164, 0.253, trav);
              mosaic(0, 10.025, 4.107, 1.249);
            }
            if (j < 4)
              frameAt(0, 0, PI / 16, () => {
                block(0, 6.777, 4.079, 0.292, 12.307, 0.204, russet, 48);
                rod([0, 13.109, 4.347], [0, 14.997, 0], 0.072, green);
              });
          });
        cyl(0, 13.987, 0, 4.342, 1.923, 0x4b5d50, 32, 26, 0.124);
      });
    });

    // Sixteen radial bays. Distances are measured to the flat faces so that
    // the glazing, deep arches and projecting piers share a common center.
    const bays = 16,
      bayAngle = T / bays,
      slope = Math.tan(bayAngle / 2);
    function ring(y, Y, r, R, c, grooves = 0, v = 0, V = 1) {
      const w = r * slope,
        W = R * slope,
        n = unit([0, r - R, Y - y]);
      for (let j = 0; j < bays; j++)
        frameAt(0, 0, j * bayAngle, () => {
          const a = [-w, y, r],
            b = [w, y, r],
            d = [-W, Y, R],
            e = [W, Y, R];
          if (grooves) {
            uvFace(
              [a, b, e, d],
              [
                [0, v],
                [grooves, v],
                [grooves, V],
                [0, V],
              ],
              n,
              50,
            );
            rod([w, y + 0.039, r], [W, Y + 0.039, R], 0.066, green);
          } else panel(a, b, e, d, c, n, c === clay || c === burnt ? 48 : 26);
        });
    }
    function courses(...rows) {
      for (let j = 1; j < rows.length; j++) {
        let [y, r] = rows[j - 1],
          [Y, R, c] = rows[j];
        ring(y, Y, r, R, c);
      }
    }
    courses(
      [15.55, 7.654],
      [18.594, 7.654, clay],
      [18.657, 7.762, dust],
      [18.783, 7.762, trav],
      [18.884, 7.855, ivory],
      [19.015, 7.855, trav],
      [19.035, 6.953, ivory],
      [23.377, 6.953, burnt],
    );
    for (let i = 0; i < bays; i++)
      frameAt(0, 0, i * bayAngle, () => {
        const z = 7.675;
        block(0, 17.917, z, 1.972, 0.897, 0.083, burnt, 48);
        block(0, 17.917, z + 0.058, 1.649, 0.618, 0.071, trav);
        disc(0, 17.917, z + 0.114, 0.405, edge);
        disc(0, 17.917, z + 0.135, 0.317, i % 4 === 2 ? shadow : ivory);
        for (const k of sides)
          for (const m of sides) block(k * 1.115, 17.918 + 0.43 * m, z, 0.164, 0.164, 0.112, ivory);
        // Brick archivolts return into the reveals, above dark glazed sills.
        const y = 21.533;
        arch(0, y, 6.99, 0.796, 2.384, shadow);
        arch(0, y, 7.014, 0.659, 2.187, null, true);
        band(0, y, 7.097, 0.674, 0.798, edge, 14, 0, PI, 0.152);
        band(0, y, 7.173, 0.799, 0.966, clay, 14, 0, PI, 0.224);
        band(0, y, 7.593, 0.977, 1.212, burnt, 16, 0, PI, 0.645);
        for (let k of sides) {
          block(k * 0.742, 20.391, 7.024, 0.126, 2.309, 0.142, edge);
          wall(k * 1.18, 20.271, 7.279, 0.405, 2.497, 0.623, burnt);
          block(k * 1.137, 21.517, 7.339, 0.431, 0.138, 0.675, trav);
          wall(k * 1.272, 22.462, 7.182, 0.223, 1.636, 0.458, clay);
        }
        block(0, 23.026, 7.257, 2.954, 0.662, 0.651, clay, 48);
        block(0, 19.237, 7.281, 1.819, 0.129, 0.676, jet);
        tiles(
          [-0.961, 19.071, 7.743],
          [0.961, 19.071, 7.743],
          [0.846, 19.244, 7.115],
          [-0.846, 19.244, 7.115],
          unit([0, 0.628, 0.173]),
          8,
          2,
        );
        frameAt(0, 0, bayAngle / 2, () => {
          wall(0, 21.193, 7.641, 0.481, 4.332, 0.566, clay);
          for (const [v, h, w, c] of [
            [19.152, 0.224, 0.654, trav],
            [19.328, 0.149, 0.544, ivory],
            [23.121, 0.177, 0.604, dust],
            [23.245, 0.163, 0.718, trav],
          ])
            block(0, v, 7.648, w, h, 0.682, c);
        });
        block(0, 24.927, 6.993, 1.671, 0.581, 0.074, edge);
        block(0, 24.927, 7.049, 1.39, 0.361, 0.058, trav);
        for (const k of sides) block(k * 0.93, 24.927, 6.994, 0.111, 0.153, 0.083, ivory);
        panel(
          [-0.343, 24.927, 7.089],
          [0, 24.746, 7.089],
          [0.343, 24.927, 7.089],
          [0, 25.108, 7.089],
          green,
          [0, 0, 1],
        );
        disc(0, 24.927, 7.114, 0.088, gilt, 8);
      });
    courses([23.24, 6.953], [23.254, 7.899, dust], [23.376, 7.992, green]);
    ring(23.376, 24.363, 7.992, 6.958, green, 14, 0, 4);
    courses([24.359, 6.958], [25.464, 6.958, clay], [25.512, 7.06, trav], [25.596, 7.181, green]);
    // Glazed roof panels keep their rib spacing continuous across each break.
    const ribs = [
      [25.596, 7.181],
      [25.94, 6.502],
      [26.65, 5.715],
      [27.525, 4.727],
      [28.367, 3.603],
      [28.972, 2.45],
      [29.318, 1.242],
      [29.362, 0.01],
    ];
    let course = 0;
    for (let i = 1; i < ribs.length; i++) {
      let [y, r] = ribs[i - 1],
        [Y, R] = ribs[i],
        next = course + Math.hypot(Y - y, R - r) * 2.884;
      ring(y, Y, r, R, green, 12, course, next);
      course = next;
    }
    // Open stone lantern, fluted cap and cross.
    lathe(
      0,
      29.181,
      0,
      [
        [0, 1.248],
        [0.192, 1.318],
        [0.311, 1.083],
        [0.446, 1.082],
        [0.55, 0.992],
        [0.639, 0.968],
        [0.737, 0.883],
      ],
      trav,
      24,
      26,
    );
    cyl(0, 30.743, 0, 0.689, 1.799, shadow, 16, 26);
    for (let i = 0; i < 8; i++)
      frameAt(0, 0, (i * PI) / 4, () => {
        block(0.345, 30.758, 0.804, 0.202, 1.769, 0.202, ivory);
        block(0.345, 29.972, 0.804, 0.251, 0.211, 0.26, trav);
        band(0, 31.238, 0.901, 0.261, 0.432, ivory, 9, 0, PI, 0.289);
        block(0, 31.641, 0.777, 0.693, 0.275, 0.273, trav);
        rod([0, 31.896, 1.064], [0, 32.584, 0.222], 0.047, 0x669483);
      });
    cyl(0, 31.805, 0, 0.985, 0.196, ivory, 24, 26, 1.098);
    cyl(0, 32.24, 0, 1.095, 0.709, 0x4c796b, 16, 26, 0.186);
    oval(0, 32.581, 0, 0.209, 0.173, 0.209, 0x659085, 10, 26);
    crucifix(0, 32.716, 0, 1.069, 0x617e72);
  }
  state.originalCrowns = crowns.length;
}
