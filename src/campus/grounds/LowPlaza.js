import { stone } from '../../config/colors.ts';
import { trim } from '../../config/colors.ts';
import { base } from '../../config/colors.ts';
import { iron } from '../../config/colors.ts';
import { patina } from '../../config/colors.ts';
export function setupLowPlaza(state) {
  const {
    sides,
    galleryLamp,
    fountain,
    bead,
    lathe,
    T,
    tube,
    sin,
    cos,
    rope,
    oval,
    stoneBench,
    PI,
    cyl,
    bulbs,
    color,
    ground,
    abs,
  } = state;
  for (let s of sides) {
    galleryLamp(s * 14.28, -16.3);
    fountain(s * 17.5, 14.4);
    const pale = 0xddcdb8,
      verdigris = 0x497770;
    // Piers, stone urns, and openings in the retaining wall
    for (let x of [22.3, 34.7, 44.4]) {
      bead(x * s, 0.61, 7.722, 1.53, 5.584, 1.094, stone, 2);
      for (let [y, w, h] of [
        [-1.94, 1.73, 0.4],
        [2.47, 1.665, 0.25],
        [3.51, 1.61, 0.17],
        [3.68, 1.794, 0.185],
        [3.866, 1.56, 0.19],
      ])
        bead(x * s, y, 7.71, w, h, 1.413, trim, 2);
      lathe(
        s * x,
        3.94,
        7.68,
        [
          [0, 0.567],
          [0.123, 0.598],
          [0.23, 0.43],
          [0.37, 0.323],
          [0.468, 0.346],
          [0.55, 0.499],
          [0.827, 0.618],
          [1.17, 0.71],
          [1.302, 0.831],
          [1.409, 0.86],
          [1.437, 0.756],
          [1.294, 0.655],
          [1.043, 0.485],
        ],
        pale,
        28,
        2,
      );
      for (let k = 0; k < 16; k++) {
        let a = (k * T) / 16;
        tube(
          [x * s + 0.445 * sin(a), 4.498, 7.68 + 0.445 * cos(a)],
          [x * s + 0.615 * sin(a), 4.81, 7.68 + 0.615 * cos(a)],
          0.062,
          0.087,
          stone,
          5,
          26,
          false,
        );
      }
    }
    for (let [a, b] of [
      [22.3, 26.3],
      [29.74, 34.7],
      [44.4, 51],
    ]) {
      bead((s * (a + b)) / 2, 2.935, 7.43, b - a, 1.128, 0.69, pale, 2);
    }
    for (let x = 26.48; x < 29.72; x += 0.407)
      lathe(
        x * s,
        2.41,
        7.415,
        [
          [0, 0.151],
          [0.147, 0.159],
          [0.27, 0.098],
          [0.49, 0.141],
          [0.625, 0.13],
          [0.91, 0.071],
          [1, 0.147],
          [1.112, 0.151],
        ],
        stone,
        10,
        26,
      );
    for (let [y, h, d] of [
      [3.538, 0.208, 0.934],
      [3.693, 0.107, 0.846],
      [2.428, 0.167, 0.945],
      [1.835, 0.179, 1.03],
      [1.58, 0.218, 0.77],
    ]) {
      bead(s * 28.4, y, 7.469, 12.415, h, d, trim, 2);
      bead(s * 47.72, y, 7.469, 6.58, h, d, trim, 2);
    }
    // Limestone walks frame the two pairs of chained grass panels on each side.
    for (let [a, b] of [
      [20.6, 26.86],
      [28.52, 34.36],
    ]) {
      for (let [lo, hi] of [
        [8.51, 13.08],
        [15.73, 20.28],
      ]) {
        const x = s * (a + b) * 0.5,
          z = (lo + hi) * 0.5;
        bead(x, -2.153, z, b - a, 0.114, hi - lo, 0x537239, 8);
        for (let v of sides) {
          const X = x + v * ((b - a) / 2 - 0.119),
            Z = z + v * ((hi - lo) / 2 - 0.119);
          rope(X, lo + 0.119, X, hi - 0.119, -2.107, 1.91, 0.569);
          rope(s * (a + 0.119), Z, s * (b - 0.119), Z, -2.107, 1.91, 0.569);
        }
      }
    }
    bead(s * 27.695, -2.157, 14.4, 1.682, 0.071, 13.23, pale, 26);
    for (const z of [13.42, 15.38]) bead(s * 27.525, -2.151, z, 15.935, 0.069, 0.347, 0x985141, 41);
    for (const x of [20.27, 34.848]) bead(x * s, -2.148, 14.412, 0.652, 0.066, 11.913, pale, 26);
    for (let z of [10.111, 18.662]) {
      const x = s * 38.955;
      bead(x, -2.159, z, 7.499, 0.12, 3.43, 0x608143, 8);
      for (const u of sides) bead(x, -2.127, z + 1.729 * u, 7.677, 0.087, 0.166, pale);
      for (let k = 0; k < 41; k++)
        oval(
          s * (35.51 + 0.182 * k),
          -2.063,
          z + (z < 14 ? -1.517 : 1.504),
          0.19,
          0.12,
          0.166,
          0x587137,
          6,
          33,
          4,
        );
    }
    // Paired limestone benches on the cross paths
    for (const [x, z] of [
      [27.648, 19.216],
      [27.648, 9.677],
    ]) {
      stoneBench(s * x, -2.118, z, (-s * PI) / 2);

      for (let k = 0; k < 14; k++) {
        let px = s * (x + 0.956 + 0.036 * sin(k * 5.23)),
          pz = z - 1.008 + 0.155 * k;
        for (let u = -1; u < 2; u++)
          tube(
            [px, -2.088, pz],
            [px + u * 0.098, -1.99 + 0.068 * cos(k * 2.8), pz + 0.068],
            0.054,
            0.009,
            0x627136,
            4,
            33,
            false,
          );
      }
    }

    // A side flight on each end of the cross axis.
    for (let k = 0; k < 24; k++) {
      let x = 35.595 + 0.355 * k,
        h = 0.18 * (k + 1);
      bead(x * s, -2.16 + h * 0.5, 14.4, 0.357, h, 4.14, stone, 1);
      bead((x - 0.163) * s, -2.19 + h, 14.4, 0.073, 0.066, 4.164, trim);
    }
    for (const v of sides) {
      const z = 14.4 + 2.06 * v,
        green = 0x589381,
        lightGreen = 0x76ad96;
      const pt = (k, dy) => [s * (35.425 + 0.3549 * k), -2.072 + 0.18 * k + dy, z];
      for (let k = 0; k <= 24; k++) {
        const main = k % 6 === 0;
        tube(pt(k, 0), pt(k, 1.039), main ? 0.059 : 0.027, main ? 0.053 : 0.021, green, 7, 26);
        if (main) {
          for (let h of [0.057, 0.18, 0.87, 0.968]) cyl(pt(k, 0)[0], pt(k, h)[1], z, 0.073, 0.077, green, 8);
          oval(...pt(k, 1.072), 0.075, 0.088, 0.075, lightGreen, 8, 26, 4);
        }
        if (k < 24) tube(pt(k + 0.5, 0.235), pt(k + 0.5, 0.942), 0.019, 0.019, lightGreen, 6, 26);
      }
      for (let h of [0.238, 0.817, 0.973, 1.036])
        tube(pt(0, h), pt(24, h), h > 1 ? 0.056 : 0.024, h > 1 ? 0.056 : 0.024, green, 8, 26);
      for (let k = 0; k < 4; k++) {
        let a = 1.29 + 6 * k;
        for (const b of sides) tube(pt(a, 0.493), pt(a + b * 1.21, 0.758), 0.016, 0.016, green, 6, 26);
      }
      const X = s * 35.17,
        Z = z + v * 0.272,
        Y = -2.16;
      lathe(
        X,
        Y,
        Z,
        [
          [0, 0.334],
          [0.093, 0.339],
          [0.169, 0.251],
          [0.326, 0.235],
          [0.514, 0.144],
          [0.586, 0.167],
          [0.65, 0.095],
          [2.516, 0.062],
          [2.627, 0.154],
          [2.714, 0.103],
          [2.831, 0.25],
          [2.882, 0.251],
        ],
        green,
        18,
        26,
      );
      for (let h of [0.23, 0.482, 0.667, 2.498, 2.746, 3.453])
        cyl(X, Y + h, Z, h < 0.5 ? 0.239 : 0.154, 0.07, lightGreen, 12);
      oval(X, Y + 3.16, Z, 0.284, 0.305, 0.284, 0xfff4d8, 16, 13, 10);
      bulbs.push([X, Y + 3.16, Z]);
      cyl(X, Y + 3.568, Z, 0.081, 0.241, green, 9, 26, 0.041);
      for (let d of sides)
        tube([X, Y + 3.633, Z], [X, Y + 3.84, Z + d * 0.119], 0.057, 0.009, green, 7, 26, false);
    }
    // Side retaining wall with rusticated blocks, openings and a stone cap.
    for (let [a, b] of [
      [-4.84, 12.197],
      [16.59, 21.39],
    ]) {
      let X = 44.308 * s,
        m = 0.5 * (a + b),
        w = b - a;
      bead(X, -0.007, m, 0.836, 4.321, w, 0xbfac94, 2);
      for (let j = 0; j < 6; j++) {
        const cols = Math.ceil(w / 1.92),
          l = w / cols;
        for (let k = 0; k < cols; k++)
          bead(
            43.881 * s,
            -1.798 + 0.717 * j,
            a + (k + 0.5) * l,
            0.164,
            0.681,
            l - 0.018,
            color(pale, 0.976 + 0.026 * sin(k * 21 + j * 17)),
            26,
          );
      }
      for (let h of [1.74, 1.955, 2.208, 3.279, 3.421])
        bead(X, h, m, 1.087, 0.167, w + 0.151, h > 2 ? stone : base);
      for (let k = a + 0.198; k < b; k += 0.42)
        lathe(
          X,
          2.201,
          k,
          [
            [0, 0.174],
            [0.194, 0.177],
            [0.311, 0.112],
            [0.66, 0.078],
            [0.872, 0.154],
            [1.085, 0.148],
          ],
          stone,
          10,
          26,
        );
    }
    for (let z of [11.87, 16.926, 20.827]) {
      for (let [y, r, h] of [
        [2.954, 0.862, 1.595],
        [2.452, 0.97, 0.205],
        [3.707, 0.976, 0.164],
        [3.838, 1.111, 0.118],
      ])
        bead(44.31 * s, y, z, r, h, r, stone, 2);
    }
    for (let z of [16.926, 20.827]) {
      lathe(
        44.31 * s,
        3.904,
        z,
        [
          [0, 0.376],
          [0.11, 0.39],
          [0.22, 0.216],
          [0.34, 0.179],
          [0.39, 0.238],
          [0.55, 0.387],
          [0.96, 0.529],
          [1.058, 0.605],
          [1.119, 0.551],
          [0.967, 0.435],
          [0.732, 0.306],
        ],
        stone,
        20,
        2,
      );
    }

    bead(71.95 * s, 0.032, 14.38, 48.4, 4.301, 13.77, stone, 2);
    bead(68.37 * s, -0.72, 9.76, 48.14, 5.756, 4.417, base, 2);
    bead(46.346 * s, 0.001, 14.571, 4.19, 4.312, 13.68, base, 2);
    bead(46.819 * s, 2.16, 14.43, 5.516, 0.047, 2.77, 0xa15c4d, 41);
    bead(72.17 * s, -2.699, 14.43, 48.77, 2.115, 14.02, base, 2);
    bead(46.171 * s, -2.711, 17.004, 4.303, 2.091, 8.686, base, 2);

    for (let k = 0; k <= 11; k++) {
      const x = (44.046 + 1.787 * k) * s;
      bead(x, 0.016, 21.249, 1.75, 4.089, 0.607, stone, 2);
    }
    for (let x of [20.21]) {
      for (let z of [8.426, 20.67]) {
        for (let k of [-1, 0, 1]) {
          let bx = s * (x + k * 0.591);
          cyl(bx, -1.786, z, 0.224, 0.743, iron, 12, 26, 0.29);
          cyl(bx, -1.427, z, 0.305, 0.084, 0x162b2c, 16);
          cyl(bx, -1.382, z, 0.247, 0.012, 0x111619, 16);
          for (let j = 0; j < 10; j++) {
            let a = (T * j) / 10;
            tube(
              [bx + 0.227 * sin(a), -2.12, z + 0.227 * cos(a)],
              [bx + 0.29 * sin(a), -1.47, z + 0.29 * cos(a)],
              0.014,
              0.019,
              0x445253,
              4,
              26,
              false,
            );
          }
        }
      }
    }
    // Edge rails and the divided flight at the portico
    for (let [x, start, end] of [
      [20.43, -7.37, -2.06],
      [20.43, 2.04, 7.39],
      [0.43, -22.91, -16.045],
      [13.08, -22.91, -16.045],
    ]) {
      let y1 = ground(start) + 0.98,
        y2 = ground(end) + 0.98;
      for (let j = 0; j <= 6; j++) {
        let z = start + ((end - start) * j) / 6;
        cyl(s * x, ground(z) + 0.477, z, 0.032, 1.01, verdigris, 8);
        cyl(s * x, ground(z) + 0.095, z, 0.081, 0.108, iron, 8);
      }
      tube([s * x, y1, start], [s * x, y2, end], 0.043, 0.043, verdigris, 9);
      for (let z of [start, end]) oval(s * x, ground(z) + 0.98, z, 0.074, 0.074, 0.074, verdigris, 7, 26);
    }
    for (let z of [-10, -16]) bead(s * 23.349, 2.541, z, 6.64, 0.71, 1.109, 0x4d693d, 33);
  }
  for (let s of sides) {
    // Light stone flagstaff bases and brass finials
    const fx = s * 23.07;
    for (let [y, w, d, c] of [
      [2.26, 1.67, 0.227, base],
      [2.45, 1.45, 0.18, trim],
      [2.967, 1.152, 0.955, stone],
      [3.52, 1.425, 0.196, trim],
    ])
      bead(fx, y, -17.6, w, d, w, c, 2);
    cyl(fx, 10.42, -17.6, 0.086, 13.66, 0xdbd9ce, 12, 26, 0.049);
    cyl(fx, 4.888, -17.6, 0.111, 2.61, patina, 10);
    for (let y of [3.72, 4, 6.14, 17.205]) cyl(fx, y, -17.6, 0.142, 0.142, 0xba955a, 12);
    oval(fx, 17.413, -17.6, 0.147, 0.153, 0.147, 0xc7994b, 12, 26);
    tube([fx + 0.061, 17.162, -17.58], [fx + 0.181, 5.872, -17.58], 0.011, 0.011, 0xb7a481, 4, 26);
    for (let j = 0; j < 2; j++) {
      const z = j ? -21.2 : -31.2,
        x = s * (j ? 20.041 : 23.8),
        w = j ? 8.27 : 13.12;
      bead(x, 2.452, z, w, 0.59, 2.286, base, 2);
      bead(x, 2.797, z, w + 0.168, 0.139, 2.422, trim);
      bead(x, 3.136, z, w - 0.14, 0.74, 2.245, 0x456734, 33);
      for (let k = -12; k <= 12; k++)
        oval(x + (k * w) / 26, 3.446, z, w / 29, 0.214, 1.131, 0x638441, 8, 33, 4);
    }
    state.buildingZ = 5;
    for (let x of [17.37, 19.97, 22.44, 25.07, 27.76]) {
      let z = x < 21 ? -35.39 : -41.87;
      bead(s * x, 5.83, z, 2.637, 0.208, 0.408, trim);
      bead(s * x, 15.149, z, 2.693, 0.32, 0.65, trim);
      bead(s * x, 15.446, z, 2.675, 0.153, 0.544, base);
      for (let k = 0; k < 9; k++) bead(s * x + 0.281 * (k - 4), 14.929, z, 0.145, 0.15, 0.38, stone);
    }
    for (let i = 0; i < 33; i++) {
      let x = s * (15.895 + i * 0.426);
      // Ornament on the two roof returns
      for (let k = -1; k <= 1; k++)
        tube(
          [x, 20.913, -41.81],
          [x + k * 0.101, 21.366 - 0.112 * abs(k), -41.81],
          0.047,
          0.072,
          trim,
          6,
          26,
          false,
        );
    }
    state.buildingZ = 0;
    // Dormitory side walls seen through the long gaps beyond the field
    let m = s * 40.45;
    if (s > 0) state.roomID += 77;
    else
      for (let j = 0; j < 7; j++)
        for (let k = 0; k < 11; k++) {
          let z = 139.7 + j * 2.79,
            y = -2.1 + k * 3.43;
          bead(m, y, z, 0.243, 1.871, 1.361, 0x415465, 3);
          bead(m - s * 0.114, y - 0.924, z, 0.26, 0.107, 1.67, stone);
          bead(m - s * 0.112, y, z, 0.18, 0.08, 1.46, stone);
        }
  }
}
