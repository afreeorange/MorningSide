import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
export function setupBuellHall(state) {
  const {
    frameAt,
    block,
    mould,
    deep,
    limestone,
    sash,
    chalk,
    metal,
    sides,
    PI,
    panel,
    slate,
    windowSash,
    pipe,
    entrance,
    brace,
    oval,
    sin,
    rod,
  } = state;
  // Buell Hall. South entrance, recessed wings, raised cross-gables,
  // slate-clad end returns and the iron stair in the southeast recess.
  state.off = [48.45, 2.177, -21.93];
  state.turn = 0;
  {
    const clay = 0xad5e42,
      pale = 0xc67958,
      roof = 8.64;
    function masonry(x, z, w, d) {
      frameAt(x, z, 0, () => {
        block(0, roof / 2, 0, w, roof, d, clay, 48);
        mould(w, d, 0, [
          [0.114, 0.223, 0.073, 0x988677],
          [3.69, 0.096, 0.034, pale],
          [4.17, 0.227, 0.048, 0x9c5037],
          [4.32, 0.083, 0.094, clay],
          [4.411, 0.097, 0.063, deep],
          [8.26, 0.122, 0.045, 0xa65a3e],
          [8.391, 0.128, 0.097, limestone],
          [8.486, 0.075, 0.137, sash],
          [8.57, 0.124, 0.192, chalk],
          [8.655, 0.073, 0.215, metal],
        ]);
      });
    }
    masonry(0, 0, 17.94, 12.38);
    masonry(0, 0, 7.19, 14.27);
    masonry(0, 0, 22.62, 6.46);
    // The roof breaks into four sloping skirts around a flat central deck.
    const ridge = 12.49;
    block(0, ridge - 0.048, 0, 14.41, 0.132, 6.88, 0x656572);
    for (const s of sides)
      frameAt(0, 0, s < 0 ? PI : 0, () => {
        panel(
          [-9.185, roof, 6.397],
          [9.185, roof, 6.397],
          [7.2, ridge, 3.44],
          [-7.2, ridge, 3.44],
          slate,
          [0, 0.61, 0.793],
          49,
        );
        block(0, ridge, 3.435, 14.57, 0.097, 0.115, metal);
        for (const side of sides) {
          const x = side * 6.27;
          for (const y of [2.08, 6.235]) windowSash(x, y, 6.19, 1.928, 2.49, true);
          pipe(side * 3.747, 6.294, 8.53);
          // Projecting shed dormers, paired sash and tapered side cheeks.
          frameAt(x, 0, 0, () => {
            block(0, 9.855, 6.039, 2.11, 2.42, 0.273, limestone);
            for (const k of sides) {
              const b = k * 1.048;
              panel(
                [b, 8.654, 6.141],
                [b, 11.046, 6.141],
                [b, 11.54, 4.14],
                [b, 8.654, 4.14],
                0x50505d,
                [k, 0, 0],
                49,
              );
              block(k * 1.016, 9.857, 6.179, 0.122, 2.395, 0.183, sash);
            }
            windowSash(0, 9.88, 6.17, 1.81, 2.046, true);
            block(0, 11.021, 6.243, 2.344, 0.138, 0.369, trim);
            panel(
              [-1.197, 11.1, 6.446],
              [1.197, 11.1, 6.446],
              [1.197, 11.708, 4.02],
              [-1.197, 11.708, 4.02],
              slate,
              [0, 0.97, 0.24],
              49,
            );
          });
        }
        for (const x of [-2.538, 0, 2.538]) {
          windowSash(x, 6.24, 7.135, 1.171, 2.491);
          if (x === 0) entrance(0, 0.107, 7.138, 1.46, 3.08, sash);
          else windowSash(x, 2.084, 7.135, 1.142, 2.494);
        }
        block(0, 0.052, 7.56, 3.23, 0.107, 0.981, limestone);
        block(0, 3.387, 7.235, 1.77, 0.122, 0.252, clay, 48);
        for (const k of sides)
          for (const y of [2.08, 6.24]) {
            const x = k * 2.538;
            block(x, y + 1.398, 7.189, 1.467, 0.282, 0.121, 0x9d4f36, 48);
          }
        gable(7.137, 3.595, 4.015, 4.31, false);
        frameAt(0, 0, PI / 2, () => {
          panel(
            [-6.393, roof, 9.182],
            [6.393, roof, 9.182],
            [3.44, ridge, 7.2],
            [-3.44, ridge, 7.2],
            slate,
            [0, 0.458, 0.89],
            49,
          );
          gable(11.312, 3.23, 3.923, 7.042, true);
          for (const j of [-1, 0, 1])
            for (const y of [2.09, 6.24]) windowSash(j * 2.02, y, 11.31, 1.102, 2.501);
          for (const k of sides) {
            if (s === 1 && k === -1) continue;
            frameAt(0, 0, (k * PI) / 2, () => {
              for (const y of [2.08, 6.24]) windowSash(-k * 10.15, y, 3.23, 1.117, 2.459);
            });
            for (const y of [2.08, 6.24]) windowSash(k * 4.68, y, 8.97, 1.329, 2.47);
          }
        });
      });
    function gable(z, r, h, depth, end) {
      const a = roof - 0.015,
        b = a + h;
      if (end)
        for (const s of sides) {
          panel(
            [s * r, a, z],
            [s * r, a, z - 2.573],
            [s * r, a - 0.564, z - 2.573],
            [s * r, a - 0.564, z],
            clay,
            [s, 0, 0],
            48,
          );
        }
      panel([-r, a, z], [r, a, z], [0, b, z], null, end ? 0x595865 : clay, [0, 0, 1], end ? 49 : 48);
      windowSash(0, 9.868, z, 1.82, 1.985, true);
      for (const k of sides) {
        const x = k * (r + 0.194);
        panel(
          [x, a, z + 0.215],
          [0, b + 0.18, z + 0.215],
          [0, b + 0.18, z - depth],
          [x, a, z - depth],
          slate,
          [k * 0.75, 0.664, 0],
          49,
        );
        brace(x, a - 0.077, 0, b + 0.121, z + 0.08, 0.285, 0.269, trim);
        brace(x, a + 0.071, 0, b + 0.262, z + 0.127, 0.086, 0.318, 0xbac2bd);
        for (let i = 1; i <= 18; i++) {
          let u = i / 19;
          block(x * u, a + (h + 0.22) * (1 - u) - 0.244, z + 0.127, 0.102, 0.165, 0.138, sash);
        }
      }
      block(0, b + 0.22, z - depth * 0.5, 0.11, 0.108, depth + 0.515, 0x7c7d83);
    }
    for (const k of sides) {
      frameAt(k * 3.07, -0.602, 0, () => {
        block(0, 13.32, 0, 0.779, 2.6, 1.219, 0xa8563c, 48);
        mould(0.779, 1.219, 14.55, [
          [-0.16, 0.087, 0.058, clay],
          [0.008, 0.202, 0.1, 0x544f4a],
          [0.146, 0.075, 0.126, base],
        ]);
        block(0, 14.746, 0, 0.54, 0.045, 0.976, metal);
        block(0, 12.628, 0, 0.991, 0.193, 1.417, 0x555865);
      });
      for (const j of [-1, 1])
        for (const i of [1.095, 2.32])
          frameAt(0, 0, (j * PI) / 2, () => {
            const x = j * k * i,
              z = 9.59;
            panel([x - 0.329, 10.344, z], [x + 0.329, 10.344, z], [x, 10.878, z], null, metal, [0, 0, 1]);
            for (const s of sides) {
              brace(x + s * 0.35, 10.343, x, 10.892, z, 0.088, 0.096, limestone);
              panel(
                [x + s * 0.35, 10.344, z],
                [x, 10.892, z],
                [x, 10.892, z - 0.68],
                [x + s * 0.35, 10.344, z - 0.68],
                0x585968,
                [s * 0.83, 0.556, 0],
              );
            }
            for (let r = 0; r < 3; r++)
              block(x, 10.417 + 0.092 * r, z + 0.027, 0.39 - 0.101 * r, 0.026, 0.071, base);
          });
    }
    // Brick courses and foundation planting along the south wall.
    for (const k of sides) {
      block(k * 6.25, 0.069, 6.811, 5.146, 0.164, 1.162, 0x64533c);
      for (let j = 0; j < 8; j++)
        oval(
          k * (4.068 + 0.619 * j),
          0.393,
          6.896,
          0.5,
          0.459 + 0.122 * sin(j * 14.3),
          0.415,
          j % 2 ? 0x3f632e : 0x47643b,
          8,
          33,
          5,
        );
    }
    block(0, 0.058, 8.662, 2.738, 0.093, 1.312, limestone, 1);
    // Two return flights per story. The landings align with three real doorways.
    function guard(x1, y1, z1, x2, y2, z2, n) {
      for (let i = 0; i <= n; i++) {
        const a = i / n,
          x = x1 + (x2 - x1) * a,
          y = y1 + (y2 - y1) * a,
          z = z1 + (z2 - z1) * a;
        rod([x, y, z], [x, y + 0.936, z], i % 4 ? 0.016 : 0.026);
      }
      rod([x1, y1 + 0.943, z1], [x2, y2 + 0.943, z2], 0.034);
      rod([x1, y1 + 0.117, z1], [x2, y2 + 0.117, z2], 0.018);
    }
    for (let i = 0; i < 3; i++) {
      const y = 0.065 + i * 4.238;
      frameAt(8.971, 5.667, PI / 2, () => {
        if (i === 2) {
          block(0, y + 1.17, -0.36, 1.671, 2.64, 0.82, sash);
          panel(
            [-0.925, y + 2.59, 0.27],
            [0.925, y + 2.59, 0.27],
            [0.925, y + 3.19, -1.59],
            [-0.925, y + 3.19, -1.59],
            slate,
            [0.316, 0.95, 0],
            49,
          );
        }
        entrance(0, y, 0, 1.05, 2.422, sash);
      });
      block(10.18, y - 0.071, 6.101, 2.496, 0.155, 0.74, metal);
      block(9.15, y - 0.071, 5.381, 0.41, 0.155, 0.786, metal);
      guard(8.966, y, 6.451, 11.419, y, 6.451, 13);
      guard(11.412, y, 5.717, 11.412, y, 6.451, 6);
      if (!i) continue;
      const mid = y - 2.119;
      block(10.371, mid - 0.076, 3.713, 2.398, 0.151, 0.906, metal);
      guard(9.215, mid, 3.298, 11.536, mid, 3.298, 14);
      guard(11.545, mid, 3.307, 11.545, mid, 4.173, 6);
      for (let f = 0; f < 2; f++) {
        const xx = 9.87 + f * 1.088,
          a = mid + 2.119 * f,
          z = f ? 5.733 : 4.105,
          d = f ? -1 : 1;
        for (let j = 0; j < 12; j++) {
          const zz = z + d * j * 0.143;
          block(xx, a - 0.1766 * (j + 0.5), zz, 1.01, 0.068, 0.171, metal);
        }
        for (const k of sides) {
          let x = xx + 0.498 * k;
          rod([x, a - 0.102, z], [x, a - 2.17, z + d * 1.625], 0.07);
          guard(x, a, z, x, a - 2.119, z + d * 1.625, 11);
        }
      }
      rod([11.288, y - 0.091, 6.366], [8.908, y - 1.419, 6.366], 0.048);
      rod([10.629, mid - 0.085, 3.535], [10.629, mid - 0.906, 3.176], 0.047);
    }
  }
}
