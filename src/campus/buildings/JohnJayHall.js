export function setupJohnJayHall(state) {
  const {
    PI,
    panel,
    cos,
    sin,
    block,
    frameAt,
    mould,
    limestone,
    chalk,
    sides,
    rod,
    light,
    sash,
    unit,
    min,
    abs,
    copper,
    cyl,
    sconce,
    legend,
    tube,
    brace,
    lathe,
    oval,
    metal,
    lamp,
    courtyardTree,
  } = state;
  // John Jay Hall. Court front faces north. Positive local x points toward Butler.
  state.off = [69, -3.78, 143.5];
  state.turn = PI;
  {
    const red = 0x96534a,
      shade = 0x68382f,
      pale = 0xddd1be,
      ledge = 0xbcae9b,
      seam = 0x558883,
      cap = 0x80aea3,
      iron = 0x28282f,
      bronze = 0x48423f,
      brass = 0xd5ab66;
    const depth = 14.77,
      width = 51.48;
    const rect = (x, y, z, w, h, c, m = 26) =>
      panel(
        [x - w / 2, y - h / 2, z],
        [x + w / 2, y - h / 2, z],
        [x + w / 2, y + h / 2, z],
        [x - w / 2, y + h / 2, z],
        c,
        [0, 0, 1],
        m,
      );
    function arc(x, y, z, r, R, c, n = 14) {
      const p = (j, q) => [x + q * cos((PI * j) / n), y + q * sin((PI * j) / n), z];
      for (let i = 0; i < n; i++) panel(p(i, r), p(i, R), p(i + 1, R), p(i + 1, r), c, [0, 0, 1]);
    }
    function parapet(x, y, z, w, d, h) {
      block(x, y + h / 2, z, w, h, d, red, 48);
      block(x, y + h, z, w + 0.496, 0.189, d + 0.49, pale);
      block(x, y + h + 0.143, z, w + 0.616, 0.146, d + 0.55, seam);
    }
    // The end wings extend toward 114th Street around a recessed middle section.
    frameAt(0, -depth / 2, 0, () => {
      block(0, 3.374, 0, width, 6.808, depth, pale, 2);
      block(0, 23.415, 0, width, 33.21, depth, red, 48);
      mould(width, depth, 0, [
        [0.297, 0.594, 0.054, ledge],
        [5.796, 0.191, 0.098, pale],
        [6.024, 0.327, 0.269, limestone],
        [6.303, 0.194, 0.422, ledge],
        [6.499, 0.22, 0.314, pale],
        [6.737, 0.139, 0.482, chalk],
        [9.932, 0.33, 0.05, pale],
        [30.824, 0.323, 0.079, pale],
        [33.436, 0.201, 0.155, ledge],
        [33.628, 0.176, 0.248, pale],
        [33.793, 0.161, 0.447, ledge],
        [33.962, 0.187, 0.574, pale],
        [34.091, 0.094, 0.651, seam],
        [39.914, 0.199, 0.147, pale],
        [40.133, 0.233, 0.275, ledge],
        [40.32, 0.188, 0.468, pale],
        [40.595, 0.39, 0.557, cap],
        [40.833, 0.102, 0.61, seam],
      ]);
    });
    for (const s of sides) {
      const x = s * 21.53;
      parapet(x, -0.024, -17.198, 8.42, 5.045, 40.439);
      for (let y of [6.57, 9.935, 30.82, 33.95, 40.2]) block(x, y, -17.186, 8.516, 0.303, 5.214, pale);
    }
    // Six window axes on each side of the ten-bay center block.
    const bays = Array.from(
      { length: 22 },
      (_, j) => (j - 10.5) * 2.161 + (j < 6 ? -0.87 : j > 15 ? 0.87 : 0),
    );
    function balcony(x, y, z, w, projection, corbels = false) {
      const d = projection;
      block(x, y, z + d * 0.5, w, 0.109, d, corbels ? iron : ledge);
      for (let h of [0.138, 0.726, 0.858]) {
        const t = h > 0.8 ? 0.046 : 0.026;
        block(x, y + h, z + d, w, t, t, iron);
        for (const s of sides) block(x + w * s * 0.5, y + h, z + d * 0.5, t, t, d, iron);
      }
      const count = Math.ceil(w / 0.145);
      for (let j = 0; j <= count; j++) {
        const x0 = x + w * (j / count - 0.5),
          w0 = j % 7 ? 0.021 : 0.043;
        rect(x0, y + 0.458, z + d, w0, 0.792, iron);
        if (j % 2 === 0) rect(x0, y + 0.673, z + d + 0.014, 0.055, 0.083, bronze);
      }
      for (let s of sides) {
        for (let j = 1; j <= 4; j++)
          block(x + s * w * 0.5, y + 0.43, z + (d * j) / 5, 0.024, 0.826, 0.024, iron);
        if (corbels)
          for (let t of [0, 0.714]) {
            const p = x + s * (w / 2 - 0.182 - t);
            rod([p, y - 0.754, z], [p, y - 0.037, z + d * 0.919], 0.048, iron, 5);
            block(p, y - 0.43, z, 0.103, 0.874, 0.13, iron);
          }
      }
    }
    function sashBay(x, y, z, j, k, detail) {
      const top = k === 10,
        upper = k >= 9;
      const w = 0.884,
        h = upper ? 1.752 : k === 8 ? 1.42 : 1.525;
      // Stone liners and split sash. Each room follows the campus evening schedule.
      rect(x, y, z + 0.015, w + 0.257, h + 0.21, upper ? chalk : pale);
      rect(x, y, z + 0.029, w + 0.071, h + 0.047, 0x615c58);
      const u = Math.sin(j * 104.7 + 17.73 * k + z * 91);
      light(x, y, z + 0.06, w, h, u > 0.44 ? 0x556371 : u < -0.64 ? 0x364554 : 0x445463);
      rect(x, y + 0.042, z + 0.092, w, 0.049, sash);
      if (detail) {
        const open = u < -0.59 && k !== 8;
        if (open) rect(x, y - h * 0.414, z + 0.096, w, 0.218, 0x24262d);
        else if (u > 0.47) rect(x, y + h * 0.372, z + 0.099, w, h * 0.181, 0xb7b9b0);
        if (u < 0.09) rect(x, y + 0.39, z + 0.1, 0.027, 0.731, sash);
        block(x, y - h / 2 - 0.083, z + 0.096, w + 0.364, 0.108, 0.212, pale);
      }
      if (top) {
        const a = y + h / 2 + 0.122;
        arc(x, a, z + 0.026, 0, 0.576, pale);
        arc(x, a, z + 0.04, 0.58, 0.786, shade, 18);
        arc(x, a, z + 0.047, 0.63, 0.775, 0x844a3d, 18);
        rect(x, a + 0.736, z + 0.071, 0.108, 0.177, pale);
        rect(x, y - 1.38, z + 0.051, 0.594, 0.145, pale);
        for (let s of sides) rect(x + s * 0.692, a, z + 0.062, 0.177, 0.094, pale);
      } else if (k === 9) {
        panel(
          [x - 0.07, y + 0.977, z + 0.038],
          [x + 0.07, y + 0.977, z + 0.038],
          [x + 0.132, y + 1.191, z + 0.038],
          [x - 0.132, y + 1.191, z + 0.038],
          pale,
          [0, 0, 1],
        );
      } else if (k > 0 && k < 8) {
        const Y = y + h * 0.5;
        panel(
          [x - 0.534, Y, z + 0.056],
          [x + 0.534, Y, z + 0.056],
          [x + 0.645, Y + 0.179, z + 0.056],
          [x - 0.645, Y + 0.179, z + 0.056],
          pale,
          [0, 0, 1],
        );
        rect(x, Y + 0.186, z + 0.065, 1.289, 0.046, ledge);
      }
    }
    function elevation(axes, dividers, front, side) {
      for (let i = 0; i < axes.length; i++) {
        const x = axes[i];
        for (let j = 0; j <= 10; j++) sashBay(x, 8.534 + j * 2.935, 0, i, j, front || side);
        for (let s of sides) {
          const p = x + s * 0.879;
          block(p, 37.061, 0.041, 0.257, 5.692, 0.152, pale);
          block(p, 39.814, 0.079, 0.359, 0.186, 0.218, pale);
        }
      }
      for (let x of dividers) {
        block(x, 23.37, 0.015, 0.842, 33.169, 0.203, pale);
        if (front || side) for (let h = 7.11; h < 40; h += 0.409) rect(x, h, 0.122, 0.846, 0.018, 0x9d9081);
      }
      if (front) {
        for (let x of [-18.156, 0, 18.156]) balcony(x, 34.178, 0.093, 9.33, 0.706);
        for (let k of [3, 6]) balcony(0, 8.534 + k * 2.935 - 0.929, 0.065, 4.735, 0.897, true);
      } else if (side) balcony(0, 34.18, 0.092, 6.22, 0.668);
    }
    elevation(bays, [-25.312, -11.223, -4.328, 4.328, 11.223, 25.312], true, false);
    for (const s of sides)
      frameAt(s * 25.74, -9.864, (s * PI) / 2, () => {
        const axes = [-6.68, -4.011, -1.339, 1.339, 4.011, 6.68];
        elevation(axes, [-9.4, 9.4], false, true);
        for (let x of axes) {
          rect(x, 3.03, 0.067, 1.711, 3.55, ledge);
          light(x, 3.024, 0.099, 1.46, 3.306);
          rect(x, 3.026, 0.134, 0.076, 3.33, pale);
          rect(x, 3.184, 0.139, 1.44, 0.076, pale);
        }
      });
    frameAt(0, -depth, PI, () => elevation(bays.slice(4, 18), [-11.223, 11.223], false, false));
    for (let s of sides)
      frameAt(s * 21.53, -19.727, PI, () => elevation([-2.42, 0, 2.42], [-3.883, 3.883], false, false));
    // Hipped patinated roof, seamed metal panels, projecting dormers and stacks.
    const ridge = 44.46,
      eave = 40.775,
      r = 26.27,
      d = 7.902,
      rise = ridge - eave;
    for (const s of sides)
      frameAt(0, -7.385, s > 0 ? 0 : PI, () => {
        panel(
          [-r, eave, d],
          [r, eave, d],
          [r - 5, ridge, 2.33],
          [-r + 5, ridge, 2.33],
          cap,
          unit([0, 5.572, rise]),
        );
        panel(
          [r, eave, d],
          [r, eave, -d],
          [r - 5, ridge, -2.33],
          [r - 5, ridge, 2.33],
          cap,
          unit([rise, 5, 0]),
        );
        for (let i = -42; i <= 42; i++) {
          const x = i * 0.611,
            u = min(1, (r - abs(x)) / 5);
          rod([x, eave + 0.018, d], [x, eave + rise * u + 0.018, d - 5.572 * u], 0.021, seam, 4);
        }
        for (const k of sides) rod([r * k, eave, d], [(r - 5) * k, ridge, 2.33], 0.058, seam, 5);
        for (let i = 0; i < 22; i++) {
          if ([6, 9, 12, 15].includes(i)) continue;
          const x = bays[i] * 0.976,
            z = 7.251;
          block(x, 41.633, z - 0.885, 1.321, 1.397, 1.79, seam);
          block(x, 41.697, z + 0.021, 1.112, 1.001, 0.081, pale);
          light(x, 41.714, z + 0.069, 0.95, 0.837, 0x415463);
          rect(x, 41.739, z + 0.102, 0.971, 0.051, chalk);
          block(x, 42.35, z - 0.923, 1.555, 0.109, 2.191, cap);
          for (let j of sides)
            panel(
              [x + 0.775 * j, 42.408, z + 0.18],
              [x, 42.755, z + 0.18],
              [x, 42.76, z - 2.26],
              [x + 0.775 * j, 42.408, z - 2.26],
              copper,
              unit([0.35 * j, 0.775, 0]),
            );
          panel(
            [x - 0.775, 42.406, z + 0.18],
            [x + 0.775, 42.406, z + 0.18],
            [x, 42.76, z + 0.18],
            null,
            cap,
            [0, 0, 1],
          );
        }
        // Copper drops along the eaves.
        for (let j = -101; j <= 101; j++) rect(j * 0.255, 40.652, d + 0.054, 0.052, 0.478, seam);
      });
    block(0, 44.416, -7.385, 42.56, 0.14, 4.662, cap);
    for (let x of [-21.53, 21.53]) {
      block(x, 40.948, -16.622, 8.893, 0.35, 6.811, cap);
      for (let j = -7; j <= 7; j++) block(x + j * 0.576, 41.122, -16.622, 0.043, 0.067, 6.81, seam);
    }
    for (let x of [-14.85, 11.26]) {
      block(x, 44.771, -8.53, 1.346, 2.94, 1.515, red, 48);
      block(x, 46.218, -8.53, 1.493, 0.251, 1.672, shade);
      cyl(x + 1.32, 44.943, -7.435, 0.223, 1.327, ledge, 12, 26);
    }
    block(-11.64, 44.638, -7.165, 2.359, 1.296, 2.649, seam);
    block(-11.64, 45.391, -7.165, 2.559, 0.21, 2.849, cap);

    // The projecting five-bay entrance is offset west of the residence axis.
    // Three double doors are flanked by two blind bays with semicircular fans.
    function fan(x, y, z, r, h, door) {
      const old = state.part;
      state.part = -(1.48 + 0.193 * cos(x * 5.31));
      if (h) rect(x, y - h * 0.5, z, 2 * r, h, 0x354049, 3);
      const p = (j, q) => [x + q * cos((PI * j) / 24), y + q * sin((PI * j) / 24), z];
      for (let j = 0; j < 24; j++) panel([x, y, z], p(j, r), p(j + 1, r), null, 0x3c474e, [0, 0, 1], 3);
      state.part = old;
      arc(x, y, z + 0.027, r, r + 0.055, iron, 24);
      arc(x, y, z - 0.019, r + 0.059, r + 0.154, ledge, 24);
      for (const q of [0.176, 0.598, 0.895]) arc(x, y, z + 0.033, q * r, q * r + 0.032, iron, 22);
      for (let j = 1; j < 18; j++) {
        const a = (j * PI) / 18;
        const spoke = (a, q) => [x + r * q * cos(a), y + r * q * sin(a), z + 0.046];
        rod(spoke(a, 0.056), spoke(a, 1.014), j % 3 ? 0.012 : 0.019, iron, 4);
        for (const s of sides) rod(spoke(a, 0.57), spoke(a + s * 0.086, 0.87), 0.009, bronze, 4);
      }
      block(x, y, z + 0.03, 2 * r + 0.082, 0.062, 0.109, iron);
      if (h && !door) {
        block(x, y - h * 0.5, z + 0.027, 0.076, h, 0.075, pale);
        for (let k of [0.214, 0.576]) block(x, y - h * k, z + 0.027, 2 * r, 0.078, 0.082, pale);
      } else if (h) {
        for (let j = -7; j <= 7; j++) {
          const u = (j * r) / 7;
          block(x + u, y - h / 2, z + 0.033, 0.021, h, 0.044, iron);
          for (const k of sides) {
            const w = r / 7;
            if (j !== 7)
              rod(
                [x + u, y - 0.176 + k * 0.135, z + 0.073],
                [x + u + w, y - 0.176 - k * 0.135, z + 0.073],
                0.012,
                iron,
                4,
              );
          }
        }
        for (let t of [h, 0.344]) block(x, y - t, z + 0.06, r * 2, 0.057, 0.084, iron);
      }
      if (!door) return;
      const w = min(r, 0.914);
      block(x, 1.442, z - 0.022, 2 * r + 0.076, 2.884, 0.13, iron);
      block(x, 2.939, z + 0.062, 2 * r + 0.113, 0.083, 0.235, bronze);
      block(x, 2.747, z + 0.061, 2 * w + 0.026, 0.181, 0.163, relief);
      for (const side of sides) {
        const mid = x + side * w * 0.411;
        block(x + side * (w - 0.047), 1.322, z + 0.065, 0.097, 2.634, 0.147, bronze);
        rect(mid, 0.417, z + 0.076, w * 0.671, 0.52, relief);
        rect(mid, 0.417, z + 0.091, w * 0.552, 0.391, iron);
        for (let j = 0; j < 2; j++) {
          const k = state.part;
          state.part = -1.76;
          rect(mid + (j - 0.5) * w * 0.333, 1.676, z + 0.078, w * 0.29, 1.673, 0x34414a, 3);
          state.part = k;
        }
        for (let h of [1.216, 1.657, 2.155, 2.533]) block(mid, h, z + 0.102, 0.715 * w, 0.044, 0.049, iron);
        block(x + side * 0.084, 1.081, z + 0.11, 0.073, 0.469, 0.097, brass);
        rod([x + side * 0.084, 0.932, z + 0.208], [x + side * 0.084, 1.206, z + 0.208], 0.023, brass);
        for (let h of [0.939, 1.202])
          rod([x + side * 0.084, h, z + 0.114], [x + side * 0.084, h, z + 0.216], 0.026, brass);
        if (r > 1) {
          const x0 = x + side * 1.054;
          for (let i = 0; i < 12; i++) {
            const h = 0.176 + i * 0.214;
            for (let k of sides)
              rod(
                [x0 - 0.099, h - 0.107 * k, z + 0.093],
                [x0 + 0.099, h + 0.107 * k, z + 0.093],
                0.012,
                ledge,
                4,
              );
          }
        }
      }
      block(x, 0.041, z + 0.145, w * 2 + 0.235, 0.092, 0.461, ledge);
    }
    const relief = 0x444247;
    frameAt(5.75, 0, 0, () => {
      block(0, 2.967, 2.99, 15.8, 5.93, 5.993, 0xe0d4c4, 2);
      block(0, 0.276, 3, 15.94, 0.552, 6.08, ledge);
      frameAt(0, 3.022, 0, () =>
        mould(15.772, 5.951, 0, [
          [5.714, 0.11, 0.118, ledge],
          [5.829, 0.125, 0.196, pale],
          [6.035, 0.294, 0.361, limestone],
          [6.192, 0.096, 0.423, ledge],
          [6.284, 0.112, 0.463, pale],
        ]),
      );
      for (let i = -54; i <= 54; i++) block(i * 0.146, 5.875, 6.213, 0.066, 0.134, 0.127, pale);
      for (const k of sides) {
        for (let x of [1.781, 4.831, 7.364]) {
          const w = x > 7 ? 0.892 : 0.548;
          block(k * x, 3.159, 6.016, w, 5.22, 0.218, 0xe9ddcf);
          block(k * x, 0.308, 6.061, w + 0.147, 0.616, 0.259, ledge);
          block(k * x, 0.694, 6.065, w + 0.056, 0.182, 0.224, pale);
          for (let h of [5.485, 5.552, 5.633])
            block(k * x, h, 6.108, w + 0.169 + (h - 5.485), 0.063, 0.223, pale);
          if (x < 7) sconce(x * k, 2.535, 6.13, 0.618);
        }
      }
      for (const j of [-2, -1, 0, 1, 2]) {
        const x = j === 0 ? 0 : Math.sign(j) * (abs(j) === 1 ? 3.317 : 6.059);
        const y = j === 0 ? 3.898 : 3.802,
          r = j === 0 ? 1.211 : 0.847;
        if (abs(j) === 2) {
          rect(x, 2.168, 6.004, 1.756, 3.016, 0xd8cbb9);
          rect(x, 2.17, 6.017, 1.579, 2.879, pale);
          block(x, 3.639, 6.055, 1.86, 0.129, 0.145, chalk);
          if (j < 0) legend('JOHN JAY', x, 2.167, 6.024, 0.112, bronze);
        }
        fan(x, y, 6.057, r, abs(j) === 2 ? 0 : y - 2.947, abs(j) < 2);
        const top = y + r + 0.082;
        for (let k of sides) {
          const p = x + k * (r - 0.124);
          tube([p, 5.286, 5.984], [p, 5.286, 6.063], 0.184, 0.155, limestone, 13, 26);
          tube([p, 5.286, 6.063], [p, 5.286, 6.091], 0.124, 0.126, chalk, 13, 26);
        }
        for (let i = -1; i <= 1; i++)
          brace(x + i * 0.058, top, x + i * 0.104, 5.492, 6.124, 0.091, 0.167, pale);
        block(x, 5.519, 6.144, 0.42, 0.063, 0.251, limestone);
      }
      // Pier blocks, turned balusters and the carved name tablet.
      function rail(w, span) {
        block(0, 6.996, 0, w, 0.112, 0.361, ledge);
        block(0, 7.077, 0, w + 0.045, 0.064, 0.392, chalk);
        block(0, 6.393, 0, w, 0.098, 0.312, limestone);
        const count = Math.round(w / span);
        for (let i = 0; i <= count; i++) {
          let x = (i / count - 0.5) * (w - 0.43);
          block(x, 6.682, 0, 0.443, 0.58, 0.324, pale);
          if (i === count) break;
          for (let j = 1; j <= 8; j++) {
            const b = x + 0.17 + (j * ((w - 0.43) / count - 0.34)) / 9;
            if (w > 15 && abs(b) < 1.859) continue;
            lathe(
              b,
              6.423,
              0,
              [
                [0, 0.081],
                [0.092, 0.081],
                [0.169, 0.05],
                [0.256, 0.089],
                [0.403, 0.042],
                [0.468, 0.067],
                [0.539, 0.081],
              ],
              pale,
              6,
              26,
            );
          }
        }
      }
      frameAt(0, 6.061, 0, () => rail(15.94, 2.72));
      for (let s of sides) frameAt(s * 7.813, 3.03, (s * PI) / 2, () => rail(6.321, 2.043));
      block(0, 6.683, 6.138, 3.937, 0.674, 0.335, pale);
      block(0, 6.686, 6.316, 2.773, 0.537, 0.04, 0xd8cbb9);
      legend('JOHN JAY', 0, 6.538, 6.339, 0.284, 0x715e52);
      for (let k of sides) {
        brace(0, 7.339, k * 1.091, 7.094, 6.118, 0.089, 0.327, ledge);
        for (let j = 0; j < 4; j++)
          rod([0, 7.141, 6.228], [k * (0.056 + 0.127 * j), 7.534 - 0.092 * j, 6.189], 0.076, limestone);
      }
      oval(0, 7.352, 6.268, 0.119, 0.194, 0.128, ledge, 9, 26);
      for (let s of sides) {
        const x = 9.092 * s;
        block(x, 1.249, 4.712, 2.452, 2.511, 2.764, pale);
        block(x, 3.987, 4.712, 2.452, 3.044, 2.764, pale);
        block(x, 5.57, 4.706, 2.599, 0.246, 2.971, limestone);
        block(x, 1.204, 6.101, 0.975, 2.384, 0.129, iron);
        light(x, 4.27, 6.108, 0.909, 1.279);
        block(x, 4.266, 6.149, 0.985, 0.079, 0.077, ledge);
        sconce(x + 0.733 * s, 1.705, 6.097, 0.311);
        block(x, 2.703, 1.661, 2.42, 5.488, 3.458, pale);
        block(x, 5.565, 1.687, 2.579, 0.24, 3.468, limestone);
        block(x, 2.49, 6.112, 1.082, 0.084, 0.218, ledge);
      }
    });
    for (let x of [-23.67, -20.934, -18.198, -15.462, -12.726, -9.99, -7.254, 18.711, 21.447, 24.183]) {
      fan(x, 3.786, 0.123, 0.836, 2.891, false);
      block(x, 0.81, 0.091, 1.955, 0.142, 0.364, ledge);
    }

    // A brick perimeter path around the lawn and a shaded seating area.
    state.off = [63.25, -3.78, 137.5];
    state.turn = 0;
    block(0, 0.006, -6.399, 23.97, 0.04, 12.99, 0xac6958, 41);
    block(-14.005, 0.009, -5.911, 4.24, 0.047, 10.91, 0x69834a, 8);
    block(-18.107, 0.014, -6.307, 3.4, 0.042, 12.07, 0x955645, 41);
    block(-9.055, 0.05, -7.451, 6.634, 0.11, 8.714, chalk);
    block(-9.055, 0.089, -7.451, 6.322, 0.113, 8.402, 0x628044, 8);
    block(0, 0.05, -8.028, 9.369, 0.085, 8.696, 0x696960, 40);
    for (let s of sides) {
      block(s * 4.76, 0.061, -8.102, 0.177, 0.092, 8.85, pale);
      block(s * 4.023, 0.125, -8.179, 1.226, 0.167, 6.057, 0x454133);
      for (let i = 0; i < 21; i++) {
        let z = -5.39 - i * 0.277;
        oval(
          4.035 * s + 0.251 * sin(i * 13.916),
          0.297,
          z,
          0.358,
          0.21 + 0.074 * sin(7 * i),
          0.324,
          i % 3 ? 0x4c6a35 : 0x63803e,
          7,
          33,
          3,
        );
      }
      block(8.527 * s, 0.296, -2.841, 5.471, 0.539, 0.591, 0x40582f, 33);
      for (let j = 0; j < 4; j++) {
        const a = 4.759 + j * 0.513;
        const x = s * 3.412;
        let p = [x, 0.073, -a];
        for (let k = 1; k <= 7; k++) {
          const q = [x, 0.073 + 0.223 * sin((k * PI) / 7), -a - (k * 0.513) / 7];
          rod(p, q, 0.011, iron, 4);
          p = q;
        }
      }
    }
    function cafe(x, z, angle, count) {
      cyl(x, 0.805, z, 0.604, 0.061, 0x44464b, 24, 26);
      cyl(x, 0.447, z, 0.058, 0.681, iron, 9, 26);
      for (let i = 0; i < 4; i++) {
        const a = angle + (i * PI) / 2;
        rod([x, 0.126, z], [x + 0.441 * cos(a), 0.12, z + 0.441 * sin(a)], 0.025, iron);
        if (i >= count) continue;
        frameAt(x + 0.943 * sin(a), z + 0.943 * cos(a), a, () => {
          block(0, 0.523, 0, 0.449, 0.048, 0.419, 0x3f4042);
          for (let k of sides) {
            rod([k * 0.237, 0.104, 0.227], [k * 0.223, 0.522, 0.18], 0.014, metal);
            rod([k * 0.23, 0.095, -0.224], [k * 0.214, 0.506, -0.147], 0.015, metal);
            rod([k * 0.214, 0.5, 0.16], [k * 0.213, 0.984, 0.278], 0.019, iron);
            block(k * 0.214, 0.706, -0.023, 0.028, 0.031, 0.392, metal);
            rod([k * 0.214, 0.517, -0.16], [k * 0.214, 0.699, -0.16], 0.017, metal);
          }
          for (let j = 0; j < 9; j++)
            block(0, 0.727 + j * 0.03, 0.22 + j * 0.007, 0.424, 0.021, 0.021, relief);
        });
      }
    }
    for (let s of sides) {
      cafe(s * 2.335, -5.047, 0.36 * s, 3);
      cafe(s * 2.353, -7.719, -0.41 * s, 4);
    }
    state.off = [0, 0, 0];
    for (const s of sides) lamp(63.25 + s * 4.396, -3.686, 129.879);
    courtyardTree(48.578, -3.669, 127.793, 10.79, 3.746, 0);
    courtyardTree(73.153, -3.734, 132.136, 10.675, 3.824, 0);
  }
}
